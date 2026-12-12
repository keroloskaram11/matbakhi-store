// Regenerates sitemap.xml (sitemap index) + sitemap-N.xml from the live Matbakhi store data.
// Only public data is read, with the publishable (public) Supabase key.
import { writeFileSync, readdirSync, unlinkSync } from "node:fs";

const SB = process.env.SUPABASE_URL || "https://vezbhmmufmvgquoujylm.supabase.co";
const KEY = process.env.SUPABASE_KEY || "sb_publishable_I4QL77kVT2kJWz8VfMEAlg_ZwUhvNcj";
const BASE = (process.env.SITE_BASE || "https://matbakhi-store.pages.dev").replace(/\/+$/, "");
const CHUNK = 500;

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const day = (d) => (d ? String(d).slice(0, 10) : null);

async function rest(path, { count } = {}) {
  const r = await fetch(SB + "/rest/v1/" + path, {
    headers: { apikey: KEY, ...(count ? { Prefer: "count=exact" } : {}) },
  });
  if (!r.ok) throw new Error("supabase " + r.status + " " + path);
  const data = await r.json();
  if (!count) return data;
  const m = /\/(\d+)$/.exec(r.headers.get("content-range") || "");
  return { data, total: m ? +m[1] : data.length };
}

async function main() {
  let site = BASE;
  try {
    const rows = await rest("settings?select=key,value");
    const s = {};
    rows.forEach((r) => (s[r.key] = r.value));
    if (s.site_url) site = String(s.site_url).trim().replace(/\/+$/, "");
  } catch (e) {
    console.warn("settings skipped:", e.message);
  }

  const cats = await rest("categories?select=id,name,slug&active=eq.true&order=sort_order.asc,name.asc");

  let prods = [];
  for (let from = 0; ; from += 1000) {
    const d = await rest(`products?select=slug,image_url,name,updated_at,image_alt&listed=eq.true&order=created_at.desc&limit=1000&offset=${from}`);
    prods = prods.concat(d);
    if (d.length < 1000) break;
  }

  let lps = [];
  try {
    lps = await rest("landing_pages?select=slug,updated_at&published=eq.true&limit=200");
  } catch (e) {
    console.warn("landing pages skipped:", e.message);
  }

  const counts = await Promise.all(
    cats.map((c) =>
      rest(`products?select=id&listed=eq.true&attributes=cs.${encodeURIComponent(JSON.stringify([{ k: "extra_category", v: c.id }]))}&limit=1`, { count: true })
        .then((r) => r.total)
        .catch(() => 1)
    )
  );
  const catsOk = cats.filter((c, i) => counts[i] > 0);

  const url = (loc, lm, extra) => `<url><loc>${esc(loc)}</loc>${lm ? `<lastmod>${lm}</lastmod>` : ""}${extra || ""}</url>`;
  const items = [
    url(site + "/"),
    url(site + "/products"),
    url(site + "/wholesale"),
    ...catsOk.map((c) => url(site + "/c/" + encodeURIComponent(c.slug))),
    ...lps.filter((l) => l.slug).map((l) => url(site + "/lp/" + encodeURIComponent(l.slug), day(l.updated_at))),
    ...prods.filter((p) => p.slug).map((p) => {
      const img = /^https?:\/\//i.test(p.image_url || "")
        ? `<image:image><image:loc>${esc(p.image_url)}</image:loc><image:title>${esc(p.image_alt || p.name)}</image:title></image:image>`
        : "";
      return url(site + "/p/" + encodeURIComponent(p.slug), day(p.updated_at), img);
    }),
  ];

  const header = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n';
  const chunks = [];
  for (let i = 0; i < items.length; i += CHUNK) chunks.push(items.slice(i, i + CHUNK));

  const keep = [];
  chunks.forEach((ch, i) => {
    const name = `sitemap-${i + 1}.xml`;
    keep.push(name);
    writeFileSync(name, header + ch.join("\n") + "\n</urlset>\n", "utf8");
  });
  for (const f of readdirSync(".")) {
    const m = /^sitemap-(\d+)\.xml$/.exec(f);
    if (m && !keep.includes(f)) {
      unlinkSync(f);
      console.log("removed stale", f);
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  const idx = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...keep.map((n) => `<sitemap><loc>${site}/${n}</loc><lastmod>${today}</lastmod></sitemap>`),
    "</sitemapindex>",
    "",
  ].join("\n");
  writeFileSync("sitemap.xml", idx, "utf8");

  // Static index at a stable new name, so Google has a plain file (no per-request function) to fetch.
  writeFileSync("sitemap-index.xml", idx, "utf8");
  writeFileSync("sitemap-index2.xml", idx, "utf8");

  console.log(`ok: ${chunks.length} sitemap files, ${items.length} urls, ${prods.length} products, ${catsOk.length} categories`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

