/* Install hint for iPhone Safari: shows how to add the page to the home screen. Hidden when already installed. Add ?install=1 to any page to force it. */
(function () {
  try {
    var ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua), sa = navigator.standalone === true || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
    if (!ios || sa) return;
    var admin = /^\/admin/.test(location.pathname), force = /[?&]install=1/.test(location.search), k = "pwa_off_" + (admin ? "a" : "s");
    if (!force && localStorage.getItem(k)) return;
    if (!admin && !force) { if (!sessionStorage.getItem("pwa_c")) { sessionStorage.setItem("pwa_c", "1"); localStorage.setItem("pwa_n", String((+localStorage.getItem("pwa_n") || 0) + 1)) } if ((+localStorage.getItem("pwa_n") || 0) < 3) return }
    var inapp = /FBAN|FBAV|Instagram|TikTok|musical_ly|Line\/|MicroMessenger|CriOS|FxiOS/.test(ua), nm = admin ? "لوحة التحكم" : "المتجر";
    var share = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a7aff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle"><path d="M12 3v12M8 7l4-4 4 4M5 12v8h14v-8"/></svg>';
    var steps = inapp ? '<ol style="margin:8px 0 0;padding:0 18px"><li>اضغط على النقط الثلاث أو أيقونة المتصفح</li><li>اختار "فتح في Safari"</li><li>بعدين كمل الخطوات اللي هتظهر لك</li></ol>'
      : '<ol style="margin:8px 0 0;padding:0 18px"><li>اضغط زر المشاركة ' + share + ' اللي تحت في Safari</li><li>اختار "إضافة إلى الشاشة الرئيسية"</li><li>اضغط "إضافة"</li></ol><div style="margin-top:6px;color:#666">لو عندك أيقونة قديمة للموقع على الشاشة، امسحها الأول وبعدين ضيف من جديد.</div>';
    var d = document.createElement("div");
    d.setAttribute("dir", "rtl");
    d.style.cssText = "position:fixed;left:10px;right:10px;bottom:10px;z-index:99999;background:#fff;color:#222;border:1px solid #ddd;border-radius:14px;box-shadow:0 6px 24px #0004;padding:12px 14px;font:14px/1.6 Cairo,system-ui,sans-serif";
    d.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>ثبّت ' + nm + ' كتطبيق على موبايلك</b><button type="button" aria-label="إغلاق" style="border:0;background:#eee;border-radius:8px;padding:2px 10px;font-size:16px">x</button></div>' + steps;
    d.querySelector("button").onclick = function () { try { localStorage.setItem(k, "1") } catch (e) {} d.remove() };
    var go = function () { document.body.appendChild(d) };
    if (document.body) setTimeout(go, 1500); else addEventListener("DOMContentLoaded", function () { setTimeout(go, 1500) });
  } catch (e) {}
})();
