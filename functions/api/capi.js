// POST /api/capi  Skips visitors outside Egypt. Relays a browser event to the database's Conversions API function and adds the visitor's real IP (IPv6 when the visitor has one) and user agent, which Meta uses for matching. When the visitor has not given a city, the edge's approximate city, governorate and postal code (Egypt only) are added as a matching hint.
const SB = "https://vezbhmmufmvgquoujylm.supabase.co/rest/v1/rpc/capi_event", KEY = "sb_publishable_I4QL77kVT2kJWz8VfMEAlg_ZwUhvNcj";
export async function onRequestPost({ request }) {
  try {
    const b = await request.json();
    const cc = String((request.cf || {}).country || "");
    const dnt = String(request.headers.get("dnt") || request.headers.get("sec-gpc") || "");
    if (dnt === "1") return new Response("ok", { status: 200, headers: { "Cache-Control": "no-store" } });
    if (cc && cc !== "EG") return new Response("ok", { status: 200, headers: { "Cache-Control": "no-store" } });
    const ip = request.headers.get("cf-connecting-ip") || "";
    const data = b.p_data && typeof b.p_data === "object" ? b.p_data : {};
    try { const cf = request.cf || {}; if (!data.ct && cf.country === "EG" && cf.city && /^[A-Za-z .'-]{2,40}$/.test(String(cf.city))) data.ct = String(cf.city); if (cf.country === "EG") { if (!data.st && cf.region && /^[A-Za-z .'-]{2,40}$/.test(String(cf.region))) data.st = String(cf.region).replace(/\s*governorate$/i, "").replace(/[^A-Za-z]/g, "").toLowerCase(); if (!data.zp && cf.postalCode && /^[0-9A-Za-z -]{3,10}$/.test(String(cf.postalCode))) data.zp = String(cf.postalCode) } } catch (e) {}
    const body = { p_name: String(b.p_name || ""), p_event_id: String(b.p_event_id || ""), p_url: String(b.p_url || ""), p_fbp: String(b.p_fbp || ""), p_fbc: String(b.p_fbc || ""), p_data: data, p_ip: ip };
    await fetch(SB, { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json", "User-Agent": request.headers.get("user-agent") || "" }, body: JSON.stringify(body) });
  } catch (e) {}
  return new Response("ok", { status: 200, headers: { "Cache-Control": "no-store" } });
}
