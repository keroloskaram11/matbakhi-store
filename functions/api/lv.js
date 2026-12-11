// POST /api/lv  Records a store visit event. Adds the visitor's country and region (from Cloudflare) and passes the user agent so the database can ignore bots.
const SB = "https://vezbhmmufmvgquoujylm.supabase.co/rest/v1/rpc/log_event", KEY = "sb_publishable_I4QL77kVT2kJWz8VfMEAlg_ZwUhvNcj";
export async function onRequestPost({ request }) {
  try {
    const b = await request.json(), cf = request.cf || {};
    const body = { p_sid: String(b.p_sid || ""), p_kind: String(b.p_kind || ""), p_path: String(b.p_path || ""), p_website: "", p_src: String(b.p_src || "").slice(0, 40), p_country: String(cf.country || ""), p_region: String(cf.region || ""), p_ssid: String(b.p_ssid || "").slice(0, 64), p_nt: !!b.p_nt };
    await fetch(SB, { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json", "User-Agent": request.headers.get("user-agent") || "" }, body: JSON.stringify(body) });
  } catch (e) {}
  return new Response("ok", { status: 200, headers: { "Cache-Control": "no-store" } });
}
