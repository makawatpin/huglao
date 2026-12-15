// Run after vercel build, before vercel deploy --prebuilt. Never changes live routes.
import { readFileSync, writeFileSync } from "node:fs"
import assert from "node:assert/strict"

const file = new URL("../.vercel/output/config.json", import.meta.url)
const { redirects } = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url)))
const path = "/car-with-driver/van-vip"
const target = "https://www.huglao.com/van-laos/"
for (const source of [path, path + "/"]) {
  const rule = redirects.find(entry => entry.source === source)
  assert.equal(rule?.destination, target)
  assert.equal(rule.permanent, true)
}
const src = "^" + path + "/?$"
const direct = { src, status: 308, headers: { Location: target } }

function prepare(config) {
  assert.equal(config.version, 3)
  assert.ok(Array.isArray(config.routes) && config.routes.length)
  const existing = config.routes.find(route => route.src === src)
  if (existing) {
    assert.equal(existing.status, 308)
    assert.equal(existing.headers?.Location ?? existing.headers?.location, target)
    assert.ok(!existing.has && !existing.missing && !existing.continue)
  }
  // Match only the retired slug before Next's general trailing slash rule.
  return { ...config, routes: [existing ?? direct, ...config.routes.filter(r => r !== existing)] }
}

if (process.argv.includes("--test")) {
  const config = { version: 3, routes: [{ src: "^/.*$", status: 308 }, { handle: "filesystem" }] }
  const result = prepare(config)
  assert.deepEqual(prepare(result), result)
  assert.deepEqual(result.routes.slice(1), config.routes)
  for (const suffix of ["", "/", "?utm_source=test", "/?ref=a"]) {
    const url = new URL(path + suffix, target)
    assert.equal(result.routes.find(r => r.src && new RegExp(r.src).test(url.pathname)).headers.Location, target)
  }
  for (const other of ["/van-laos/", path + "-other", path + "/child", "/car-with-driver/"]) {
    assert.equal(new RegExp(src).test(other), false)
  }
  console.log("VIP route and exclusions OK")
} else {
  const config = JSON.parse(readFileSync(file))
  writeFileSync(file, JSON.stringify(prepare(config), null, 2) + "\n")
}
