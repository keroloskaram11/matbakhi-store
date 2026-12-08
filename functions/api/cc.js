// GET /api/cc  Returns the visitor's country code from the edge, so the store loads ad pixels only for visitors in Egypt (the store ships inside Egypt only). Also renews the first-party visitor id cookie (server-set, one year) so returning visitors stay recognised on browsers that wipe script-set storage.
// Also flags automated visitors (bots, crawlers, previewers, uptime checks) so the store never loads an ad pixel for them, and logs one row per page load (country, user agent, ip) for traffic-quality checks.
const SB = "https://vezbhmmufmvgquoujylm.supabase.co/rest/v1/rpc/log_req", KEY = "sb_publishable_I4QL77kVT2kJWz8VfMEAlg_ZwUhvNcj";
const BOT = /(bot|crawl|spider|slurp|headless|lighthouse|pagespeed|gtmetrix|pingdom|uptime|monitor|facebookexternalhit|preview|python|curl|wget|go-http|java\/|okhttp|node-fetch|axios|scrapy|httpclient|cloudflare)/;
export async function onRequestGet(ctx) {
  const request = ctx.request, c = String((request.cf || {}).country || ""), h = { "Content-Type": "application/json", "Cache-Control": "no-store" };
  const ua = String(request.headers.get("user-agent") || ""), bot = BOT.test(ua.toLowerCase());
  try {
    const s = new URL(request.url).searchParams.get("s") || "";
    const ck = ((request.headers.get("cookie") || "").match(/(?:^|; )sid=([A-Za-z0-9-]{16,64})/) || [])[1] || "";
    const v = /^[A-Za-z0-9-]{16,64}$/.test(s) ? s : ck;
    if (v) h["Set-Cookie"] = "sid=" + v + "; Max-Age=31536000; Path=/; SameSite=Lax; Secure";
  } catch (e) {}
  try {
    let ref = ""; try { ref = new URL(String(request.headers.get("referer") || "")).pathname.slice(0, 120) } catch (e) {}
    const body = JSON.stringify({ p_country: c, p_ua: ua, p_ip: String(request.headers.get("cf-connecting-ip") || ""), p_path: ref, p_bot: bot });
    const p = fetch(SB, { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" }, body }).catch(() => {});
    if (ctx.waitUntil) ctx.waitUntil(p);
  } catch (e) {}
  return new Response(JSON.stringify({ c, bot }), { status: 200, headers: h });
}
