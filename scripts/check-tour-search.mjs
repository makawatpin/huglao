import assert from "node:assert/strict";

const base = process.argv[2];
assert(base, "Run node scripts/check-tour-search.mjs http://127.0.0.1:3000");
const site = "https://www.huglao.com";
const vv = "/tours/vang-vieng-2-days-1-night/";
const long = "/tours/vang-vieng-3-days-2-nights/";
const mf = "/tours/muang-feuang-2-days-1-night/";
const both = "/tours/vientiane-muang-feuang-vang-vieng-3-days/";
async function get(path) {
  const response = await fetch(new URL(path, base), {redirect:"error"});
  assert.equal(response.status, 200, path);
  return response.text();
}
const sitemap = await get("/sitemap.xml");
for (const path of ["/tours/", vv, long, mf, both]) {
  const html = await get(path);
  assert(sitemap.includes("<loc>" + site + path + "</loc>"), "Missing sitemap URL " + path);
  assert(html.includes('rel="canonical" href="' + site + path + '"'), "Canonical " + path);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
  const entities = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .flatMap(match => { const data = JSON.parse(match[1]); return data["@graph"] ?? [data]; });
  for (const type of path === "/tours/" ? ["ItemList"] : ["TouristTrip","BreadcrumbList","FAQPage"]) {
    assert(entities.some(item => item["@type"] === type), path + " missing " + type);
  }
}
const sources = [
  ["/articles/", [vv,long,mf,both]],
  ["/articles/vang-vieng-railway-station/", [vv,long]],
  ...["bannam-cafe-vang-vieng","blue-lagoon-3-vang-vieng","tham-chang-cave-vang-vieng","the-mini-cafe-vang-vieng"]
    .map(slug => ["/articles/" + slug + "/", [vv,long]]),
  ["/articles/muang-feuang-day-or-overnight/", [mf,both]],
  ["/vang-vieng/", [vv,long]],
  ["/travel-with-us/", ["/tours/"]],
  ["/routes/muang-feuang-vang-vieng/", [mf,both]],
  ["/routes/nam-ngum-muang-feuang-vang-vieng/", [mf,both]],
];
for (const [path, targets] of sources) {
  const html = await get(path);
  for (const target of targets) assert(html.includes('href="' + target + '"'), path + " missing " + target);
}
console.log("Verified 5 tour pages and links from " + sources.length + " source pages.");
