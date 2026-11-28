import "server-only";
import { after } from "next/server";
import { dayNumber } from "./days";
import { getAllProducts } from "./products";
import { SITE_URL } from "./site";
import { db } from "./db";

// IndexNow tells Bing, Yandex, Seznam, Naver and other search engines that a
// page is new or changed, so they crawl it within minutes instead of days.
// (Bing's index also feeds AI search tools. Google doesn't use IndexNow; it
// finds pages through the sitemap.)
//
// The key isn't a secret: search engines check it by reading the key file
// public/<key>.txt at the site's root. It must sit at the root: a key file in
// a folder only covers addresses inside that folder.
export const INDEXNOW_KEY = "e1097d0222555a94548038d44be4d583";

const store = () => db();

// Pages that change when a launch goes live, is edited or is removed
export const launchPaths = (slug: string) => [
  `/products/${slug}`,
  `/alternatives/${slug}`,
];

const indexNowEndpoints = [
  "https://api.indexnow.org/indexnow",
  "https://www.bing.com/indexnow",
  "https://yandex.com/indexnow",
];

// Sends pages to IndexNow. Only from the real site: never from localhost.
export async function notifyIndexNow(paths: string[]) {
  let site: URL;
  try {
    site = new URL(SITE_URL);
  } catch {
    return false;
  }
  if (
    site.protocol !== "https:" ||
    /^(localhost|127\.|\[::1\])/.test(site.hostname)
  )
    return false;
  const urlList = [...new Set(paths)]
    .map((p) => `${site.origin}${p}`)
    .slice(0, 10000);
  if (!urlList.length) return false;
  const body = JSON.stringify({
    host: site.host,
    key: INDEXNOW_KEY,
    keyLocation: `${site.origin}/${INDEXNOW_KEY}.txt`,
    urlList,
  });
  // Any one of these shares the pages with all the others. The shared
  // address limits busy servers (ours share their outgoing addresses), so if
  // it says "busy" we ask the search engines directly.
  for (const endpoint of indexNowEndpoints) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json; charset=utf-8" },
        body,
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) return true;
      console.error(
        `IndexNow (${new URL(endpoint).host}) answered ${res.status}`,
      );
      // Wrong key or addresses: another engine would say the same
      if (res.status !== 429 && res.status < 500) return false;
    } catch (e) {
      console.error(`IndexNow (${new URL(endpoint).host}) didn't answer`, e);
    }
  }
  return false;
}

// After the response is sent, so visitors never wait for it
export function pingLater(paths: string[]) {
  try {
    after(() => notifyIndexNow(paths).then(() => undefined));
  } catch {
    // Outside a request (scripts, tests): nothing to do
  }
}

export const pingLaunch = (slug: string) => pingLater(launchPaths(slug));

// Launch days start at midnight UTC, when nothing on the site runs. So the
// first request of each day sends that day's new launches. The database row
// makes sure only one server does it.
let checkedDay = 0;
// After a failed send, wait before this server tries again
let retryAt = 0;
export function pingTodaysLaunches() {
  const today = dayNumber(new Date());
  if (checkedDay === today || Date.now() < retryAt) return;
  checkedDay = today;
  try {
    after(async () => {
      const { error } = await store()
        .from("indexnow_pings")
        .insert({ day: today, urls: 0 });
      // Already sent today (or the table doesn't exist yet)
      if (error) return;
      const launches = (await getAllProducts()).filter(
        (p) => !p.sample && p.day === today,
      );
      const paths = [
        "/",
        "/products",
        ...launches.flatMap((p) => launchPaths(p.slug)),
      ];
      if (await notifyIndexNow(paths)) {
        await store()
          .from("indexnow_pings")
          .update({ urls: paths.length })
          .eq("day", today);
        return;
      }
      // Didn't go through (busy or down): free the day and try again in
      // 15 minutes, on this server or another
      await store().from("indexnow_pings").delete().eq("day", today);
      checkedDay = 0;
      retryAt = Date.now() + 15 * 60_000;
    });
  } catch {
    checkedDay = 0;
  }
}
