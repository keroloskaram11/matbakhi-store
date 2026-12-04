// GET /api/cc  Returns the visitor's country code from the edge, so the store loads ad pixels only for visitors in Egypt (the store ships inside Egypt only). Also renews the first-party visitor id cookie (server-set, one year) so returning visitors stay recognised on browsers that wipe script-set storage.
export async function onRequestGet({ request }) {
  const c = String((request.cf || {}).country || "");
  const h = { "Content-Type": "application/json", "Cache-Control": "no-store" };
  try {
    const s = new URL(request.url).searchParams.get("s") || "";
    const ck = ((request.headers.get("cookie") || "").match(/(?:^|; )sid=([A-Za-z0-9-]{16,64})/) || [])[1] || "";
    const v = /^[A-Za-z0-9-]{16,64}$/.test(s) ? s : ck;
    if (v) h["Set-Cookie"] = "sid=" + v + "; Max-Age=31536000; Path=/; SameSite=Lax; Secure";
  } catch (e) {}
  return new Response(JSON.stringify({ c }), { status: 200, headers: h });
}
