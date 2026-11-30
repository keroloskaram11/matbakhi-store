// Regression check for Meta tracking. Run: node tests/tracking-check.mjs  (from the repo root)
// Fails (exit 1) if any browser pixel event can be sent without an eventID, or if a server (CAPI) event is sent without the same id.
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../store.js", import.meta.url), "utf8");
const errs = [];
// 1) every fbq("track", ...) call must pass { eventID: ... }
const calls = [...src.matchAll(/fbq\(\s*["']track["']([^;]*?)\)(?=\s*[;}\)]|\s*else|\s*\}|$)/g)];
if (!calls.length) errs.push("no fbq track calls found (store.js changed shape?)");
for (const m of calls) { if (!/eventID/.test(m[0]) && !/else\s*fbq/.test(m[0])) errs.push("fbq track without eventID: " + m[0].slice(0, 120)); }
// 2) the generic track() must always build an id before calling fbq, and the 'else fbq(...)' branch (no id) must not exist
if (/if\s*\(eid\)\s*fbq\([^)]*\)\s*;?\s*else\s*fbq/.test(src)) errs.push("track() still has a fallback that sends fbq without eventID");
// 3) every capi(...) call (not the definition) must pass an event id as 2nd argument
for (const m of src.matchAll(/(?<![\w.])capi\(\s*([^,()]+)\s*(?:,\s*([^,()]+))?/g)) {
  const isDef = /^name$/.test(m[1].trim()); if (isDef) continue;
  if (!m[2]) errs.push("capi() call without event id: capi(" + m[1] + ")");
}
// 4) PageView browser id and server id must be the same variable
if (!/fbq\('track','PageView',\{\},\{eventID:'" \+ window\.__pvid/.test(src) || !/capi\("PageView", window\.__pvid\)/.test(src)) errs.push("PageView browser/server id pairing changed");
// 5) Purchase id must be p<order_no> in the browser (the database trigger uses 'p'||order_no)
if (!/ev === "Purchase" && d\.order_no \? "p" \+ d\.order_no/.test(src)) errs.push("Purchase eventID is no longer 'p'+order_no (must match the database trigger)");
if (errs.length) { console.error("TRACKING CHECK FAILED:\n- " + errs.join("\n- ")); process.exit(1) }
console.log("tracking check OK: " + calls.length + " fbq track calls carry eventID; all capi calls carry an id");
