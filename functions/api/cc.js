// GET /api/cc  Returns the visitor's country code from the edge, so the store loads ad pixels only for visitors in Egypt (the store ships inside Egypt only).
export async function onRequestGet({ request }) {
  const c = String((request.cf || {}).country || "");
  return new Response(JSON.stringify({ c }), { status: 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}
