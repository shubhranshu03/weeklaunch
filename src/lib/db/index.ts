import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";

// The app's database is Cloudflare D1 (SQLite). This module offers the same
// query style the code already used with Supabase, for example
//
//   await db().from("products").select("id, slug").eq("status", "approved")
//     .order("created_at", { ascending: false }).limit(10)
//
// and returns { data, error } the same way. Lists and objects are stored as
// JSON text and true/false as 0/1; both are converted here, per table.

// ─── Minimal D1 types (the binding comes from wrangler.jsonc) ────────────
type D1Result<T> = { results: T[] };
interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = Row>(): Promise<D1Result<T>>;
}
interface D1Database {
  prepare(sql: string): D1PreparedStatement;
  batch<T = Row>(statements: D1PreparedStatement[]): Promise<D1Result<T>[]>;
}

type Row = Record<string, unknown>;
export type DbError = { message: string; code: string };
// Rows come back loosely typed, like the untyped Supabase client: a list of
// rows, or one row after .single() / .maybeSingle()
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRow = any;
export type DbResult<R = AnyRow[]> = { data: R | null; error: DbError | null };

// ─── Table layout: keys, JSON and true/false columns ─────────────────────
type TableInfo = {
  // Primary key columns; "id" tables get a new UUID on insert
  key: string[];
  json?: string[];
  bool?: string[];
};

const tables: Record<string, TableInfo> = {
  profiles: { key: ["id"], json: ["notify"], bool: ["verified"] },
  products: {
    key: ["id"],
    json: [
      "tags",
      "screenshots",
      "highlights",
      "faqs",
      "get_from",
      "share_links",
      "pitch",
    ],
    bool: ["boosted", "verified", "apple_silicon", "is_sample"],
  },
  upvotes: { key: ["product_id", "user_id"] },
  follows: { key: ["product_id", "user_id"] },
  saves: { key: ["product_id", "user_id"] },
  reviews: { key: ["product_id", "user_id"] },
  launch_events: { key: ["id"] },
  admin_log: { key: ["id"] },
  indexnow_pings: { key: ["day"] },
  comments: { key: ["id"] },
  payments: { key: ["id"], bool: ["premium", "boost"] },
  directory_orders: { key: ["id"] },
  contact_messages: { key: ["id"], bool: ["handled"] },
  center_ads: { key: ["id"] },
  sidebar_ads: { key: ["spot"], bool: ["active", "is_sample"] },
};

// Which column links a table to another, for embedded reads like
// "maker:profiles!products_maker_id_fkey(name, handle)"
const links: Record<string, Record<string, string>> = {
  products: { profiles: "maker_id" },
  comments: { profiles: "user_id" },
  payments: { products: "product_id", profiles: "user_id" },
  upvotes: { products: "product_id", profiles: "user_id" },
  reviews: { products: "product_id", profiles: "user_id" },
  directory_orders: { profiles: "user_id" },
};

function info(table: string) {
  const t = tables[table];
  if (!t) throw new Error(`Unknown table ${table}`);
  return t;
}

const q = (name: string) => {
  if (!/^[a-z_][a-z0-9_]*$/.test(name)) throw new Error(`Bad column ${name}`);
  return `"${name}"`;
};

function encode(table: string, col: string, value: unknown) {
  if (value === undefined) return null;
  if (typeof value === "boolean") return value ? 1 : 0;
  const t = tables[table];
  if (t?.json?.includes(col) && value !== null) return JSON.stringify(value);
  if (Array.isArray(value) || (value && typeof value === "object"))
    return JSON.stringify(value);
  return value;
}

function decode(table: string, row: Row) {
  const t = tables[table];
  if (!t) return row;
  for (const c of t.json ?? [])
    if (typeof row[c] === "string") row[c] = JSON.parse(row[c] as string);
  for (const c of t.bool ?? [])
    if (row[c] !== null && row[c] !== undefined)
      row[c] = row[c] === 1 || row[c] === true;
  return row;
}

function toError(e: unknown): DbError {
  const message = e instanceof Error ? e.message : String(e);
  // Same codes as Postgres, which the app already checks for
  const code = /UNIQUE constraint/i.test(message)
    ? "23505"
    : /FOREIGN KEY constraint/i.test(message)
      ? "23503"
      : /CHECK constraint/i.test(message)
        ? "23514"
        : /NOT NULL constraint/i.test(message)
          ? "23502"
          : "D1";
  return { message, code };
}

// ─── Parsing "select" lists ──────────────────────────────────────────────
type Embed = {
  alias: string;
  table: string;
  column: string; // the linking column on the base table
  inner: boolean;
  cols: string[];
};

function splitTop(list: string) {
  const parts: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of list) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      parts.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function parseSelect(base: string, list: string) {
  const cols: string[] = [];
  const embeds: Embed[] = [];
  for (const part of splitTop(list.replace(/\s+/g, " "))) {
    const m = part.match(/^(?:(\w+):)?(\w+)(!\w+)*\s*\((.*)\)$/);
    if (!m) {
      cols.push(part);
      continue;
    }
    const [, alias, table] = m;
    const hints = part.match(/!(\w+)/g)?.map((h) => h.slice(1)) ?? [];
    const fkey = hints.find((h) => h.endsWith("_fkey"));
    const column = fkey?.startsWith(`${base}_`)
      ? fkey.slice(base.length + 1, -"_fkey".length)
      : links[base]?.[table];
    if (!column) throw new Error(`No link from ${base} to ${table}`);
    embeds.push({
      alias: alias ?? table,
      table,
      column,
      inner: hints.includes("inner"),
      cols: m[4]
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean),
    });
  }
  return { cols: cols.length ? cols : ["*"], embeds };
}

// ─── The query builder ───────────────────────────────────────────────────
type Op = "=" | "<>" | ">" | ">=" | "<" | "<=" | "LIKE" | "IN";
type Filter = { col: string; op: Op; value: unknown };
type Order = { col: string; ascending: boolean; nullsFirst?: boolean };
type Mode = "select" | "insert" | "update" | "upsert" | "delete";

class Query<R = AnyRow[]> implements PromiseLike<DbResult<R>> {
  private mode: Mode = "select";
  private selectList: string | null = null;
  private filters: Filter[] = [];
  private orders: Order[] = [];
  private max: number | null = null;
  private one: "single" | "maybe" | null = null;
  private rows: Row[] = [];
  private patch: Row = {};
  private conflict: string[] | null = null;
  private ignoreDuplicates = false;

  constructor(
    private d1: D1Database,
    private table: string,
  ) {
    info(table);
  }

  select(list = "*") {
    this.selectList = list;
    return this;
  }
  insert(rows: Row | Row[]) {
    this.mode = "insert";
    this.rows = Array.isArray(rows) ? rows : [rows];
    return this;
  }
  upsert(
    rows: Row | Row[],
    opts: { onConflict?: string; ignoreDuplicates?: boolean } = {},
  ) {
    this.mode = "upsert";
    this.rows = Array.isArray(rows) ? rows : [rows];
    this.conflict = opts.onConflict
      ? opts.onConflict.split(",").map((c) => c.trim())
      : null;
    this.ignoreDuplicates = !!opts.ignoreDuplicates;
    return this;
  }
  update(patch: Row) {
    this.mode = "update";
    this.patch = patch;
    return this;
  }
  delete() {
    this.mode = "delete";
    return this;
  }

  private where(col: string, op: Op, value: unknown) {
    this.filters.push({ col, op, value });
    return this;
  }
  eq(col: string, value: unknown) {
    return this.where(col, "=", value);
  }
  neq(col: string, value: unknown) {
    return this.where(col, "<>", value);
  }
  gt(col: string, value: unknown) {
    return this.where(col, ">", value);
  }
  gte(col: string, value: unknown) {
    return this.where(col, ">=", value);
  }
  lt(col: string, value: unknown) {
    return this.where(col, "<", value);
  }
  lte(col: string, value: unknown) {
    return this.where(col, "<=", value);
  }
  like(col: string, value: string) {
    return this.where(col, "LIKE", value);
  }
  in(col: string, values: readonly unknown[]) {
    return this.where(col, "IN", values);
  }

  order(col: string, opts: { ascending?: boolean; nullsFirst?: boolean } = {}) {
    this.orders.push({
      col,
      ascending: opts.ascending ?? true,
      nullsFirst: opts.nullsFirst,
    });
    return this;
  }
  limit(n: number) {
    this.max = n;
    return this;
  }
  // The type hint is accepted for compatibility; rows are loosely typed
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  single<_T = unknown>() {
    this.one = "single";
    return this as unknown as Query<AnyRow>;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  maybeSingle<_T = unknown>() {
    this.one = "maybe";
    return this as unknown as Query<AnyRow>;
  }

  then<A = DbResult<R>, B = never>(
    ok?: ((value: DbResult<R>) => A | PromiseLike<A>) | null,
    fail?: ((reason: unknown) => B | PromiseLike<B>) | null,
  ): PromiseLike<A | B> {
    return (this.run() as Promise<DbResult<R>>).then(ok, fail);
  }

  // Column reference, with "alias.col" for embedded tables
  private ref(col: string, embeds: Embed[]) {
    const dot = col.indexOf(".");
    if (dot === -1) return `b.${q(col)}`;
    const alias = col.slice(0, dot);
    const i = embeds.findIndex((e) => e.alias === alias);
    if (i === -1) throw new Error(`Unknown embedded table ${alias}`);
    return `e${i}.${q(col.slice(dot + 1))}`;
  }

  private whereSql(embeds: Embed[], params: unknown[], prefix = "b.") {
    if (!this.filters.length) return "";
    const parts = this.filters.map((f) => {
      const ref = prefix === "b." ? this.ref(f.col, embeds) : q(f.col);
      const col = f.col.includes(".") ? f.col.split(".")[1] : f.col;
      const table = f.col.includes(".")
        ? embeds.find((e) => e.alias === f.col.split(".")[0])!.table
        : this.table;
      if (f.op === "IN") {
        const list = f.value as unknown[];
        if (!list.length) return "0";
        params.push(...list.map((v) => encode(table, col, v)));
        return `${ref} IN (${list.map(() => "?").join(", ")})`;
      }
      if (f.value === null)
        return f.op === "<>" ? `${ref} IS NOT NULL` : `${ref} IS NULL`;
      params.push(encode(table, col, f.value));
      return `${ref} ${f.op} ?`;
    });
    return ` WHERE ${parts.join(" AND ")}`;
  }

  private async run(): Promise<DbResult<AnyRow>> {
    try {
      const rows =
        this.mode === "select" ? await this.runSelect() : await this.runWrite();
      if (rows === null) return { data: null, error: null };
      if (this.one) {
        if (rows.length > 1)
          return {
            data: null,
            error: { message: "More than one row", code: "PGRST116" },
          };
        if (rows.length === 0)
          return this.one === "single"
            ? { data: null, error: { message: "No rows", code: "PGRST116" } }
            : { data: null, error: null };
        return { data: rows[0], error: null };
      }
      return { data: rows, error: null };
    } catch (e) {
      return { data: null, error: toError(e) };
    }
  }

  private async runSelect(): Promise<Row[] | null> {
    const { cols, embeds } = parseSelect(this.table, this.selectList ?? "*");
    const params: unknown[] = [];
    const fields = cols.map((c) => (c === "*" ? "b.*" : `b.${q(c)}`));
    const joins: string[] = [];
    embeds.forEach((e, i) => {
      const t = info(e.table);
      const key = t.key[0];
      fields.push(
        `CASE WHEN e${i}.${q(key)} IS NULL THEN NULL ELSE json_object(${e.cols
          .map((c) => `'${c}', e${i}.${q(c)}`)
          .join(", ")}) END AS ${q(e.alias)}`,
      );
      joins.push(
        `${e.inner ? "JOIN" : "LEFT JOIN"} ${q(e.table)} e${i} ON e${i}.${q(key)} = b.${q(e.column)}`,
      );
    });
    let sql = `SELECT ${fields.join(", ")} FROM ${q(this.table)} b ${joins.join(" ")}`;
    sql += this.whereSql(embeds, params);
    if (this.orders.length)
      sql +=
        " ORDER BY " +
        this.orders
          .map((o) => {
            const ref = this.ref(o.col, embeds);
            // Postgres puts empty values last going up and first going down
            const nullsFirst = o.nullsFirst ?? !o.ascending;
            return `(${ref} IS NULL) ${nullsFirst ? "DESC" : "ASC"}, ${ref} ${o.ascending ? "ASC" : "DESC"}`;
          })
          .join(", ");
    if (this.max !== null) sql += ` LIMIT ${Math.max(0, Math.floor(this.max))}`;
    const { results } = await this.d1
      .prepare(sql)
      .bind(...params)
      .all<Row>();
    return results.map((r) => {
      decode(this.table, r);
      for (const e of embeds) {
        const v = r[e.alias];
        r[e.alias] =
          typeof v === "string" ? decode(e.table, JSON.parse(v)) : null;
      }
      return r;
    });
  }

  private async runWrite(): Promise<Row[] | null> {
    const t = info(this.table);
    const statements: D1PreparedStatement[] = [];

    if (this.mode === "insert" || this.mode === "upsert") {
      for (const raw of this.rows) {
        const row: Row = { ...raw };
        if (t.key.length === 1 && t.key[0] === "id" && row.id == null)
          row.id = crypto.randomUUID();
        const cols = Object.keys(row).filter((c) => row[c] !== undefined);
        const params = cols.map((c) => encode(this.table, c, row[c]));
        let sql = `INSERT INTO ${q(this.table)} (${cols.map(q).join(", ")}) VALUES (${cols
          .map(() => "?")
          .join(", ")})`;
        if (this.mode === "upsert") {
          const target = this.conflict ?? t.key;
          const sets = cols.filter((c) => !target.includes(c));
          sql += ` ON CONFLICT (${target.map(q).join(", ")}) DO ${
            this.ignoreDuplicates || !sets.length
              ? "NOTHING"
              : `UPDATE SET ${sets.map((c) => `${q(c)} = excluded.${q(c)}`).join(", ")}`
          }`;
        }
        statements.push(this.d1.prepare(`${sql} RETURNING *`).bind(...params));
      }
    } else {
      const params: unknown[] = [];
      let sql: string;
      if (this.mode === "update") {
        const cols = Object.keys(this.patch).filter(
          (c) => this.patch[c] !== undefined,
        );
        if (!cols.length) return this.selectList === null ? null : [];
        params.push(...cols.map((c) => encode(this.table, c, this.patch[c])));
        sql = `UPDATE ${q(this.table)} SET ${cols.map((c) => `${q(c)} = ?`).join(", ")}`;
      } else sql = `DELETE FROM ${q(this.table)}`;
      // Plain column names here: writes don't join other tables
      if (this.filters.length) sql += this.whereSql([], params, "");
      statements.push(this.d1.prepare(`${sql} RETURNING *`).bind(...params));
    }

    const results = await this.d1.batch<Row>(statements);
    const rows = results
      .flatMap((r) => r.results)
      .map((r) => decode(this.table, r));
    // Like Supabase: rows only come back when .select() asked for them
    if (this.selectList === null) return null;
    const { cols } = parseSelect(this.table, this.selectList);
    if (cols.includes("*")) return rows;
    return rows.map((r) => Object.fromEntries(cols.map((c) => [c, r[c]])));
  }
}

// ─── Entry points ────────────────────────────────────────────────────────
function binding(): D1Database {
  const { env } = getCloudflareContext();
  const d1 = (env as unknown as { DB?: D1Database }).DB;
  if (!d1) throw new Error("The D1 database binding DB is missing");
  return d1;
}

export function db() {
  const d1 = binding();
  return { from: (table: string) => new Query(d1, table) };
}

// Several writes that must all happen or none (D1 runs a batch as one transaction)
export async function dbBatch(sql: { query: string; params?: unknown[] }[]) {
  const d1 = binding();
  return d1.batch(
    sql.map((s) => d1.prepare(s.query).bind(...(s.params ?? []))),
  );
}
