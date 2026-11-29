import * as L from "../lib/lib.mjs";
// Standalone contact page. Phone and email come from settings (contact_phone, contact_email).
export default async (req, context) => {
  try {
    const [S, cats] = await Promise.all([L.settings(), L.categories()]);
    const name = S.store_name || "المتجر";
    const phone = String(S.contact_phone || "").trim(), email = String(S.contact_email || "").trim();
    let wa = phone.replace(/\D/g, ""); if (/^0\d{10}$/.test(wa)) wa = "20" + wa.slice(1);
    const rows = [];
    if (phone) rows.push(`<p><b>الهاتف:</b> <a href="tel:${L.esc(phone)}" dir="ltr">${L.esc(phone)}</a></p>`);
    if (wa) rows.push(`<p><b>واتساب:</b> <a href="https://wa.me/${L.esc(wa)}" target="_blank" rel="noopener">ابعتلنا رسالة على واتساب</a></p>`);
    if (email) rows.push(`<p><b>البريد الإلكتروني:</b> <a href="mailto:${L.esc(email)}" dir="ltr">${L.esc(email)}</a></p>`);
    if (S.contact_address) rows.push(`<p><b>العنوان:</b> ${L.esc(S.contact_address)}</p>`);
    const main = `${L.crumbHtml([["الرئيسية", "/"], ["تواصل معنا", "/contact"]])}<h1 class="sec">تواصل معنا</h1><div class="box legal">${rows.join("\n")}<p>تابعنا على:</p>${L.socialHtml(S)}</div>`;
    return L.send(L.layout({ req, S, cats, title: `تواصل معنا | ${name}`, desc: `تواصل مع ${name} على الهاتف أو واتساب أو البريد الإلكتروني`, path: "/contact", body: { main } }));
  } catch (e) { return L.fail(e) }
};
export const config = { path: ["/contact"] };
