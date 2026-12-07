// Checks every source URL in src/content for reachability. Usage: node scripts/check-links.mjs
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith(".ts") && files.push(p); } };
walk("src/content");
const urls = new Set();
for (const f of files) for (const m of readFileSync(f, "utf8").matchAll(/url:\s*"([^"]+)"/g)) if (/^https?:/.test(m[1])) urls.add(m[1]); // site-relative files in public/ are not fetched
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";
const results = await Promise.all([...urls].map(async (u) => {
  try {
    const r = await fetch(u, { redirect: "follow", headers: { "user-agent": UA, accept: "text/html,application/pdf,*/*" }, signal: AbortSignal.timeout(20000) });
    return [r.status, u, r.url !== u ? "-> " + r.url : ""];
  } catch (e) { return ["ERR", u, String(e.cause?.code ?? e.name)]; }
}));
results.sort((a, b) => String(a[0]).localeCompare(String(b[0])));
for (const r of results) console.log(r.join("  "));
const bad = results.filter((r) => r[0] !== 200);
console.log(`\n${results.length} urls, ${bad.length} not 200`);
