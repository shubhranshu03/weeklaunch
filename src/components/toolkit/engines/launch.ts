import type { Registry } from "../types";

// When a moment in one time zone happens everywhere else

const zones: [string, string][] = [
  ["UTC", "UTC"],
  ["America/Los_Angeles", "San Francisco"],
  ["America/New_York", "New York"],
  ["America/Sao_Paulo", "São Paulo"],
  ["Europe/London", "London"],
  ["Europe/Berlin", "Berlin"],
  ["Asia/Dubai", "Dubai"],
  ["Asia/Kolkata", "India"],
  ["Asia/Singapore", "Singapore"],
  ["Asia/Tokyo", "Tokyo"],
  ["Australia/Sydney", "Sydney"],
];

// Minutes a zone is ahead of UTC at a moment
function offset(zone: string, at: number) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
      .formatToParts(new Date(at))
      .map((x) => [x.type, x.value]),
  );
  const asUtc = Date.UTC(
    +p.year,
    +p.month - 1,
    +p.day,
    +p.hour,
    +p.minute,
    +p.second,
  );
  return Math.round((asUtc - at) / 60000);
}

// A wall-clock time in a zone, as a moment
function fromZone(local: string, zone: string) {
  const m = local.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m) return null;
  const guess = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
  let at = guess - offset(zone, guess) * 60000;
  at = guess - offset(zone, at) * 60000;
  return at;
}

const nextUtcMidnight = () => {
  const d = new Date();
  d.setUTCHours(24, 0, 0, 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T00:00`;
};

export const engines: Registry = {
  "launch-time-converter": {
    fields: [
      {
        id: "when",
        label: "Date and time",
        type: "datetime-local",
        value: nextUtcMidnight(),
      },
      {
        id: "zone",
        label: "In this time zone",
        type: "select",
        value: "UTC",
        options: zones.map(([z, n]) => [
          z,
          n === "UTC" ? "UTC" : `${n} (${z})`,
        ]),
      },
    ],
    run: (v) => {
      const at = fromZone(v.when, v.zone);
      if (at == null) return { error: "Pick a date and time." };
      const fmt = (zone: string) =>
        new Date(at).toLocaleString("en-US", {
          timeZone: zone,
          weekday: "short",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        });
      const local = Intl.DateTimeFormat().resolvedOptions().timeZone;
      return {
        items: [{ label: `Your time (${local})`, text: fmt(local) }],
        table: {
          head: ["City", "Local time"],
          rows: zones.map(([z, n]) => [n, fmt(z)]),
        },
        notes: [
          "IndieShip launch days start at midnight UTC. Share your launch when your audience is awake, then keep sharing through the day.",
        ],
      };
    },
  },
};
