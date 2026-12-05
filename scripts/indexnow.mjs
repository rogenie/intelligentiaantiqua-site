// Tell IndexNow search engines (Bing and others) which pages exist, after a deploy.
// Reads the live sitemap, so it only lists what is actually published.
// IndexNow needs no account: the key file in public/ proves we own the host.
// Docs: https://www.indexnow.org/documentation
import fs from 'node:fs';

const SITE = 'https://intelligentiaantiqua.com';
const HOST = 'intelligentiaantiqua.com';

const keyFile = fs.readdirSync('public').find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) {
  console.log('No IndexNow key file in public/. Skipping.');
  process.exit(0);
}
const key = fs.readFileSync(`public/${keyFile}`, 'utf8').trim();

async function locs(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} returned ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const sitemaps = await locs(`${SITE}/sitemap-index.xml`);
const urls = [];
for (const sm of sitemaps) urls.push(...(await locs(sm)));
const urlList = [...new Set(urls)].filter((u) => u.startsWith(`${SITE}/`));

if (urlList.length === 0) {
  console.log('Sitemap listed no URLs. Skipping.');
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `${SITE}/${keyFile}`, urlList }),
});
console.log(`IndexNow: sent ${urlList.length} URLs, response ${res.status}`);
// 200 and 202 both mean received. Never fail the deploy over this.
