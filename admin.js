/* ===== v17 design-system dialogs + toasts ===== */
(()=>{
const wrap=()=>{let w=document.querySelector(".ui-tw");if(!w){w=document.createElement("div");w.className="ui-tw";document.body.appendChild(w)}return w};
window.uiToast=(t,ok)=>{try{const _s=String(t==null?"":t);if(!_s.trim())return;if(/^(جاري|بيتم|جارٍ)/.test(_s))return;const w=wrap();const e=document.createElement("div");const bad=ok===false||(ok===undefined&&/خطأ|فشل|error|مش قادر|غير متاح|لازم/i.test(String(t)));e.className="ui-toast "+(ok===true?"ok":bad?"err":"n");const i=document.createElement("span");i.className="ui-ico";i.textContent=ok===true?"\u2713":bad?"!":"\u2022";const s=document.createElement("span");s.className="ui-tx";s.textContent=t;e.append(i,s);w.appendChild(e);requestAnimationFrame(()=>e.classList.add("on"));setTimeout(()=>{e.classList.remove("on");setTimeout(()=>e.remove(),220)},bad?5200:3000)}catch(_){}};
window.uiConfirm=(msg,o)=>{o=o||{};return new Promise(res=>{
 const ov=document.createElement("div");ov.className="ui-ov";
 const dg=document.createElement("div");dg.className="ui-dlg";dg.setAttribute("role","dialog");dg.setAttribute("aria-modal","true");
 const h=document.createElement("h4");h.textContent=o.title||"تأكيد";
 const p=document.createElement("p");p.textContent=msg;
 const ac=document.createElement("div");ac.className="acts";
 const no=document.createElement("button");no.type="button";no.className="no";no.textContent=o.cancel||"إلغاء";
 const ok=document.createElement("button");ok.type="button";ok.className="ok";ok.textContent=o.ok||"تأكيد";
 ac.append(no,ok);dg.append(h,p,ac);ov.append(dg);document.body.appendChild(ov);
 requestAnimationFrame(()=>ov.classList.add("on"));
 let closed=false;const done=v=>{if(closed)return;closed=true;ov.classList.remove("on");document.removeEventListener("keydown",key);setTimeout(()=>ov.remove(),180);res(v)};
 const key=e=>{if(e.key==="Escape"){e.preventDefault();done(false)}else if(e.key==="Enter"){e.preventDefault();done(true)}};
 document.addEventListener("keydown",key);
 ok.onclick=()=>done(true);no.onclick=()=>done(false);ov.onclick=e=>{if(e.target===ov)done(false)};
 setTimeout(()=>{try{ok.focus()}catch(_){}},40);
})};
window.uiPrompt=(msg,o)=>{o=o||{};return new Promise(res=>{
 const ov=document.createElement("div");ov.className="ui-ov";
 const dg=document.createElement("div");dg.className="ui-dlg ui-prm";dg.setAttribute("role","dialog");dg.setAttribute("aria-modal","true");
 const h=document.createElement("h4");h.textContent=o.title||"إدخال قيمة";
 const p=document.createElement("p");p.textContent=msg;
 const inp=document.createElement("input");inp.type="text";inp.inputMode="decimal";inp.dir="ltr";inp.className="ui-inp";inp.autocomplete="off";
 if(o.value!=null)inp.value=String(o.value);if(o.placeholder)inp.placeholder=o.placeholder;
 const er=document.createElement("div");er.className="ui-perr";
 const ac=document.createElement("div");ac.className="acts";
 const no=document.createElement("button");no.type="button";no.className="no";no.textContent=o.cancel||"إلغاء";
 const ok=document.createElement("button");ok.type="button";ok.className="ok";ok.textContent=o.ok||"تأكيد";
 ac.append(no,ok);dg.append(h,p,inp,er,ac);ov.append(dg);document.body.appendChild(ov);
 requestAnimationFrame(()=>{ov.classList.add("on");try{inp.focus();inp.select()}catch(_){}});
 let closed=false;const done=v=>{if(closed)return;closed=true;ov.classList.remove("on");document.removeEventListener("keydown",key);setTimeout(()=>ov.remove(),180);res(v)};
 const norm=()=>String(inp.value||"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[,\s]/g,".");
 const submit=()=>{const raw=norm();if(raw===""){er.textContent="اكتب قيمة";return}if(!/^\d+(\.\d+)?$/.test(raw)){er.textContent="أرقام فقط";return}done(Number(raw))};
 const key=e=>{if(e.key==="Escape"){e.preventDefault();done(null)}else if(e.key==="Enter"){e.preventDefault();submit()}};
 document.addEventListener("keydown",key);
 ok.onclick=submit;no.onclick=()=>done(null);ov.onclick=e=>{if(e.target===ov)done(null)};
 inp.oninput=()=>{er.textContent=""};
})};
})();
const sb=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const $=i=>document.getElementById(i);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dmy=iso=>/^\d{4}-\d\d-\d\d/.test(iso||"")?iso.slice(8,10)+"/"+iso.slice(5,7)+"/"+iso.slice(0,4):"";
const pdmy=t=>{const m=/^(\d{1,2})\D(\d{1,2})\D(\d{4})$/.exec(String(t||"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).trim());return m?m[3]+"-"+m[2].padStart(2,"0")+"-"+m[1].padStart(2,"0"):""};
const dIn=(id,v)=>`<input id="${id}" type="text" inputmode="numeric" dir="ltr" placeholder="DD/MM/YYYY" maxlength="10" autocomplete="off" value="${esc(v)}">`;
const imgOf=i=>{const p=D.products.find(x=>String(x.id)===String(i.product_id));const u=p&&p.image_url;return /^https?:\/\//.test(u||"")?u:""};
const fmt=n=>Number(n||0).toLocaleString("en-US",{maximumFractionDigits:2});
const num=v=>{const n=parseFloat(String(v).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)));return isNaN(n)?0:n};
const today=()=>new Date().toISOString().slice(0,10);
const D={products:[],costs:{},tiers:{},cats:[],statuses:[],orders:[],settings:{},zones:[],wholesale:[]};
const NAV=[["home","الرئيسية"],["products","المنتجات"],["stock","المخزون"],["cats","الأقسام"],["orders","الطلبات"],["customers","العملاء"],["abandoned","سلات متروكة"],["reports","التقارير والأرباح"],["analytics","التحليلات"],["visits","الزيارات"],["legal","الصفحات القانونية"],["mkt","أدوات التسويق"],["apps","التطبيقات"],["aisearch","البحث الذكي"],["aimgr","مدير المتجر الذكي"],["lpages","صفحات الهبوط"],["devtool","المطور الذكي"],["mktai","وكيل التسويق"],["resai","وكيل البحث"],["look","مظهر المتجر"],["shipping","الشحن"],["coupons","العروض وكوبونات الخصم"],["wallet","المحفظة"],["payments","الدفع الأونلاين"],["carriers","عقود شركات الشحن"],["settings","الإعدادات"],["staff","الموظفين والصلاحيات"]];
const AREA={products:"products",stock:"products",cats:"products",orders:"orders",customers:"customers",abandoned:"abandoned",reports:"reports",analytics:"reports",legal:"pages",apps:"apps",mkt:"apps",aisearch:"settings",aimgr:"products",lpages:"pages",devtool:"settings",look:"settings",shipping:"shipping",coupons:"discounts",settings:"settings",staff:"permissions",wallet:"wallet",payments:"payment",carriers:"shipping"};
const AREAS=[["orders","الطلبات"],["abandoned","السلات المتروكة"],["products","المنتجات والأقسام"],["reviews","التقييمات"],["customers","العملاء"],["discounts","الخصومات والكوبونات"],["settings","الإعدادات (المتجر/الدومين)"],["reports","التقارير والتحليلات"],["apps","التطبيقات"],["payment","الدفع"],["shipping","الشحن"],["pages","الصفحات"],["wallet","المحفظة (القسائم والرصيد)"],["permissions","الموظفين والصلاحيات"]];
let ME={owner:true,perms:{}};const lvl=a=>ME.owner?"full":(ME.perms[a]||"none");
const V={};let tab="home";
async function fetchAll(build){let out=[],from=0;for(;;){const {data,error}=await build().range(from,from+999);if(error)throw error;out=out.concat(data);if(data.length<1000)break;from+=1000}return out}
const flash=(id,t,ok)=>{uiToast(t,ok)};
const setting=(k,d="")=>D.settings[k]??d;
const ARXF=[["aramex_entity","ax_entity","كود الفرع (Account Entity) مثل CAI","CAI"],["aramex_country","ax_country","كود الدولة","EG"],["aramex_shipper_name","ax_sname","اسم المرسل (المتجر)",""],["aramex_shipper_phone","ax_sphone","موبايل المرسل",""],["aramex_shipper_address","ax_saddr","عنوان الاستلام (من أين تستلم أرامكس الطرد)",""],["aramex_shipper_city","ax_scity","مدينة الاستلام بالإنجليزي","Cairo"],["aramex_weight_kg","ax_wt","وزن الطرد الافتراضي (كجم)","1"],["aramex_product_group","ax_pg","Product Group","DOM"],["aramex_product_type","ax_pt","Product Type","OND"],["aramex_payment_type","ax_pay","نوع الدفع (P = المرسل بيدفع من حسابه)","P"]];
const arxBox=()=>`<h4>إعدادات الربط مع أرامكس</h4><p class="hint">الخانات دي مش سرّية. رقم الحساب وPIN واسم المستخدم وكلمة المرور فوق بتتحفظ مشفّرة. إنشاء الشحنة الحقيقية متوقف لحد ما توافق (إعداد aramex_create_ok).</p>${ARXF.map(f=>`<label>${f[2]}</label><input id="${f[1]}" dir="ltr" value="${esc(setting(f[0],f[3]))}">`).join("")}<div style="margin:8px 0"><button class="sm" data-ct="aramex" type="button">اختبار الاتصال (قراءة فقط)</button> <span id="ctr_aramex"></span></div>`;
const arxSave=async()=>{const rows=ARXF.map(f=>({key:f[0],value:($(f[1])?$(f[1]).value:"").trim(),updated_at:new Date().toISOString()})).filter(r=>$(ARXF.find(f=>f[0]===r.key)[1]));if(!rows.length)return;const {error}=await sb.from("settings").upsert(rows,{onConflict:"key"});if(error)throw error;rows.forEach(r=>{D.settings[r.key]=r.value})};
const arxSum=p=>{const s=p.Shipments[0],c=s.Consignee,d=s.Details;return "المستلم: "+c.Contact.PersonName+"\nالموبايل: "+c.Contact.CellPhone+"\nالمدينة (أرامكس): "+(c.PartyAddress.City||"غير متطابقة")+"\nالعنوان: "+c.PartyAddress.Line1+"\nالتحصيل عند الاستلام (COD): "+p._cod+" جنيه\nعدد القطع: "+d.NumberOfPieces+" | الوزن: "+d.ActualWeight.Value+" كجم\nالمحتوى: "+d.DescriptionOfGoods+"\nمرجعنا: "+s.Reference1+"\nنوع الخدمة: "+d.ProductGroup+"/"+d.ProductType+" | الدفع: "+d.PaymentType+"\nالمرسل: "+s.Shipper.Contact.PersonName+" - "+s.Shipper.PartyAddress.Line1};
const arxBlock=x=>{const isA=/aramex|ارامكس|أرامكس/i.test(x.carrier||"");if(x.tracking_no)return isA?`<div style="margin-top:10px"><span id="oalbl"></span></div>`:"";if(x.carrier&&!isA)return "";return `<div class="fact" style="margin-top:10px"><b>أرامكس</b><br><button class="sm" id="oapv" type="button">معاينة بيانات أرامكس (بدون إرسال)</button> <button class="sm gray" id="oarate" type="button">تكلفة الشحن من أرامكس</button> <button class="sm red" id="oacr" type="button">إنشاء شحنة في أرامكس</button> <span id="oamsg"></span></div>`};
const arxWire=(x,reload)=>{if($("oalbl")){sb.from("aramex_label").select("label_url,waybill").eq("order_id",x.id).maybeSingle().then(({data})=>{if(data&&data.label_url)$("oalbl").innerHTML=`<a class="btn sm" href="${esc(data.label_url)}" target="_blank" rel="noopener">طباعة بوليصة أرامكس ${esc(data.waybill)}</a>`})}
 if($("oapv"))$("oapv").onclick=async()=>{const {data,error}=await sb.rpc("aramex_payload",{p_order:x.id});if(error)return uiToast(error.message);uiToast((data._ok?"":"ناقص: "+(data._missing||[]).join("، ")+"\n\n")+arxSum(data)+"\n\n(ده اللي هيتبعت لأرامكس. لسه ما اتبعتش حاجة)")};
 if($("oarate"))$("oarate").onclick=async()=>{$("oamsg").textContent="بيحسب...";const {data,error}=await sb.rpc("aramex_rate",{p_order:x.id});if(error){$("oamsg").textContent="";return uiToast(error.message)}$("oamsg").innerHTML=data.ok?`<b>${esc(data.amount)} ${esc(data.currency)}</b> <small>(${esc(data.msg)})</small>`:`<b style="color:#b91c1c">${esc(data.msg)}</b>`};
 if($("oacr"))$("oacr").onclick=async()=>{const {data:p,error}=await sb.rpc("aramex_payload",{p_order:x.id});if(error)return uiToast(error.message);if(!p._ok)return uiToast("بيانات ناقصة: "+(p._missing||[]).join("، "));if(!await uiConfirm("هتنشئ شحنة حقيقية في أرامكس:\n\n"+arxSum(p)+"\n\nتأكيد؟"))return;$("oacr").disabled=true;$("oamsg").textContent="بيتم الإرسال...";const {data,error:e2}=await sb.rpc("aramex_create",{p_order:x.id});if(e2){$("oamsg").textContent="خطأ: "+e2.message;$("oacr").disabled=false;return}if(data.ok){toast("اتعملت الشحنة. رقم البوليصة "+data.tracking);const {data:fresh}=await sb.from("orders").select("*,order_items(*)").eq("id",x.id).single();if(fresh){const i=D.orders.findIndex(z=>z.id===x.id);if(i>=0)D.orders[i]=fresh}V.orders()}else{$("oamsg").textContent=data.msg;$("oacr").disabled=false}}};

function csv(name,rows){const t="\ufeff"+rows.map(r=>r.map(c=>{c=String(c??"");return /[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c}).join(",")).join("\r\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/csv;charset=utf-8"}));a.download=name;a.click()}

/* ---------- auth + shell ---------- */
let inviteMode=false;
async function login(){if(inviteMode){const em=$("em").value.trim(),pw=$("pw").value,code=$("ic").value.trim();if(!em||pw.length<6||!code){$("err").textContent="اكتب الإيميل وباسورد (6 حروف على الأقل) وكود الدعوة";return}let r=await sb.auth.signUp({email:em,password:pw});if(r.error&&!/registered/i.test(r.error.message)){$("err").textContent="خطأ: "+r.error.message;return}if(!r.data||!r.data.session){r=await sb.auth.signInWithPassword({email:em,password:pw});if(r.error){$("err").textContent="خطأ في الدخول: "+r.error.message;return}}const {error:ce}=await sb.rpc("claim_staff",{p_code:code});if(ce){$("err").textContent="كود الدعوة غير صحيح أو منتهي";await sb.auth.signOut();return}return start()}const {error}=await sb.auth.signInWithPassword({email:$("em").value.trim(),password:$("pw").value});if(error){$("err").textContent="خطأ في الدخول: "+error.message;return}start()}
$("loginBtn").onclick=login;$("invT").onclick=()=>{inviteMode=!inviteMode;$("ic").style.display=inviteMode?"":"none";$("loginBtn").textContent=inviteMode?"تفعيل حساب الموظف":"دخول";$("invT").textContent=inviteMode?"رجوع للدخول العادي":"حساب موظف بكود دعوة"};$("pw").onkeydown=e=>{if(e.key==="Enter")login()};
$("lo").onclick=async()=>{await sb.auth.signOut();location.reload()};
$("menu").onclick=()=>document.body.classList.toggle("open");$("shade").onclick=()=>document.body.classList.remove("open");


V.carriers=async function(){const v=$("view");v.innerHTML='<div class="box skel"></div><div class="box skel"></div>';
 const [cs,pr,mp,ss,hs]=await Promise.all([sb.from("carriers").select("*").order("sort"),sb.from("carrier_prices").select("*"),sb.from("carrier_status_map").select("*"),sb.rpc("carrier_secret_status"),sb.rpc("carrier_secret_hint")]);
 if(cs.error)return v.innerHTML='<div class="box msg">'+esc(cs.error.message)+'</div>';
 const st=ss.data||{},hn=(hs&&hs.data)||{},govs=D.zones.map(z=>z.governorate);
 const CF={bosta:{f:[["api_key","مفتاح API"]],no:"اسم المستخدم، كلمة المرور، رقم الحساب، PIN",n:"بوسطة بتشتغل بمفتاح API واحد بس (من إعدادات حساب بوسطة > API Integration). المصدر: docs.bosta.co"},mylerz:{f:[["username","اسم المستخدم"],["password","كلمة المرور"]],no:"مفتاح API، رقم الحساب، PIN",n:"ميلرز بتسجّل الدخول باسم مستخدم وكلمة مرور (واجهة api/Account/login في التوثيق الرسمي). باقي تفاصيل التفعيل لازم تتأكد منها مع ميلرز."},aramex:{f:[["username","اسم المستخدم"],["password","كلمة المرور"],["account_no","رقم الحساب"],["pin","PIN الحساب"]],no:"مفتاح API",n:"أرامكس بتطلب 5 بيانات داخل كل طلب: اسم المستخدم وكلمة المرور (حساب aramex.com) + رقم الحساب + PIN الحساب + كود الفرع (Entity). رقم الحساب وPIN وكود الفرع بتديهم أرامكس بعد تفعيل حساب الشحن (الـ PIN مش ظاهر في لوحة أرامكس). المصدر: دليل Shipping Services API الرسمي وVondera."}};
 const cfOf=c=>CF[c.id]||{f:[],no:"",n:"مش عارف طريقة الربط الرسمية لشركة "+c.name+". مفيش خانات بيانات هنا لحد ما نتأكد من توثيقها."};
 const fld=(c,f,l)=>(f==="api_key"&&st["carrier_"+c.id+"_"+f]?`<div class="fact" style="background:#16a34a1a"><b>مفتاح محفوظ: ••••••••${esc(hn["carrier_"+c.id+"_api_key"]||"")}</b> <small>(آخر 4 حروف بس. المفتاح كامل متخزن مشفّر ومش بيتعرض)</small></div>`:"")+`<div class="fld"><label>${l} ${st["carrier_"+c.id+"_"+f]?'<span class="pill" style="background:#1a8f3c">محفوظ</span>':'<span class="pill" style="background:#94A3B8">غير مضاف</span>'}</label><input type="password" autocomplete="off" id="cs_${c.id}_${f}" placeholder="${st["carrier_"+c.id+"_"+f]?"اتركه فاضي لو مش عايز تغيّره":"الصق القيمة هنا"}"></div>`;
 v.innerHTML=`<div class="box"><div class="bh"><h3>شركات الشحن</h3><span class="bh-s">${cs.data.length} شركة - ${cs.data.filter(c=>c.enabled).length} مفعّلة</span></div><p class="hint">الوضع الحالي «شحن ذاتي (بدون عقد)» شغال زي ما هو. أي شركة هنا بتتفعّل لما تضيف بياناتها وعقدك معاها. كل معلومة مكتوب «مؤكد» مصدرها رسمي مذكور، و«افتراض» لازم تراجعها. الخانات الفاضية تكتبها أنت.</p></div>
 ${cs.data.map(c=>{const ps=(pr.data||[]).filter(p=>p.carrier_id===c.id),ms=(mp.data||[]).filter(m=>m.carrier_id===c.id);return `<details class="box carr" data-c="${esc(c.id)}"><summary><span class="carr-n">${esc(c.name)}</span><span class="pill" style="background:${c.enabled?"#1a8f3c":"#94A3B8"}">${c.enabled?"مفعّلة":"غير مفعّلة"}</span></summary>
 <div class="set-grid"><div class="fld wide"><label class="lg-on"><input type="checkbox" id="ce_${c.id}" ${c.enabled?"checked":""} style="width:auto"> تفعيل ${esc(c.name)}</label></div></div>
 ${c.docs_url?`<p class="hint">التوثيق الرسمي: <a href="${esc(c.docs_url)}" target="_blank" rel="noopener" dir="ltr">${esc(c.docs_url)}</a></p>`:""}
 <div class="sec-t">معلومات موثّقة</div>${(c.facts||[]).map(f=>`<div class="fact"><span class="chip" style="background:${f.s==="confirmed"?"#16a34a1a":"#d977061a"};color:${f.s==="confirmed"?"#15803d":"#b45309"}">${f.s==="confirmed"?"مؤكد":"افتراض"}</span> ${esc(f.t)}<br><small>المصدر: ${esc(f.src||"")}</small></div>`).join("")||"<p class='hint'>لا توجد معلومات مسجلة</p>"}
 ${c.kind==="api"?`<div class="sec-t">بيانات الربط (بتتحفظ مشفّرة)</div><p class="hint">${esc(cfOf(c).n)}</p><div class="set-grid">${cfOf(c).f.map(x=>fld(c,x[0],x[1])).join("")}</div>${cfOf(c).no?`<p class="hint">غير مطلوب ل${esc(c.name)}: ${esc(cfOf(c).no)}</p>`:""}${c.id==="bosta"?`<div class="set-foot"><button class="sm" data-ct="bosta" type="button">اختبار الاتصال (قراءة فقط)</button> <span id="ctr_bosta"></span></div>`:""}${c.id==="aramex"?arxBox():""}
 <div class="sec-t">استقبال تحديثات الحالة (Webhook)</div><p class="hint">اعطي الشركة الرابط ده ومعاه الرمز السري: <span dir="ltr">${location.origin}/api/ship-webhook?c=${esc(c.id)}</span> ${st["carrier_"+c.id+"_webhook_token"]?'<span class="pill" style="background:#1a8f3c">الرمز محفوظ</span>':""}</p><div class="set-foot"><button class="sm gray" data-wt="${esc(c.id)}" type="button">${st["carrier_"+c.id+"_webhook_token"]?"توليد رمز جديد":"توليد رمز سري"}</button> <span id="wt_${c.id}" dir="ltr"></span></div>`:""}
 <div class="sec-t">الشروط والتغطية</div><div class="set-grid"><div class="fld wide"><label>شروط العقد (اكتبها أنت)</label><textarea id="ct_${c.id}" rows="3">${esc(c.terms||"")}</textarea></div><div class="fld"><label>مناطق التغطية</label><textarea id="cc_${c.id}" rows="2">${esc(c.coverage||"")}</textarea></div><div class="fld"><label>المناطق المحظورة / غير المغطاة</label><textarea id="cr_${c.id}" rows="2">${esc(c.restricted||"")}</textarea></div><div class="fld wide"><label>ملاحظات</label><textarea id="cn_${c.id}" rows="2">${esc(c.notes||"")}</textarea></div></div>
 <div class="sec-t">أسعار الشحن لكل محافظة (فاضية لحد ما تكتبها)</div><div class="scroll"><table class="wtbl wg"><tr><th>المحافظة</th><th>السعر</th><th>رسوم COD</th><th>المدة</th></tr>${govs.map(g=>{const p=ps.find(x=>x.governorate===g)||{};return `<tr data-g="${esc(g)}"><td>${esc(g)}</td><td><input class="cp-p" type="number" inputmode="decimal" value="${esc(p.price??"")}"></td><td><input class="cp-c" type="number" inputmode="decimal" value="${esc(p.cod_fee??"")}"></td><td><input class="cp-d" value="${esc(p.days||"")}"></td></tr>`}).join("")}</table></div>
 <div class="sec-t">ربط حالات الشركة بحالات الطلب</div><p class="hint">اكتب حالة الشركة زي ما بتوصل منها واختار حالة الطلب المقابلة. لو فاضي، الحالة بتتسجل بس من غير تغيير حالة الطلب. وتقدر تغيّر حالة أي طلب يدوي في أي وقت.</p><div class="mrows">${ms.map(m=>mrow(m)).join("")}</div><button class="sm gray" data-ma="${esc(c.id)}" type="button">+ حالة</button>
 <div class="set-foot"><button data-cs="${esc(c.id)}" type="button">حفظ ${esc(c.name)}</button> ${c.kind==="manual"&&c.id!=="self"?`<button class="sm red" data-cd="${esc(c.id)}" type="button">حذف</button>`:""} <span id="cm_${c.id}"></span></div></details>`}).join("")}
 <div class="box"><div class="bh"><h3>إضافة شركة شحن أخرى</h3><span class="bh-s">بتتضاف كشركة بشحن يدوي</span></div><div class="set-grid"><div class="fld"><label>اسم الشركة</label><input id="cnew" placeholder="اسم الشركة"></div></div><div class="set-foot"><button id="cnewb" type="button">إضافة</button></div></div>`;
 function mrow(m){return `<div class="mrow row"><input class="m-s" value="${esc(m.carrier_status||"")}" placeholder="حالة الشركة"><select class="m-o"><option value="">بدون تغيير</option>${D.statuses.map(s=>`<option value="${esc(s.id)}" ${m.order_status_id===s.id?"selected":""}>${esc(s.name)}</option>`).join("")}</select><button class="sm red m-x" type="button">x</button></div>`}
 const wire=r=>r.querySelectorAll(".m-x").forEach(b=>b.onclick=()=>b.closest(".mrow").remove());wire(v);
 v.querySelectorAll("[data-ma]").forEach(b=>b.onclick=()=>{b.previousElementSibling.insertAdjacentHTML("beforeend",mrow({}));wire(b.previousElementSibling)});
 v.querySelectorAll("[data-ct]").forEach(b=>b.onclick=async()=>{const o=$("ctr_"+b.dataset.ct);o.textContent="بيتم الاختبار...";b.disabled=true;try{const {data,error}=await sb.rpc("carrier_test",{p_carrier:b.dataset.ct});if(error)throw error;o.innerHTML=(data.ok?'<b style="color:#15803d">نجح: ':'<b style="color:#b91c1c">فشل: ')+esc(data.msg)+'</b>'+(data.ok&&data.pickups?' <small>(مواقع الاستلام: '+esc(data.pickups)+')</small>':"")}catch(e){o.innerHTML='<b style="color:#b91c1c">فشل: '+esc(e.message||e)+'</b>'}b.disabled=false});
 v.querySelectorAll("[data-wt]").forEach(b=>b.onclick=async()=>{const t=[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,"0")).join("");const {error}=await sb.rpc("carrier_secret_set",{p_carrier:b.dataset.wt,p_field:"webhook_token",p_value:t});if(error)return uiToast(error.message);$("wt_"+b.dataset.wt).textContent=t;toast("اتولّد الرمز، انسخه دلوقتي (مش هيظهر تاني)")});
 v.querySelectorAll("[data-cs]").forEach(b=>b.onclick=async()=>{const id=b.dataset.cs,box=b.closest(".carr");flash("cm_"+id,"جاري الحفظ...",true);try{
  let r=await sb.from("carriers").update({enabled:$("ce_"+id).checked,terms:$("ct_"+id).value||null,coverage:$("cc_"+id).value||null,restricted:$("cr_"+id).value||null,notes:$("cn_"+id).value||null,updated_at:new Date().toISOString()}).eq("id",id);if(r.error)throw r.error;
  for(const f of ["api_key","username","password","account_no","pin"]){const e=$("cs_"+id+"_"+f);if(e&&e.value.trim()){r=await sb.rpc("carrier_secret_set",{p_carrier:id,p_field:f,p_value:e.value.trim()});if(r.error)throw r.error}}
  if(id==="aramex")await arxSave();
  const rows=[...box.querySelectorAll("tr[data-g]")].map(t=>({carrier_id:id,governorate:t.dataset.g,price:t.querySelector(".cp-p").value!==""?num(t.querySelector(".cp-p").value):null,cod_fee:t.querySelector(".cp-c").value!==""?num(t.querySelector(".cp-c").value):null,days:t.querySelector(".cp-d").value.trim()||null}));
  r=await sb.from("carrier_prices").upsert(rows);if(r.error)throw r.error;
  r=await sb.from("carrier_status_map").delete().eq("carrier_id",id);if(r.error)throw r.error;
  const ms=[...box.querySelectorAll(".mrow")].map(m=>({carrier_id:id,carrier_status:m.querySelector(".m-s").value.trim(),order_status_id:m.querySelector(".m-o").value||null})).filter(m=>m.carrier_status);
  if(ms.length){r=await sb.from("carrier_status_map").upsert(ms);if(r.error)throw r.error}
  toast("تم حفظ "+id);V.carriers()}catch(e){flash("cm_"+id,"خطأ: "+(e.message||e))}});
 v.querySelectorAll("[data-cd]").forEach(b=>b.onclick=async()=>{if(!await uiConfirm("حذف الشركة؟"))return;const {error}=await sb.from("carriers").delete().eq("id",b.dataset.cd);if(error)return uiToast(error.message);V.carriers()});
 if($("cnewb"))$("cnewb").onclick=async()=>{const n=$("cnew").value.trim();if(!n)return;const id=(n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"c")+"-"+Math.random().toString(36).slice(2,5);const {error}=await sb.from("carriers").insert({id,name:n,kind:"manual",sort:100});if(error)return uiToast(error.message);V.carriers()};
 const _carr=[...v.querySelectorAll("details.carr")];
 _carr.forEach(d=>{const sm=d.querySelector("summary");if(sm)sm.addEventListener("click",ev=>{ev.preventDefault();go("carriers",d.dataset.c)})});
 if(subKey){
  const _id=String(subKey);
  const keep=_carr.find(d=>String(d.dataset.c)===_id);
  if(keep){
   _carr.forEach(d=>{if(d!==keep)d.remove()});
   keep.open=true;
   [...v.children].forEach(ch=>{if(ch!==keep)ch.remove()});
   const _nm=((keep.querySelector(".carr-n")||{}).textContent||_id).trim();
   v.insertAdjacentHTML("afterbegin",`<div class="set-head"><div class="set-title"><h2>${esc(_nm)}</h2><p class="hint">ملف شركة شحن — العقد والأسعار والحالات</p></div><button id="cback" class="gray set-back">رجوع</button></div>`);
   $("cback").onclick=()=>go("carriers");
  }
 }
};
V.payments=async function(){const v=$("view");v.innerHTML='<div class="box skel"></div><div class="box skel"></div>';
 const [c,st,pl]=await Promise.all([sb.rpc("pay_cfg_get"),sb.rpc("pay_secret_status"),sb.rpc("pay_list",{})]);
 if(c.error)return v.innerHTML='<div class="box msg">'+esc(c.error.message)+'</div>';
 const cf=c.data||{},ss=st.data||{},rows=pl.data||[],origin=location.origin;
 const sec=(id,label)=>`<div class="fld secf"><label>${label} ${ss[id]?'<span class="pill" style="background:#16a34a">محفوظ</span>':'<span class="pill" style="background:#94A3B8">غير مضاف</span>'}</label><input type="password" autocomplete="off" id="ps_${id}" placeholder="${ss[id]?"اتركه فاضي لو مش عايز تغيّره":"الصق القيمة هنا"}"></div>`;
 const tg=(id,label,on)=>`<label class="tgl"><input type="checkbox" id="${id}" ${on?"checked":""}> ${label}</label>`;
 const stc={paid:["مدفوع","#16a34a"],pending:["بانتظار","#d97706"],failed:["فشل","#dc2626"]};
 const pOn=!!cf.paymob_enabled,oOn=!!cf.opay_enabled;
 const ops=rows.map(r=>{const sc=stc[r.status]||stc.pending,left=Number(r.amount)-Number(r.refunded||0);
  return `<div class="opc"><div class="oc-h"><b class="oc-p">${esc(r.provider==="paymob"?"Paymob":"OPay")}</b><span class="oc-m">${esc(r.method||"")}</span>${r.sandbox?'<span class="chip">تجريبي</span>':''}<span class="oc-d" dir="ltr">${esc(dtm(r.created_at))}</span></div>
  <div class="oc-b"><span class="oc-amt">${fmt(r.amount)} <small>جنيه</small></span><span class="pill" style="background:${sc[1]}">${sc[0]}</span>${Number(r.refunded)>0?`<span class="oc-rf">مردود: ${fmt(r.refunded)}</span>`:''}</div>
  <div class="oc-f"><span class="oc-ref" dir="ltr">${esc(r.provider_txn||r.provider_ref||"—")}</span>${r.status==="paid"&&left>0?`<button class="sm red" data-rf="${esc(r.id)}" data-left="${left}" type="button">رد مبلغ</button>`:''}</div></div>`}).join("");
 v.innerHTML=`<div class="box">
  <div class="phead"><div><h3>الدفع الأونلاين</h3><p class="ph-sub">مفاتيح الشركتين بتتحفظ مشفّرة ومحدش بيشوفها تاني. أي دفع أونلاين بيتأكد بس من إشعار موقّع من الشركة.</p></div>
   <div class="pchips"><span class="pill" style="background:${pOn?"#16a34a":"#94A3B8"}">Paymob ${pOn?"مفعّل":"متوقف"}</span><span class="pill" style="background:${oOn?"#16a34a":"#94A3B8"}">OPay ${oOn?"مفعّل":"متوقف"}</span></div></div>
  <div class="prov"><div class="prov-h"><b>Paymob</b><span class="prov-d">بطاقة / محفظة موبايل / valU / Apple Pay</span><span class="pill" style="background:${pOn?"#16a34a":"#94A3B8"}">${pOn?"مفعّل":"متوقف"}</span></div>
   <div class="prov-b">
    <div class="swrow">${tg("pm_on","تفعيل Paymob",cf.paymob_enabled)}${tg("pm_sb","وضع تجريبي (Sandbox)",cf.paymob_sandbox)}</div>
    <div class="set-grid">
     <div class="fld"><label>Integration ID للبطاقة</label><input id="pm_card" dir="ltr" value="${esc(cf.paymob_card_id||"")}"></div>
     <div class="fld"><label>Integration ID للمحفظة</label><input id="pm_wallet" dir="ltr" value="${esc(cf.paymob_wallet_id||"")}"></div>
     <div class="fld"><label>Integration ID لـ valU</label><input id="pm_valu" dir="ltr" value="${esc(cf.paymob_valu_id||"")}"></div>
     <div class="fld"><label>Integration ID لـ Apple Pay</label><input id="pm_ap" dir="ltr" value="${esc(cf.paymob_applepay_id||"")}"></div>
    </div>
    <div class="set-grid secg">${sec("paymob_secret_key","Secret Key")}${sec("paymob_public_key","Public Key")}${sec("paymob_hmac","HMAC Secret")}${sec("paymob_api_key","API Key (اختياري)")}</div>
    <p class="hint">رابط الإشعار (Webhook) بيتبعت تلقائي مع كل عملية: <span dir="ltr">${origin}/api/pay/paymob-webhook</span>. الوضع التجريبي في Paymob بيتحدد بنوع المفاتيح والـ Integration IDs (Test أو Live)، والتبديل بيتم هنا بتغيير القيم.</p>
   </div></div>
  <div class="prov"><div class="prov-h"><b>OPay</b><span class="prov-d">محفظة إلكترونية</span><span class="pill" style="background:${oOn?"#16a34a":"#94A3B8"}">${oOn?"مفعّل":"متوقف"}</span></div>
   <div class="prov-b">
    <div class="swrow">${tg("op_on","تفعيل OPay",cf.opay_enabled)}${tg("op_sb","وضع تجريبي (Sandbox)",cf.opay_sandbox)}</div>
    <div class="set-grid"><div class="fld"><label>Merchant ID</label><input id="op_mid" dir="ltr" value="${esc(cf.opay_merchant_id||"")}"></div></div>
    <div class="set-grid secg">${sec("opay_public_key","Public Key")}${sec("opay_secret_key","Secret Key")}</div>
    <p class="hint">رابط الاستدعاء (Callback) بيتبعت تلقائي: <span dir="ltr">${origin}/api/pay/opay-callback</span></p>
   </div></div>
  <p class="hint">طرق الدفع الأونلاين مش بتظهر للعملاء إلا لما تكون مفعّلة ومفاتيحها محفوظة. مفيش حاجة بتتعلّم مدفوعة بدون إشعار موقّع.</p>
  <div class="savebar"><button id="paysave">حفظ إعدادات الدفع</button><span id="paym" class="msg"></span></div>
 </div>
 <div class="box"><div class="phead"><div><h3>عمليات الدفع الأونلاين</h3><p class="ph-sub">${rows.length?rows.length+" عملية مسجّلة، الأحدث فوق.":"لسه مفيش عمليات."}</p></div></div>
  ${rows.length?`<div class="oplist">${ops}</div>`:'<p class="hint">لا توجد عمليات بعد</p>'}</div>`;
 const setS=async(id)=>{const val=$("ps_"+id).value.trim();if(!val)return;const {error}=await sb.rpc("pay_secret_set",{p_name:id,p_value:val});if(error)throw error};
 $("paysave").onclick=async()=>{flash("paym","جاري الحفظ...",true);try{
  const {error}=await sb.rpc("pay_cfg_save",{p:{paymob_enabled:$("pm_on").checked,paymob_sandbox:$("pm_sb").checked,paymob_card_id:$("pm_card").value,paymob_wallet_id:$("pm_wallet").value,paymob_valu_id:$("pm_valu").value,paymob_applepay_id:$("pm_ap").value,opay_enabled:$("op_on").checked,opay_sandbox:$("op_sb").checked,opay_merchant_id:$("op_mid").value}});if(error)throw error;
  for(const id of ["paymob_secret_key","paymob_public_key","paymob_hmac","paymob_api_key","opay_public_key","opay_secret_key"])await setS(id);
  toast("تم حفظ إعدادات الدفع");V.payments()}catch(e){flash("paym","خطأ: "+(e.message||e))}};
 v.querySelectorAll("[data-rf]").forEach(b=>b.onclick=async()=>{const left=Number(b.dataset.left),a=Number(await uiPrompt("المبلغ المراد رده (جنيه). الحد الأقصى "+fmt(left)+":",{title:"رد مبلغ",value:left}));if(!(a>0))return;if(a>left)return uiToast("الحد الأقصى "+fmt(left)+" جنيه");if(!await uiConfirm("تأكيد رد "+fmt(a)+" جنيه للعميل؟ العملية مش بترجع."))return;b.disabled=true;
  try{const {data}=await sb.auth.getSession();const r=await fetch("/api/pay/refund",{method:"POST",headers:{Authorization:"Bearer "+data.session.access_token,"Content-Type":"application/json"},body:JSON.stringify({payment_id:b.dataset.rf,amount:a})});const j=await r.json();if(!r.ok)throw new Error(j.error||r.status);toast("تم رد المبلغ");V.payments()}catch(e){uiToast(e.message);b.disabled=false}});
};
V.wallet=async function(){const v=$("view");v.innerHTML='<div class="box skel"></div><div class="box skel"></div>';
 const [a,b,c]=await Promise.all([sb.rpc("admin_vouchers"),sb.rpc("admin_wallet_all"),sb.rpc("admin_accounts",{p_q:null})]);
 if(a.error){v.innerHTML='<div class="box msg">'+esc(a.error.message)+'</div>';return}
 const vs=a.data||[],led=b.data||[],accs=c.data||[],K={topup:"شحن",refund:"استرجاع",adjust:"تعديل",spend:"دفع طلب"};
 const dt=x=>x?new Date(x).toLocaleDateString("ar-EG"):"بدون انتهاء";
 v.innerHTML=`<div class="box"><div class="bh"><h3>المحفظة والقسائم</h3><span class="bh-s">${vs.length} قسيمة - ${led.length} حركة في السجل</span></div><p class="hint">القسيمة بتتخصم من إجمالي الطلب وقت الشراء، والرصيد بيتخصم منه تلقائياً في الطلب. كل حركة هنا مسجلة بالحساب والتاريخ.</p></div>
 <div class="box"><div class="bh"><h3>إنشاء قسيمة شراء</h3><span class="bh-s">سيب الكود فاضي وهو بيتولد تلقائي</span></div><p class="hint">لو اخترت عميل، القيمة بتنزل في رصيد حسابه مباشرة بدون كود.</p>
  <div class="set-grid">
   <div class="fld"><label>القيمة (جنيه)</label><input id="vv" type="number" min="1" inputmode="decimal"></div>
   <div class="fld"><label>الكود (اختياري)</label><input id="vc" dir="ltr" maxlength="30"></div>
   <div class="fld"><label>تاريخ الانتهاء (اختياري)</label><input id="ve" type="date"></div>
   <div class="fld"><label>ملاحظة</label><input id="vn" maxlength="100"></div>
   <div class="fld wide"><label>تخصيص لعميل (اختياري)</label><select id="vu"><option value="">بدون - كود عام</option>${accs.map(x=>`<option value="${x.user_id}">${esc(x.name||x.email)} - ${esc(x.phone||x.email)}</option>`).join("")}</select></div>
   <div class="fld wide"><label class="lg-on"><input id="vs" type="checkbox" style="width:auto"> استخدام مرة واحدة (لو أقل من الطلب الباقي يتلغي)</label></div>
  </div>
  <div class="set-foot"><button id="vgo" type="button">إنشاء القسيمة</button> <span id="vres"></span></div></div>
 <div class="box"><div class="bh"><h3>شحن / خصم رصيد حساب عميل</h3><span class="bh-s">التعديل بيتسجل في سجل الحركات</span></div>
  <div class="set-grid">
   <div class="fld wide"><label>العميل</label><select id="au"><option value="">اختار العميل</option>${accs.map(x=>`<option value="${x.user_id}">${esc(x.name||x.email)} - رصيد ${fmt(x.balance)}</option>`).join("")}</select></div>
   <div class="fld"><label>المبلغ (جنيه)</label><input id="aa" type="number" inputmode="decimal" placeholder="المبلغ"></div>
   <div class="fld"><label>ملاحظة</label><input id="an" placeholder="ملاحظة"></div>
  </div>
  <div class="set-foot"><button id="aadd" type="button">شحن الرصيد</button> <button id="asub" type="button" class="gray">خصم من الرصيد</button></div></div>
 <div class="box"><div class="bh"><h3>القسائم (${vs.length})</h3><span class="bh-s">${vs.filter(x=>x.active).length} مفعّلة</span></div>${vs.length?`<div class="scroll"><table class="wtbl wv"><tr><th>الكود</th><th>القيمة</th><th>المتبقي</th><th>النوع</th><th>ينتهي</th><th>الاستخدام</th><th></th></tr>${vs.map(x=>`<tr><td dir="ltr"><b>${esc(x.code)}</b>${x.note?`<br><small>${esc(x.note)}</small>`:""}</td><td>${fmt(x.value)}</td><td><b>${fmt(x.remaining)}</b></td><td>${x.single_use?"مرة واحدة":"قابلة للتجزئة"}${x.active?"":' <span class="red">(ملغاة/مستهلكة)</span>'}</td><td>${dt(x.expires_at)}</td><td>${(x.uses||[]).length?x.uses.map(u=>"طلب #"+(u.order_no||"-")+" ("+fmt(u.amount)+")").join("، "):"-"}</td><td><button class="sm gray" data-vt="${x.id}" data-on="${x.active?0:1}" type="button">${x.active?"إلغاء":"تفعيل"}</button></td></tr>`).join("")}</table></div>`:`<p class="hint">لا توجد قسائم</p>`}</div>
 <div class="box"><div class="bh"><h3>سجل كل الحركات (آخر 200)</h3><span class="bh-s">${led.length} حركة</span></div>${led.length?`<div class="scroll"><table class="wtbl wl"><tr><th>النوع</th><th>الطلب</th><th>المبلغ</th><th>الحساب</th><th>التاريخ</th><th>ملاحظة</th></tr>${led.map(x=>`<tr><td>${esc(K[x.kind]||x.kind)}</td><td>${x.order_no?"#"+x.order_no:"-"}</td><td><b style="color:${x.amount>0?"#1a8f3c":"#c0392b"}">${x.amount>0?"+":""}${fmt(x.amount)}</b></td><td>${esc(x.email||"")}</td><td>${dmy(x.at)}</td><td>${esc(x.note||"")}</td></tr>`).join("")}</table></div>`:`<p class="hint">لا توجد حركات</p>`}</div>`;
 $("vgo").onclick=async()=>{const val=Number($("vv").value);if(!(val>0))return uiToast("اكتب القيمة");const e=$("ve").value;const {data,error}=await sb.rpc("admin_voucher_create",{p_code:$("vc").value.trim(),p_value:val,p_expires:e?new Date(e+"T23:59:59").toISOString():null,p_single:$("vs").checked,p_note:$("vn").value.trim(),p_user:$("vu").value||null});if(error)return uiToast(error.message);const msg=data.credited?`تم شحن رصيد حساب العميل. الرصيد الجديد ${fmt(data.balance)} جنيه`:`كود القسيمة: <b dir="ltr" style="font-size:20px">${esc(data.code)}</b>`;await V.wallet();$("vres").innerHTML=`<div class="box" style="background:#e8f8ee">${msg}</div>`};
 const adj=async k=>{const u=$("au").value,amt=Number($("aa").value);if(!u||!(amt>0))return uiToast("اختار العميل واكتب المبلغ");const {error}=await sb.rpc("admin_wallet_adjust",{p_user:u,p_amount:k==="sub"?-amt:amt,p_kind:k==="sub"?"adjust":"topup",p_note:$("an").value.trim()});if(error)return uiToast(error.message);V.wallet()};
 $("aadd").onclick=()=>adj("add");$("asub").onclick=()=>adj("sub");
 v.querySelectorAll("[data-vt]").forEach(b=>b.onclick=async()=>{const {error}=await sb.rpc("admin_voucher_toggle",{p_id:b.dataset.vt,p_active:b.dataset.on==="1"});if(error)return uiToast(error.message);V.wallet()});
 const _wall=[...$("view").querySelectorAll(".box")].slice(1);
 const _wnames=_wall.map(b=>((b.querySelector("h3")||{}).textContent||"").trim());
 if(subKey!==""&&_wall[Number(subKey)]){
  const _keep=_wall[Number(subKey)];
  _wall.forEach((b,i)=>{if(i!==Number(subKey))b.remove()});
  [...$("view").querySelectorAll(".box")].forEach(b=>{if(b!==_keep&&!b.contains(_keep))b.remove()});
  $("view").insertAdjacentHTML("afterbegin",`<div class="set-head"><div class="set-title"><h2>${esc(_wnames[Number(subKey)]||"المحفظة")}</h2><p class="hint">قسم واحد من المحفظة</p></div><button id="wb" class="gray set-back">رجوع</button></div>`);
  $("wb").onclick=()=>go("wallet");
 }else{
  _wall.forEach((b,i)=>{[...b.children].forEach(c=>{if(c.tagName!=="H3"&&!c.classList.contains("bh"))c.style.display="none"});b.classList.add("an-row");b.onclick=()=>go("wallet",String(i))});
 }
};

let staffOpen=null;
V.staff=async function(){
 const v=$("view");v.innerHTML='<div class="box skel"></div>';
 const {data,error}=await sb.rpc("staff_list");if(error){v.innerHTML='<div class="box msg">'+esc(error.message)+'</div>';return}
 const list=data||[];
 const lab={none:"ممنوع",read:"قراءة",full:"كامل"};
 const sel=(a,c)=>`<div class="fld"><label>${a[1]}</label><select data-a="${a[0]}">${["none","read","full"].map(x=>`<option value="${x}" ${x===(c||"none")?"selected":""}>${lab[x]}</option>`).join("")}</select></div>`;
 const perms=el=>{const o={};el.querySelectorAll("select[data-a]").forEach(x=>o[x.dataset.a]=x.value);return o};
 const showCode=(el,c)=>{el.innerHTML=c?`<div class="icode">كود الدعوة (بيظهر مرة واحدة بس — انسخه وابعته للموظف دلوقتي): <b dir="ltr">${esc(c)}</b></div>`:""};
 if(staffOpen){
  const s=list.find(x=>x.id===staffOpen);
  if(!s){staffOpen=null;return V.staff()}
  v.innerHTML=`<div class="box">
   <div class="phead"><div><h3 class="sth">${esc(s.name||s.email)}</h3><p class="ph-sub stmail" dir="ltr">${esc(s.email)}</p></div><button id="sback" class="sm gray" type="button">رجوع</button></div>
   <div class="ststate"><span class="pill" style="background:${s.joined?"#1a8f3c":"#94A3B8"}">${s.joined?"حساب مفعّل":"لسه ما فعّلش"}</span></div></div>
  <div class="box"><div class="bh"><h4>الصلاحيات</h4><span class="bh-s">${AREAS.length} قسم</span></div><div class="pg" id="sdp">${AREAS.map(a=>sel(a,(s.perms||{})[a[0]])).join("")}</div>
   <div class="savebar"><button id="sdsave" type="button">حفظ الصلاحيات</button><span id="sdm" class="msg"></span></div></div>
  <div class="box"><div class="bh"><h4>كود الدعوة</h4></div><p class="hint">الكود بيتعرض مرة واحدة بس لحظة إنشائه، ومحفوظ في الداتا مشفّر — يعني مش ممكن يترجع يتعرض تاني. لو الموظف مشي الكود أو عدّت 7 أيام، اعمل كود جديد وابعته له.</p>
   <div class="set-foot"><button id="sdinv" type="button">كود دعوة جديد</button></div><div id="sdcode"></div></div>
  <div class="box"><button id="sddel" class="red" type="button">حذف الموظف</button></div>`;
  $("sback").onclick=()=>{staffOpen=null;V.staff()};
  $("sdsave").onclick=async()=>{flash("sdm","جاري الحفظ...",true);const {error:e}=await sb.rpc("staff_save",{p_email:s.email,p_name:s.name||"",p_perms:perms($("sdp")),p_new_invite:false});if(e)return flash("sdm","خطأ: "+e.message);flash("sdm","تم الحفظ",true);uiToast("تم حفظ الصلاحيات")};
  $("sdinv").onclick=async()=>{const {data:c,error:e}=await sb.rpc("staff_save",{p_email:s.email,p_name:s.name||"",p_perms:perms($("sdp")),p_new_invite:true});if(e)return uiToast(e.message);showCode($("sdcode"),c&&c.invite_code)};
  $("sddel").onclick=async()=>{if(!await uiConfirm("حذف الموظف "+s.email+"؟"))return;const {error:e}=await sb.rpc("staff_remove",{p_id:s.id});if(e)return uiToast(e.message);staffOpen=null;uiToast("تم حذف الموظف");V.staff()};
  return;
 }
 v.innerHTML=`<div class="box"><div class="phead"><div><h3>الموظفين والصلاحيات</h3><p class="ph-sub">${list.length} موظف — اضغط على أي موظف تفتح ملفه وصلاحياته.</p></div><button id="snew" type="button">+ إضافة موظف</button></div></div>
 <div class="box" id="saddbox" style="display:none"><div class="bh"><h4>موظف جديد</h4><span class="bh-s">كود الدعوة صالح 7 أيام</span></div>
  <div class="set-grid"><div class="fld"><label>إيميل الموظف</label><input id="sem" type="email" dir="ltr" autocomplete="off" placeholder="name@example.com"></div><div class="fld"><label>الاسم</label><input id="snm" placeholder="اسم الموظف"></div></div>
  <div class="sec-t">الصلاحيات</div><div class="pg" id="snp">${AREAS.map(a=>sel(a,"none")).join("")}</div>
  <div class="set-foot"><button id="sadd" type="button">إنشاء الموظف وكود الدعوة</button> <button class="gray" id="scancel" type="button">إلغاء</button></div><div id="sres"></div></div>
 <div class="box stlist">${list.length?list.map(s=>`<button class="strow" data-sid="${s.id}" type="button"><span class="stn">${esc(s.name||s.email)}</span><span class="ste" dir="ltr">${esc(s.email)}</span><span class="stch">‹</span></button>`).join(""):'<p class="hint">لا يوجد موظفين بعد. اضغط «إضافة موظف» فوق وابعت للموظف الكود.</p>'}</div>`;
 $("snew").onclick=()=>{const b=$("saddbox");b.style.display="block";try{$("sem").focus()}catch(_){}};
 $("scancel").onclick=()=>{$("saddbox").style.display="none";$("sres").innerHTML=""};
 $("sadd").onclick=async()=>{const em=$("sem").value.trim();if(!em)return uiToast("اكتب الإيميل");const {data:c,error:e}=await sb.rpc("staff_save",{p_email:em,p_name:$("snm").value.trim(),p_perms:perms($("snp")),p_new_invite:true});if(e)return uiToast(e.message);showCode($("sres"),c&&c.invite_code);const h=$("sres").innerHTML;await V.staff();$("saddbox").style.display="block";$("sres").innerHTML=h};
 v.querySelectorAll("[data-sid]").forEach(b=>b.onclick=()=>{staffOpen=b.dataset.sid;V.staff()});
};
async function start(){
 const {data}=await sb.auth.getSession();if(!data.session)return;
 $("login").style.display="none";$("app").style.display="flex";$("view").innerHTML='<div class="box skel"></div><div class="box skel"></div>';
 try{const {data:mp}=await sb.rpc("my_perms");if(mp)ME={owner:!!mp.owner,perms:mp.perms||{}}}catch(e){}
 try{await loadAll()}catch(e){$("view").innerHTML=`<div class="box msg">تعذر تحميل البيانات: ${esc(e.message)}<br>تأكد أنك دخلت بحساب المدير وأنك شغلت ملفات SQL (المرحلة 1 ثم 2).</div>`;return}
 const _raw=location.hash.slice(1)||"home";const _i=_raw.indexOf("/");
 const _t=_i<0?_raw:_raw.slice(0,_i);let _sk=_i<0?"":_raw.slice(_i+1);
 try{_sk=decodeURIComponent(_sk)}catch(e){}
 go(NAV.some(n=>n[0]===_t)?_t:"home",_sk);
}
async function loadAll(){
 const [products,costs,tiers,orders,wh,cats,sts,set,zones,vars]=await Promise.all([
  fetchAll(()=>sb.from("products").select("*").order("created_at",{ascending:false})),
  fetchAll(()=>sb.from("product_costs").select("*")),
  fetchAll(()=>sb.from("product_price_tiers").select("*").order("min_qty")),
  fetchAll(()=>sb.from("orders").select("*,order_items(*)").order("created_at",{ascending:false})),
  fetchAll(()=>sb.from("wholesale_requests").select("*").order("created_at",{ascending:false})),
  sb.from("categories").select("*").order("sort_order").order("name"),
  sb.from("order_statuses").select("*").order("sort_order"),
  sb.from("settings").select("key,value"),
  sb.from("shipping_zones").select("*").order("sort_order"),
  fetchAll(()=>sb.from("product_variants").select("*").order("sort_order").order("created_at"))]);
 for(const r of [cats,sts,set,zones])if(r.error)throw r.error;
 D.products=products;D.costs={};costs.forEach(c=>D.costs[c.product_id]=c.cost);D.tiers={};tiers.forEach(t=>(D.tiers[t.product_id]=D.tiers[t.product_id]||[]).push(t));
 D.vars={};vars.forEach(v=>(D.vars[v.product_id]=D.vars[v.product_id]||[]).push(v));D.orders=orders;D.wholesale=wh;D.cats=cats.data;D.statuses=sts.data;D.zones=zones.data;D.settings={};set.data.forEach(r=>D.settings[r.key]=r.value);
}
const newStatusId=()=>(D.statuses[0]||{}).id;
const newOrders=()=>D.orders.filter(o=>o.status_id===newStatusId()).length;
const newWh=()=>D.wholesale.filter(w=>w.status==="جديد").length;
const IC={home:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z\"/></svg>",products:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8\"/></svg>",cats:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z\"/></svg>",orders:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 2h12v20l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6M9 15h4\"/></svg>",customers:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2 21c0-4 3-7 7-7s7 3 7 7M17 4a4 4 0 0 1 0 8M22 21c0-3-2-5-4-6\"/></svg>",abandoned:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 18.5a1.5 1.5 0 1 0 0 .01M18 18.5a1.5 1.5 0 1 0 0 .01M2 3h3l3 12h11l2-8H6\"/></svg>",reports:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/></svg>",analytics:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 17l6-6 4 4 8-9M15 6h6v6\"/></svg>",legal:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6\"/></svg>",apps:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM17 13v8M13 17h8\"/></svg>",look:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3a9 9 0 1 0 0 18 2 2 0 0 0 0-4h2a2 2 0 0 0 0-4 M8 10h.01M12 7h.01M16 10h.01\"/></svg>",shipping:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1 6h13v11H1zM14 10h5l3 3v4h-8M6 16a2 2 0 1 0 0 .01M18 16a2 2 0 1 0 0 .01\"/></svg>",coupons:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 12l-8 8-9-9V3h8zM7.5 7.5h.01\"/></svg>",wallet:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7a2 2 0 0 1 2-2h14v4M3 7v11a2 2 0 0 0 2 2h16V9H5a2 2 0 0 1-2-2zM17 14h.01\"/></svg>",payments:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM2 10h20\"/></svg>",carriers:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7l9-4 9 4v10l-9 4-9-4zM12 11v10M3 7l9 4 9-4\"/></svg>",settings:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 0 0-2-1.2L14 3h-4l-.6 2.6a7 7 0 0 0-2 1.2l-2.3-.9-2 3.4 2 1.5a7 7 0 0 0 0 2.4l-2 1.5 2 3.4 2.3-.9a7 7 0 0 0 2 1.2L10 21h4l.6-2.6a7 7 0 0 0 2-1.2l2.3.9 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z\"/></svg>",staff:"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 11h12a2 2 0 0 1 2 2v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7a2 2 0 0 1 2-2zM8 11V7a4 4 0 0 1 8 0v4\"/></svg>"};
function drawNav(){const bd={orders:newOrders()+newWh()};$("nav").innerHTML=NAV.filter(n=>!AREA[n[0]]||lvl(AREA[n[0]])!=="none").map(n=>`<button data-t="${n[0]}" class="${n[0]===tab?"on":""}"><span class="ni">${IC[n[0]]||""}</span><span class="nt">${n[1]}</span>${bd[n[0]]?`<span class="bd">${bd[n[0]]}</span>`:""}</button>`).join("");$("nav").querySelectorAll("button").forEach(b=>b.onclick=()=>go(b.dataset.t))}
function go(t,s){if(AREA[t]&&lvl(AREA[t])==="none"){t="home"}tab=t;setG=null;subKey=s||"";if(t==="look")lookSub=null;location.hash=subKey?t+"/"+encodeURIComponent(subKey):t;document.body.classList.remove("open");$("ptitle").textContent=NAV.find(n=>n[0]===t)[1];drawNav();V[t]();if(AREA[t]&&lvl(AREA[t])==="read"){$("view").insertAdjacentHTML("afterbegin","<div class=\"box msg\" style=\"background:#fff7e0\">صلاحيتك هنا: قراءة فقط. أي تعديل هيترفض.</div>")}scrollTo(0,0)}
async function upload(file,prefix){const ext=(file.name.split(".").pop()||"jpg").replace(/[^a-zA-Z0-9]/g,"").slice(0,5)||"jpg";const path=(prefix?prefix+"/":"")+Date.now()+"-"+Math.random().toString(36).slice(2,8)+"."+ext;
 const {error}=await sb.storage.from("product-images").upload(path,file,{contentType:file.type||undefined});if(error)throw error;return sb.storage.from("product-images").getPublicUrl(path).data.publicUrl}
const catName=id=>(D.cats.find(c=>c.id===id)||{}).name||"";
const catOpts=sel=>`<option value="">بدون تصنيف</option>`+D.cats.map(c=>`<option value="${esc(c.id)}" ${c.id===sel?"selected":""}>${esc(c.name)}</option>`).join("");
const stOf=id=>D.statuses.find(s=>s.id===id);
const itemsCost=o=>(o.order_items||[]).reduce((a,i)=>a+i.qty*Number(i.unit_cost),0);
const orderProfit=o=>Number(o.total)-itemsCost(o)-Number(o.shipping_cost);
const tierPrice=(p,q)=>{let pr=p.sale_price&&p.sale_price<p.price?p.sale_price:p.price;(D.tiers[String(p.id)]||[]).forEach(t=>{if(q>=t.min_qty&&Number(t.unit_price)<pr)pr=Number(t.unit_price)});return pr};

/* ---------- generic settings form ---------- */
function F(list){return list.map(f=>{const [k,l,t]=f;const v=D.settings[k]??"";
 if(t==="color")return `<div class="fld"><label>${l}</label><input type="color" data-k="${k}" value="${esc(v||(k==="bg_color"?"#faf7f2":k==="ticker_fg"?"#ffffff":"#7a3e1d"))}"></div>`;
 if(t==="area")return `<div class="fld wide"><label>${l}</label><textarea data-k="${k}" rows="3">${esc(v)}</textarea></div>`;
 if(t==="img")return `<div class="fld"><label>${l} ${v?`<img src="${esc(v)}" height="36" alt="">`:""}</label><input type="file" accept="image/*" data-up="${k}"></div>`;
 return `<div class="fld"><label>${l}</label><input data-k="${k}" value="${esc(v)}" ${t==="ltr"?'dir="ltr"':""} ${t==="num"?'inputmode="decimal"':""}></div>`}).join("")}
async function saveBlock(root,msg,extra){
 const _b=root.querySelector(".savebar>button");const _l=_b?_b.textContent:"";const _busy=on=>{if(!_b)return;_b.disabled=on;_b.textContent=on?"جاري الحفظ...":_l};
 _busy(true);
 try{
  const rows=[...root.querySelectorAll("[data-k]")].map(i=>({key:i.dataset.k,value:i.value.trim()}));
  for(const f of root.querySelectorAll("[data-up]"))if(f.files[0])rows.push({key:f.dataset.up,value:await upload(f.files[0],"site")});
  const g=k=>rows.find(r=>r.key===k);
  if(g("site_url")){g("site_url").value=g("site_url").value.replace(/\/+$/,"");if(g("site_url").value&&!/^https?:\/\/[^\s\/]+$/.test(g("site_url").value)){uiToast("عنوان الموقع لازم يبدأ بـ https:// بدون مسار",false);return false}}
  if(g("meta_pixel_id")&&g("meta_pixel_id").value&&!/^\d{5,20}$/.test(g("meta_pixel_id").value)){uiToast("Meta Pixel ID لازم يكون أرقام فقط",false);return false};
  if(g("ga_id")&&g("ga_id").value&&!/^(G|AW)-[A-Za-z0-9-]{4,20}$/.test(g("ga_id").value)){uiToast("رقم Google Analytics لازم يبدأ بـ G-",false);return false};
  if(g("whatsapp"))g("whatsapp").value=g("whatsapp").value.replace(/\D/g,"");
  for(const k of ["free_shipping_min","courier_cost","shipping_fee"])if(g(k))g(k).value=String(Math.max(0,num(g(k).value)));
  for(const k of ["facebook_url","instagram_url","tiktok_url","youtube_url","x_url","telegram_url","whatsapp_url"])if(g(k)&&g(k).value&&!/^https:\/\//.test(g(k).value)){uiToast("روابط التواصل لازم تبدأ بـ https://",false);return false};
  if(extra)rows.push(...extra());{const m=new Map();rows.forEach(r=>m.set(r.key,r));rows.length=0;rows.push(...m.values())}
  const {error}=await sb.from("settings").upsert(rows.map(r=>({...r,updated_at:new Date().toISOString()})));if(error)throw error;
  rows.forEach(r=>D.settings[r.key]=r.value);uiToast("تم الحفظ",true);return true;
 }catch(e){uiToast("خطأ: "+e.message,false)}finally{_busy(false)}
}

/* ---------- home ---------- */
V.home=()=>{
 const m=today().slice(0,7),ok=o=>(stOf(o.status_id)||{counts_in_profit:true}).counts_in_profit;
 const td=D.orders.filter(o=>o.order_date===today()&&ok(o)),mo=D.orders.filter(o=>o.order_date.slice(0,7)===m&&ok(o));
 const noCost=D.products.filter(p=>D.costs[String(p.id)]==null).length,noCat=D.products.filter(p=>!p.category_id).length,oos=D.products.filter(p=>p.in_stock===false).length;
 const todos=[];
 if(newOrders())todos.push(`عندك ${newOrders()} طلب جديد <button class="sm" data-g="orders">افتح الطلبات</button>`);
 if(newWh())todos.push(`${newWh()} طلب جملة جديد <button class="sm" data-g="orders">افتح</button>`);
 if(!setting("site_url"))todos.push(`لم تكتب عنوان الموقع الرسمي (مهم للسيو) <button class="sm" data-g="settings">الإعدادات</button>`);
 if(!setting("return_policy"))todos.push(`لم تكتب سياسة الاسترجاع <button class="sm" data-g="settings">الإعدادات</button>`);
 if(noCost)todos.push(`${noCost} منتج بدون سعر تكلفة (الربح لن يحسب صح) <button class="sm" data-g="products">المنتجات</button>`);
 if(noCat)todos.push(`${noCat} منتج بدون قسم <button class="sm" data-g="products">المنتجات</button>`);
 if(oos)todos.push(`${oos} منتج نفذت كميته`);
 $("view").innerHTML=`${todos.length?`<div class="alerts"><div class="alerts-h"><span>تنبيهات تحتاج إجراء</span><span class="alerts-c">${todos.length}</span></div>${todos.map(t=>`<div class="alert-row"><span>${t}</span></div>`).join("")}</div>`:""}
 <div class="stat"><div>طلبات جديدة<b>${newOrders()}</b></div><div>مبيعات اليوم<b>${fmt(td.reduce((a,o)=>a+Number(o.total),0))}</b></div><div>ربح اليوم<b>${fmt(td.reduce((a,o)=>a+orderProfit(o),0))}</b></div><div>ربح الشهر<b>${fmt(mo.reduce((a,o)=>a+orderProfit(o),0))}</b></div><div>المنتجات<b>${D.products.length}</b></div></div>
 <div class="box" style="margin-top:14px"><h3>آخر الطلبات</h3>${D.orders.slice(0,6).map(o=>`<div class="ord"><b>#${o.order_no} ${esc(o.customer_name)}</b> ${o.source==="web"?`<span class="pill" style="background:#0891b2">من الموقع</span>`:""} <span class="pill" style="background:${esc((stOf(o.status_id)||{}).color||"#999")}">${esc((stOf(o.status_id)||{}).name||"")}</span> - ${fmt(o.total)} جنيه</div>`).join("")||"لا توجد طلبات بعد"}</div>
 <div class="box"><h3>اختصارات</h3><div class="grid2"><button data-g="products">+ منتج</button><button data-g="orders">+ طلب</button><button data-g="look">تعديل الصفحة الرئيسية</button><button data-g="shipping">أسعار الشحن</button></div></div>`;
 document.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>go(b.dataset.g));
};

/* ---------- products ---------- */
let editP=null,lim=100,gal=[],pPage=false,pTab="",pNoCost=false,catOpenId=null,catQ="",catAdd=false,catAddQ="";let selP=new Set(),catNew=false,catSearch="",pNo=1,pPer=(typeof innerWidth!=="undefined"&&innerWidth<768?12:50);
const galOf=p=>{const a=Array.isArray(p.images)?p.images.filter(Boolean):[];return a.length?a.slice():(p.image_url?[p.image_url]:[])};
async function shrink(file){ // resize big photos in the browser (max 1400px, JPEG) so the store loads fast and storage lasts
 try{if(!/^image\/(jpeg|png|webp)$/.test(file.type))return file;const bm=await createImageBitmap(file);const k=Math.min(1,1400/Math.max(bm.width,bm.height));if(k===1&&file.size<400000)return file;
  const c=document.createElement("canvas");c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
  const b=await new Promise(r=>c.toBlob(r,"image/jpeg",0.85));return b&&b.size<file.size?new File([b],file.name.replace(/\.\w+$/,"")+".jpg",{type:"image/jpeg"}):file}catch(e){return file}}
const RT=[["عريض","<b>","</b>"],["عنوان","<h3>","</h3>"],["قائمة","<ul>\n<li>","</li>\n<li></li>\n</ul>"],["رابط",'<a href="https://">',"</a>"],["صورة",'<img src="https://" alt="">',""],["فاصل","<hr>",""],["لون أحمر",'<span style="color:#c0392b">',"</span>"],["صندوق ملون",'<div style="background:#fff4e5;border:1px solid #f5c98b;border-radius:10px;padding:12px">',"</div>"],["جدول",'<table>\n<tr><th>الخاصية</th><th>القيمة</th></tr>\n<tr><td></td><td></td></tr>\n</table>',""]];
function drawGal(){const g=$("gal");if(!g)return;g.innerHTML=gal.map((u,i)=>`<div class="gi"><img src="${esc(u)}" alt=""><span>${i===0?"<b>الرئيسية</b>":""}</span><div><button type="button" class="sm gray" data-gm="${i}" title="قبل">▶</button><button type="button" class="sm gray" data-gn="${i}" title="بعد">◀</button><button type="button" class="sm red" data-gx="${i}">x</button></div></div>`).join("")||'<p class="hint">لا توجد صور بعد</p>';
 g.querySelectorAll("[data-gm]").forEach(b=>b.onclick=()=>{const i=+b.dataset.gm;if(i>0){[gal[i-1],gal[i]]=[gal[i],gal[i-1]];drawGal()}});
 g.querySelectorAll("[data-gn]").forEach(b=>b.onclick=()=>{const i=+b.dataset.gn;if(i<gal.length-1){[gal[i+1],gal[i]]=[gal[i],gal[i+1]];drawGal()}});
 g.querySelectorAll("[data-gx]").forEach(b=>b.onclick=()=>{gal.splice(+b.dataset.gx,1);drawGal()})}
const tierRow=t=>`<div class="tier"><div><label>من كمية</label><input class="t-q" type="number" inputmode="numeric" min="2" value="${esc(t.min_qty??"")}"></div><div><label>سعر القطعة</label><input class="t-p" type="number" inputmode="decimal" value="${esc(t.unit_price??"")}"></div><div><label>اسم (اختياري: جملة، كرتونة)</label><input class="t-l" value="${esc(t.label)}"></div><button class="sm red t-x" type="button">x</button></div>`;

function toast(t,ok){return uiToast(t,ok)}
const TMURL="https://cdnjs.cloudflare.com/ajax/libs/tinymce/7.3.0/tinymce.min.js";
function initEd(){const run=()=>{if(!window.tinymce||!$("pd"))return;tinymce.remove("#pd");document.querySelectorAll(".rtb,.rprev").forEach(e=>e.remove());tinymce.init({selector:"#pd",license_key:"gpl",directionality:"rtl",height:440,menubar:"edit view insert format tools table",plugins:"advlist autolink lists link image media table code fullscreen searchreplace charmap wordcount preview anchor visualblocks",toolbar:"undo redo | blocks | bold italic underline forecolor backcolor | alignright aligncenter alignleft | bullist numlist | link image media | table | code fullscreen",branding:false,promotion:false,toolbar_mode:"wrap",menubar_sticky:false,convert_urls:false,relative_urls:false,automatic_uploads:true,images_upload_handler:async bi=>{const b=bi.blob();return await upload(await shrink(new File([b],bi.filename(),{type:b.type})))},media_alt_source:false,content_style:"body{font-family:Cairo,Tahoma,sans-serif;font-size:15px}"})};
 if(window.tinymce)return run();if(window.__tmL)return;window.__tmL=1;const sc=document.createElement("script");sc.src=TMURL;sc.onload=run;sc.onerror=()=>{window.__tmL=0};document.head.appendChild(sc)}
V.products=()=>{
 if(typeof impMode!=="undefined"&&impMode)return V.import();
 if(subKey){const _sk=String(subKey);if(_sk==="new"){if(!pPage||editP){editP=null;gal=[];pPage=true}}else{const _f=D.products.find(x=>String(x.id)===_sk);if(_f&&(!editP||String(editP.id)!==_sk)){editP=_f;gal=galOf(_f);pPage=true}}}
 else if(pPage){pPage=false;editP=null;gal=[]}
 const q=($("ps")||{}).value||"",fc=($("pc")||{}).value||"";
 const list=D.products.filter(p=>(!pTab||(p.status||(p.active?"active":"inactive"))===pTab)&&(!q||(p.name||"").includes(q))&&(!fc||(fc==="none"?!p.category_id:p.category_id===fc))&&(!pNoCost||D.costs[String(p.id)]==null));
 const p=editP||{};const ts=editP?(D.tiers[String(p.id)]||[]):[];
 $("view").innerHTML=`<div class="box" id="pform" style="display:${pPage?"block":"none"}"><button class="sm gray" id="pback" type="button">&rarr; رجوع للمنتجات</button> <button class="sm gray" id="impopen" style="float:left">استيراد من Excel / CSV</button><h3>${editP?"تعديل منتج":"منتج جديد"}</h3>
 <label>الاسم</label><input id="pn" value="${esc(p.name)}"><label>الوصف (محرر غني: صور، فيديو، جداول، وكود HTML من قائمة Tools ثم Source code)</label>
 <div class="rtb">${RT.map((t,i)=>`<button type="button" class="sm gray" data-rt="${i}">${t[0]}</button>`).join("")}</div><textarea id="pd" rows="7" dir="auto">${esc(p.description)}</textarea>
 <details class="rprev"><summary>معاينة الوصف كما سيظهر</summary><div id="pdprev" class="desc rich"></div></details>
 <div class="row"><div><label>السعر الأصلي (قبل الخصم)</label><input id="pp" type="number" inputmode="decimal" value="${esc(p.price)}"></div><div><label>سعر الخصم (اللي العميل بيدفعه، اختياري ولازم أقل من الأصلي)</label><input id="psl" type="number" inputmode="decimal" value="${esc(p.sale_price)}"></div><div><label>سعر التكلفة (سري)</label><input id="pcost" type="number" inputmode="decimal" value="${esc(editP?D.costs[String(p.id)]??"":"")}"></div></div>
 <div class="row"><div><label>التصنيف</label><select id="pcat">${catOpts(p.category_id)}</select></div><div><label>أقل كمية للطلب</label><input id="pmoq" type="number" inputmode="numeric" min="1" value="${esc(p.min_order_qty||1)}"></div></div>
 <h4>أسعار الجملة حسب الكمية (اختياري)</h4><p class="hint">مثال: من 10 قطع سعر القطعة 90، من 24 (كرتونة) سعر القطعة 80. السلة تحسب السعر تلقائياً حسب الكمية.</p>
 <div id="tiers">${ts.map(tierRow).join("")}</div><button class="sm gray" id="tadd" type="button">+ شريحة سعر</button>
 <h4>الخيارات (متغيرات: اللون / المقاس / ...) اختياري</h4><p class="hint">لو ضفت خيارات، العميل لازم يختار واحد قبل الإضافة للسلة. اكتب اسم الخيار زي "أحمر / كبير". السعر فاضي = نفس سعر المنتج. الخيار المتوقف مش بيظهر للشراء.</p>
 <div id="vrows">${((editP&&D.vars[String(editP.id)])||[]).map(varRow).join("")}</div><button class="sm gray" id="vadd" type="button">+ خيار</button>
 <h4>المواصفات (خصائص المنتج) اختياري</h4><p class="hint">مثال: الخامة: ستانلس ستيل، البلد: مصر. بتظهر جدول في صفحة المنتج.</p>
 <div id="arows">${(Array.isArray(p.attributes)?p.attributes:[]).map(attrRow).join("")}</div><button class="sm gray" id="aadd" type="button">+ خاصية</button>
<h4>تحسين الظهور في جوجل (SEO)</h4><p class="hint">لو سيبتهم فاضيين بيتاخد الاسم والوصف تلقائي. المعاينة تحت بتوريك شكل النتيجة في جوجل.</p>
 <label>عنوان جوجل (SEO title) <span class="hint" id="seoc1"></span></label><input id="pseot" maxlength="90" value="${esc(p.seo_title)}" placeholder="مثال: رف مطبخ ستانلس | مطبخي بالجملة">
 <label>الوصف (meta description) <span class="hint" id="seoc2"></span></label><textarea id="pseod" rows="3" maxlength="320" placeholder="جملتين عن المنتج وليه العميل يشتريه">${esc(p.seo_description)}</textarea>
 <label>رابط المنتج (slug) - تغييره بيكسر الرابط القديم</label><input id="pslug" dir="ltr" value="${esc(p.slug)}" placeholder="اتركه فاضي للتوليد التلقائي من الاسم">
 <label>النص البديل للصورة الرئيسية (Alt) <span class="hint" id="seoc3"></span></label><input id="pimgalt" maxlength="125" value="${esc(p.image_alt)}" placeholder="وصف قصير للصورة">
 <div id="seoprev" style="background:#fff;border:1px solid #e2e2e2;border-radius:10px;padding:12px;margin:8px 0;direction:rtl"></div>
  <label style="margin-top:10px">صور المنتج (حتى 12، الأولى هي الرئيسية)</label><div id="gal" class="gal"></div><input id="pfs" type="file" accept="image/*" multiple><span id="gm" class="msg"></span>
 <div class="stsel"><label>حالة المنتج</label><select id="pstat">${[["active","نشط"],["inactive","غير نشط"],["unlisted","غير مدرج"]].map(o=>`<option value="${o[0]}" ${(editP?(p.status||(p.active?"active":"inactive")):"active")===o[0]?"selected":""}>${o[1]}</option>`).join("")}</select><p class="hint">نشط: ظاهر ويتباع. غير نشط: مخفي تماماً. غير مدرج: بيفتح بالرابط المباشر بس، ومش ظاهر في الأقسام والبحث.</p></div><div class="row"><label><input type="checkbox" id="pst" ${editP?(p.in_stock!==false?"checked":""):"checked"}>متوفر</label><label><input type="checkbox" id="pfe" ${p.featured?"checked":""}>منتج مميز (يظهر في الرئيسية)</label></div>
 <button id="psave">حفظ</button> <button class="gray" id="pcancel">إلغاء</button> <span id="pm"></span></div>
 <div class="box" id="plbox" style="display:${pPage?"none":"block"}"><div class="ptabs">${[["","الجميع"],["active","نشط"],["inactive","غير نشط"],["unlisted","غير مدرج"]].map(t=>`<button type="button" data-pt="${t[0]}" class="${pTab===t[0]?"on":""}">${t[1]} <i>${D.products.filter(p=>!t[0]||(p.status||(p.active?"active":"inactive"))===t[0]).length}</i></button>`).join("")}<button type="button" data-nc="1" class="${pNoCost?"on":""}">بدون تكلفة <i>${D.products.filter(p=>D.costs[String(p.id)]==null).length}</i></button></div><div class="row"><input id="ps" placeholder="بحث في المنتجات" value="${esc(q)}"><select id="pc"><option value="">كل التصنيفات</option><option value="none" ${fc==="none"?"selected":""}>بدون تصنيف</option>${D.cats.map(c=>`<option value="${esc(c.id)}" ${fc===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select></div>
 <div id="pbulk" class="box" style="display:${selP.size?"block":"none"};background:#f7f2ea;border:1px solid #e3d5c3;position:sticky;top:0;z-index:5;margin:8px 0;padding:10px"><b>تم تحديد ${selP.size}</b> <button class="sm" type="button" data-bulk="active">نشط</button> <button class="sm" type="button" data-bulk="inactive">غير نشط</button> <button class="sm" type="button" data-bulk="unlisted">غير مدرج</button> <button class="sm red" type="button" data-bulk="del">حذف</button> <button class="sm gray" type="button" data-bulk="none">إلغاء التحديد</button></div>
 <p><button id="pnew" type="button">+ منتج جديد</button> <button class="sm gray" id="impopen2" type="button">استيراد Excel / CSV</button> عدد المنتجات: ${list.length} <button class="sm gray" id="pexp" type="button">تصدير المنتجات CSV</button> <button class="sm gray" id="ptpl" type="button">تحميل قالب فاضي</button></p><div class="pallbar"><button type="button" class="sm gray" id="pallb">تحديد الكل</button><span id="pallc" class="pallc"></span></div><div class="ptblwrap"><table class="ptbl"><thead><tr><th class="c-sel"><input type="checkbox" id="pall" class="pall" aria-label="تحديد الكل"></th><th class="c-img"></th><th class="c-name">المنتج</th><th class="c-price">السعر</th><th class="c-cost">التكلفة</th><th class="c-act"></th></tr></thead><tbody>
 ${(function(){const __pg=Math.max(1,Math.ceil(list.length/pPer));if(pNo>__pg)pNo=__pg;const __a=(pNo-1)*pPer;return list.slice(__a,__a+pPer)})().map(x=>{const pr=x.sale_price??x.price,cs=D.costs[String(x.id)],hasC=cs!==undefined&&cs!==null&&cs!=="",st=x.status||(x.active?"active":"inactive"),sc={active:["نشط","#16a34a"],inactive:["غير نشط","#6b7280"],unlisted:["غير مدرج","#d97706"]}[st],nv=(D.vars[String(x.id)]||[]).length;return `<tr class="prow" data-e="${esc(x.id)}"><td class="c-sel"><input type="checkbox" class="psel" data-sel="${esc(x.id)}" ${selP.has(String(x.id))?"checked":""} aria-label="تحديد ${esc(x.name)}"></td><td class="c-img">${x.image_url?`<img loading="lazy" src="${esc(x.image_url)}" alt="">`:`<span class="noimg"></span>`}</td><td class="c-name"><b>${esc(x.name)}</b><small>${esc(catName(x.category_id))||"بدون قسم"}${nv?" - "+nv+" خيارات":""}</small><div class="pchips"><span class="chip" style="background:${sc[1]}1a;color:${sc[1]}">${sc[0]}</span><span class="chip ${x.in_stock===false?"cr":"cg"}">${x.in_stock===false?"نفذ":"متوفر"}</span>${(D.tiers[String(x.id)]||[]).length?`<span class="chip">جملة</span>`:""}${x.featured?`<span class="chip">مميز</span>`:""}</div></td><td class="c-price">${fmt(pr)} <small>جنيه</small></td><td class="c-cost"><div class="pcw${hasC?"":" pcn"}"><input class="pcin" data-c="${esc(x.id)}" type="number" inputmode="decimal" step="any" min="0" value="${hasC?esc(cs):""}" placeholder="بدون تكلفة" aria-label="سعر التكلفة"><button class="sm gray pcs" type="button" data-cs="${esc(x.id)}">حفظ</button></div></td><td class="c-act"><button class="sm red" data-d="${esc(x.id)}" type="button" title="حذف">&#128465;</button></td></tr>`}).join("")||"<tr><td colspan=\"6\">لا توجد منتجات</td></tr>"}
</tbody></table></div>
 ${(()=>{const pg=Math.max(1,Math.ceil(list.length/pPer));const cur=Math.min(pNo,pg);let btns="";const push=(n,label)=>btns+=`<button class="sm ${n===cur?"":"gray"}" type="button" data-pg="${n}">${label}</button> `;push(1,"1");if(cur>3)btns+='<span class="hint">…</span> ';for(let n=Math.max(2,cur-1);n<=Math.min(pg-1,cur+1);n++)push(n,String(n));if(cur<pg-2)btns+='<span class="hint">…</span> ';if(pg>1)push(pg,String(pg));
 return `<div class="row" style="align-items:center;justify-content:center;flex-wrap:wrap;margin:12px 0;gap:4px"><button class="sm gray" type="button" data-pg="${Math.max(1,cur-1)}" ${cur===1?"disabled":""}>السابق</button>${btns}<button class="sm gray" type="button" data-pg="${Math.min(pg,cur+1)}" ${cur===pg?"disabled":""}>التالي</button><span class="hint" style="margin:0 8px">صفحة ${cur} من ${pg} — إجمالي ${list.length} منتج</span><select id="pper">${[10,25,50,100].map(n=>`<option value="${n}" ${pPer===n?"selected":""}>${n} في الصفحة</option>`).join("")}</select></div>`})()}</div>`;
 $("ps").oninput=()=>{pNo=1;const pos=$("ps").selectionStart;V.products();$("ps").focus();$("ps").setSelectionRange(pos,pos)};$("pc").onchange=()=>{pNo=1;V.products()};
 const PH=["Handle","Title","Description","SKU","Quantity","Regular Price","Sale Price","Cost","Images","Status","Collections"];
 $("pexp").onclick=()=>csv("products-"+today()+".csv",[PH].concat(list.map(x=>{const im=Array.isArray(x.images)&&x.images.length?x.images:(x.image_url?[x.image_url]:[]);const c=D.costs[String(x.id)];return [x.slug||"",x.name,x.description||"",x.sku||"",x.in_stock===false?"out of stock":"available",x.price,x.sale_price??"",c??"",im.join(" "),x.active?"ACTIVE":"DRAFT",catName(x.category_id)==="-"?"":catName(x.category_id)]})));
 $("ptpl").onclick=()=>csv("products-template.csv",[PH,["example-product","اسم المنتج","وصف المنتج","","available","100","","60","https://example.com/image1.jpg","ACTIVE","اسم القسم"]]);
 document.querySelectorAll("#view [data-pg]").forEach(b=>b.onclick=()=>{const n=+b.dataset.pg;if(!n||n===pNo)return;pNo=n;V.products();scrollTo(0,0)});
 if($("pper"))$("pper").onchange=()=>{pPer=+$("pper").value||50;pNo=1;V.products()};
 const wireV=()=>{document.querySelectorAll(".v-x").forEach(b=>b.onclick=()=>b.closest(".vrow").remove());document.querySelectorAll(".a-x").forEach(b=>b.onclick=()=>b.closest(".arow").remove())};wireV();
 $("vadd").onclick=()=>{$("vrows").insertAdjacentHTML("beforeend",varRow({in_stock:true}));wireV()};$("aadd").onclick=()=>{$("arows").insertAdjacentHTML("beforeend",attrRow({}));wireV()};
 const wireT=()=>document.querySelectorAll(".t-x").forEach(b=>b.onclick=()=>b.closest(".tier").remove());wireT();
 $("tadd").onclick=()=>{$("tiers").insertAdjacentHTML("beforeend",tierRow({}));wireT()};
 if(typeof innerWidth!=="undefined"&&innerWidth<768){document.querySelectorAll("#view .prow").forEach(tr=>{const ch=tr.querySelector("td.c-name .pchips"),pr=tr.querySelector("td.c-price");if(ch&&pr)pr.appendChild(ch)})}
 drawGal();$("impopen").onclick=()=>{impMode=true;V.import()};
 $("pfs").onchange=async()=>{const fs=[...$("pfs").files];for(const f of fs){if(gal.length>=12){flash("gm","الحد الأقصى 12 صورة");break}try{flash("gm","جاري رفع "+f.name+"...",true);gal.push(await upload(await shrink(f)));drawGal()}catch(e){flash("gm","خطأ في الرفع: "+e.message);return}}flash("gm","تم الرفع",true);$("pfs").value=""};
 const prev=()=>{$("pdprev").innerHTML=window.sanitizeHtml($("pd").value)};$("pd").oninput=prev;prev();
 document.querySelectorAll("[data-rt]").forEach(b=>b.onclick=()=>{const t=RT[+b.dataset.rt],ta=$("pd"),a=ta.selectionStart,e=ta.selectionEnd,sel=ta.value.slice(a,e);ta.value=ta.value.slice(0,a)+t[1]+sel+t[2]+ta.value.slice(e);ta.focus();prev()});
 $("psave").onclick=saveProduct;seoWire();$("pcancel").onclick=()=>{go("products");scrollTo(0,0)};
 const find=id=>D.products.find(x=>String(x.id)===id);
 document.querySelectorAll("#view .prow").forEach(b=>b.onclick=ev=>{if(ev.target.closest("[data-d],[data-c],[data-cs],[data-sel]"))return;const _p=find(b.dataset.e);if(!_p)return;go("products",String(_p.id));scrollTo(0,0)});
 $("pnew").onclick=()=>{go("products","new");scrollTo(0,0)};$("impopen2").onclick=()=>{impMode=true;V.import()};$("pback").onclick=()=>{go("products");scrollTo(0,0)};
 document.querySelectorAll("#view [data-pt]").forEach(b=>b.onclick=()=>{pTab=b.dataset.pt;pNoCost=false;pNo=1;V.products()});
 document.querySelectorAll("#view [data-nc]").forEach(b=>b.onclick=()=>{pNoCost=!pNoCost;pNo=1;V.products()});
 document.querySelectorAll("#view .pcw").forEach(w=>{const inp=w.querySelector(".pcin"),btn=w.querySelector(".pcs"),pid=inp.dataset.c;
  const stop=ev=>ev.stopPropagation();["click","pointerdown"].forEach(t=>w.addEventListener(t,stop));
  const flash=(cls)=>{w.classList.remove("pcok","pcerr");w.classList.add(cls);setTimeout(()=>w.classList.remove(cls),1500)};
  const save=async()=>{if(btn.disabled)return;btn.disabled=true;const v=inp.value.trim();
   try{
    if(v===""){const r=await sb.from("product_costs").delete().eq("product_id",pid);if(r.error)throw r.error;delete D.costs[pid];w.classList.add("pcn");inp.value="";}
    else{const c=num(v);const r=await sb.from("product_costs").upsert({product_id:pid,cost:c,updated_at:new Date().toISOString()});if(r.error)throw r.error;D.costs[pid]=c;w.classList.remove("pcn");inp.value=String(c);}
    flash("pcok");toast("تم حفظ التكلفة");
   }catch(e){flash("pcerr");toast("مش قادر أحفظ التكلفة");console.error(e)}
   finally{btn.disabled=false}};
  btn.onclick=save;
  inp.onkeydown=ev=>{if(ev.key==="Enter"){ev.preventDefault();ev.stopPropagation();save()}else ev.stopPropagation()};
 });
 document.querySelectorAll("#view .psel").forEach(cb=>{
  const stop=ev=>ev.stopPropagation();cb.addEventListener("click",stop);
  cb.onchange=()=>{const id=cb.dataset.sel;if(cb.checked)selP.add(String(id));else selP.delete(String(id));const bar=$("pbulk");if(bar){bar.style.display=selP.size?"block":"none";const b=bar.querySelector("b");if(b)b.textContent="تم تحديد "+selP.size}};
 });
 const syncAll=()=>{const cbs=[...document.querySelectorAll("#view .psel")],n=cbs.length,on=cbs.filter(c=>c.checked).length;
  const h=$("pall");if(h){h.checked=n>0&&on===n;h.indeterminate=on>0&&on<n;h.disabled=!n}
  const mb=$("pallb");if(mb){mb.textContent=(n>0&&on===n)?"إلغاء تحديد الكل":"تحديد الكل ("+n+")"}
  const mc=$("pallc");if(mc){mc.textContent=on?("محدد "+on+" من "+n):""}
  const bar=$("pbulk");if(bar){bar.style.display=selP.size?"block":"none";const bb=bar.querySelector("b");if(bb)bb.textContent="تم تحديد "+selP.size}};
 const setAll=on=>{document.querySelectorAll("#view .psel").forEach(cb=>{cb.checked=on;const id=String(cb.dataset.sel);if(on)selP.add(id);else selP.delete(id)});syncAll()};
 const ah=$("pall");if(ah){ah.onchange=()=>setAll(ah.checked)}
 const ab=$("pallb");if(ab){ab.onclick=()=>{const cbs=[...document.querySelectorAll("#view .psel")];setAll(!(cbs.length>0&&cbs.every(c=>c.checked)))}}
 document.querySelectorAll("#view .psel").forEach(cb=>cb.addEventListener("change",syncAll));
 syncAll();
 document.querySelectorAll("#view [data-bulk]").forEach(b=>b.onclick=async()=>{
  const act=b.dataset.bulk;if(act==="none"){selP.clear();V.products();return}
  const ids=[...selP];if(!ids.length)return;
  if(act==="del"){if(!await uiConfirm("حذف "+ids.length+" منتج نهائي؟ (هيتشالوا من المتجر والداتابيز)"))return;
   for(const id of ids){const {error}=await sb.from("products").delete().eq("id",id);if(error)return uiToast(error.message);await sb.from("product_costs").delete().eq("product_id",id);await sb.from("product_price_tiers").delete().eq("product_id",id);D.products=D.products.filter(y=>String(y.id)!==String(id))}
   selP.clear();toast("تم حذف "+ids.length+" منتج");V.products();return}
  const {error}=await sb.from("products").update({status:act}).in("id",ids);
  if(error)return uiToast(error.message);
  ids.forEach(id=>{const p=D.products.find(y=>String(y.id)===String(id));if(p)p.status=act});
  const lbl={active:"نشط",inactive:"غير نشط",unlisted:"غير مدرج"}[act];
  selP.clear();toast("تم تحديث "+ids.length+" منتج إلى: "+lbl);V.products();
 });
 if(pPage)initEd();
 document.querySelectorAll("#view [data-d]").forEach(b=>b.onclick=async()=>{const x=find(b.dataset.d);if(!await uiConfirm("حذف المنتج: "+x.name+"؟"))return;const {error}=await sb.from("products").delete().eq("id",x.id);if(error)return uiToast(error.message);const k=String(x.id);await sb.from("product_costs").delete().eq("product_id",k);await sb.from("product_price_tiers").delete().eq("product_id",k);D.products=D.products.filter(y=>y!==x);V.products()});
};
const varRow=v=>`<div class="vrow row" data-id="${esc(v.id||"")}"><div><label>اسم الخيار</label><input class="v-l" maxlength="60" value="${esc(v.label)}"></div><div><label>السعر (اختياري)</label><input class="v-p" type="number" inputmode="decimal" value="${esc(v.price)}"></div><div><label>سعر الخصم (اللي العميل بيدفعه، اختياري ولازم أقل من الأصلي)</label><input class="v-s" type="number" inputmode="decimal" value="${esc(v.sale_price)}"></div><label><input type="checkbox" class="v-i" style="width:auto" ${v.in_stock!==false?"checked":""}> متوفر</label><button class="sm red v-x" type="button">حذف</button></div>`;
const attrRow=a=>`<div class="arow row"><div><label>الخاصية</label><input class="a-k" maxlength="60" value="${esc(a.k)}"></div><div><label>القيمة</label><input class="a-v" maxlength="200" value="${esc(a.v)}"></div><button class="sm red a-x" type="button">حذف</button></div>`;
function seoWire(){if(!$("pseot"))return;const cut=(s,n)=>s.length>n?s.slice(0,n-1)+"…":s;const upd=()=>{const nm=$("pn").value.trim(),t=$("pseot").value.trim()||nm,tx=($("pd").value||"").replace(/<[^>]*>/g," ").trim(),d=$("pseod").value.trim()||tx,sl=$("pslug").value.trim()||(editP&&editP.slug)||"...";$("seoc1").textContent=$("pseot").value.length+" من 60 (المثالي)";$("seoc2").textContent=$("pseod").value.length+" من 160 (المثالي)";$("seoc3").textContent=$("pimgalt").value.length+" من 125";$("seoc1").style.color=$("pseot").value.length>60?"#c0392b":"";$("seoc2").style.color=$("pseod").value.length>160?"#c0392b":"";$("seoprev").innerHTML='<div style="font-size:12px;color:#188038;direction:ltr;text-align:left">'+esc(location.origin+"/p/"+sl)+'</div><div style="font-size:19px;color:#1a0dab;margin:2px 0">'+esc(cut(t,60))+'</div><div style="font-size:13.5px;color:#4d5156">'+esc(cut(d||"سيتم أخذ الوصف من وصف المنتج",160))+'</div>'};["pn","pseot","pseod","pslug","pimgalt","pd"].forEach(i=>$(i)&&$(i).addEventListener("input",upd));upd()}
async function saveProduct(){
 flash("pm","جاري الحفظ...",true);
 try{
  if(window.tinymce)tinymce.triggerSave();
  if(gal.length>12)return flash("pm","الحد الأقصى 12 صورة");
  if($("psl").value&&num($("psl").value)>0&&num($("psl").value)>=num($("pp").value)){const t=$("pp").value;$("pp").value=$("psl").value;$("psl").value=t;if(num($("psl").value)>=num($("pp").value))$("psl").value="";uiToast("سعر الخصم لازم يكون أقل من الأصلي، فبدّلت الخانتين تلقائي")}
  const row={name:$("pn").value.trim(),description:$("pd").value,price:num($("pp").value),sale_price:$("psl").value?num($("psl").value):null,image_url:gal[0]||null,images:gal.slice(),category_id:$("pcat").value||null,status:$("pstat").value,in_stock:$("pst").checked,featured:$("pfe").checked,min_order_qty:Math.max(1,parseInt($("pmoq").value)||1),attributes:[...document.querySelectorAll(".arow")].map(r=>({k:r.querySelector(".a-k").value.trim(),v:r.querySelector(".a-v").value.trim()})).filter(a=>a.k&&a.v)};
  if(!row.name||!row.price)return flash("pm","الاسم والسعر مطلوبين");row.seo_title=$("pseot").value.trim()||null;row.seo_description=$("pseod").value.trim()||null;row.image_alt=$("pimgalt").value.trim()||null;{const sl=$("pslug").value.trim();if(sl&&(!editP||sl!==editP.slug))row.slug=sl}
  const tiers=[...document.querySelectorAll(".tier")].map(r=>({min_qty:parseInt(r.querySelector(".t-q").value),unit_price:num(r.querySelector(".t-p").value),label:r.querySelector(".t-l").value.trim()||null})).filter(t=>t.min_qty>=2&&t.unit_price>0);
  if(new Set(tiers.map(t=>t.min_qty)).size!==tiers.length)return flash("pm","كمية مكررة في شرائح الأسعار");
  const r=editP?await sb.from("products").update(row).eq("id",editP.id).select().single():await sb.from("products").insert(row).select().single();
  if(r.error)throw r.error;const pid=String(r.data.id);
  if($("pcost").value!==""){const {error}=await sb.from("product_costs").upsert({product_id:pid,cost:num($("pcost").value),updated_at:new Date().toISOString()});if(error)throw error;D.costs[pid]=num($("pcost").value)}
  const del=await sb.from("product_price_tiers").delete().eq("product_id",pid);if(del.error)throw del.error;
  if(tiers.length){const {data,error}=await sb.from("product_price_tiers").insert(tiers.map(t=>({...t,product_id:pid}))).select();if(error)throw error;D.tiers[pid]=data.sort((a,b)=>a.min_qty-b.min_qty)}else delete D.tiers[pid];
  const vr=[...document.querySelectorAll(".vrow")].map((r,i)=>({id:r.dataset.id||null,label:r.querySelector(".v-l").value.trim(),price:r.querySelector(".v-p").value!==""?num(r.querySelector(".v-p").value):null,sale_price:r.querySelector(".v-s").value!==""?num(r.querySelector(".v-s").value):null,in_stock:r.querySelector(".v-i").checked,sort_order:i})).filter(v=>v.label);
  if(new Set(vr.map(v=>v.label)).size!==vr.length)return flash("pm","اسم خيار مكرر");
  const keep=vr.filter(v=>v.id).map(v=>v.id),old=(D.vars[pid]||[]).map(v=>v.id).filter(id=>!keep.includes(id));
  if(old.length){const {error}=await sb.from("product_variants").delete().in("id",old);if(error)throw error}
  const ups=vr.filter(v=>v.id).map(v=>({...v,product_id:pid})),ins=vr.filter(v=>!v.id).map(v=>({label:v.label,price:v.price,sale_price:v.sale_price,in_stock:v.in_stock,sort_order:v.sort_order,product_id:pid}));
  if(ups.length){const {error}=await sb.from("product_variants").upsert(ups);if(error)throw error}
  if(ins.length){const {error}=await sb.from("product_variants").insert(ins);if(error)throw error}
  {const {data,error}=await sb.from("product_variants").select("*").eq("product_id",pid).order("sort_order");if(error)throw error;if(data.length)D.vars[pid]=data;else delete D.vars[pid]}
  if(editP)Object.assign(editP,r.data);else D.products.unshift(r.data);
  editP=null;gal=[];pPage=false;V.products();scrollTo(0,0);toast("تم حفظ المنتج");
 }catch(e){flash("pm","خطأ: "+e.message)}
}

/* ---------- customers (built from orders, grouped by phone) ---------- */
let custQ="",custOpen=null;
const normPh=p=>{p=String(p||"").replace(/[\u0660-\u0669]/g,d=>d.charCodeAt(0)-0x660).replace(/\D/g,"");return p.length>=10?p.slice(-10):p};
let custF="all",custData=null,custLed={};
const VBADGE='<svg class="vbadge" title="حساب مسجّل" width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#1d9bf0"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
async function custLoad(){
 const [a,b]=await Promise.all([sb.rpc("admin_customers"),sb.rpc("admin_accounts")]);
 if(a.error)throw a.error;
 const rows=(a.data||[]).map(r=>({...r,key:r.phone}));const have=new Set(rows.map(r=>r.user_id).filter(Boolean));
 (b.data||[]).forEach(x=>{if(!have.has(x.user_id))rows.push({key:"u:"+x.user_id,phone:x.phone||"",name:x.name||x.email,phone2:x.phone2,email:x.email,address:x.address,governorate:x.governorate,orders:0,total_spent:0,last_order:x.created_at,user_id:x.user_id,registered:true,balance:x.balance,items:[]})});
 custData=rows}
V.customers=async()=>{
 $("view").innerHTML='<div class="box skel"></div><div class="box skel"></div>';
 try{await custLoad()}catch(e){$("view").innerHTML='<div class="box"><p class="msg">تعذر تحميل العملاء: '+esc(e.message||e)+'</p></div>';return}
 custDraw()};
function custOrders(c){return D.orders.filter(o=>(c.user_id&&o.user_id===c.user_id)||(c.phone&&normPh(o.phone)===normPh(c.phone)))}
async function custDraw(){
 custOpen=subKey?decK(String(subKey).split("/")[0]):"";
 const all=custData||[],q=custQ.trim().toLowerCase(),qd=q.replace(/\D/g,"");
 const list=all.filter(c=>(custF==="all"||(custF==="reg"?c.registered:!c.registered))&&(!q||(c.name||"").toLowerCase().includes(q)||(c.email||"").toLowerCase().includes(q)||(qd&&String(c.phone||"").includes(qd))));
 const reg=all.filter(c=>c.registered).length,tot=all.reduce((a,c)=>a+Number(c.total_spent||0),0);
 const shown=list.slice(0,200);
 const CH=[["all","الكل",all.length],["reg","مسجّلين",reg],["guest","زوار",all.length-reg]];
 if(custOpen){const _c=all.find(x=>x.key===custOpen);
  if(_c){
   if(_c.user_id&&!custLed[_c.user_id]){try{const {data}=await sb.rpc("admin_wallet_ledger",{p_user:_c.user_id});custLed[_c.user_id]=data||[]}catch(e){}}
   const _oid=String(subKey).split("/").slice(1).join("/");
   const _o=_oid?D.orders.find(y=>y.id===_oid):null;
   if(_o){
    $("view").innerHTML=`<div class="set-wrap"><div class="set-head"><div class="set-title"><h2>طلب #${esc(_o.order_no)}</h2><p class="hint">${esc(_c.name||"")} · ${dtm(_o.order_date)}</p></div><button id="cback" class="gray set-back">رجوع لملف العميل</button></div>${invHTML(_o)}</div>`;
    $("cback").onclick=()=>{go("customers",encK(_c.key))};
    return;
   }
   $("view").innerHTML=`<div class="set-wrap"><div class="set-head"><div class="set-title"><h2>${esc(_c.name||"عميل")}</h2><p class="hint">${esc(_c.phone||"")} · ${_c.registered?"حساب مسجّل":"زائر"}</p></div><button id="cback" class="gray set-back">رجوع</button></div><div class="box cust-file">${custDetail(_c)}</div></div>`;
   document.querySelectorAll("#view [data-oc]").forEach(b=>b.onclick=()=>{go("customers",encK(_c.key)+"/"+b.dataset.oc)});
   const _fi=$("view").querySelector(".cust-file .oact");if(_fi&&_fi.firstElementChild)_fi.firstElementChild.remove();
   $("cback").onclick=()=>{custOpen="";go("customers")};
  }else{custOpen=null}
 }
 if(!custOpen){
 $("view").innerHTML=`<div class="box"><div class="stat"><div>كل العملاء<b>${all.length}</b></div><div>مسجّلين (شارة زرقا)<b>${reg}</b></div><div>زوار<b>${all.length-reg}</b></div></div>
 <p class="hint" style="margin:10px 0 0">كل مشتري بيتضاف تلقائي من أول طلب (بدون تكرار حسب رقم الموبايل). الشارة الزرقا للي عمل حساب أو سجّل دخول من الموقع. إجمالي مشترياتهم: ${fmt(tot)} جنيه.</p></div>
 <div class="box"><div class="stbar"><input id="cq" placeholder="بحث بالاسم أو الموبايل أو الإيميل" value="${esc(custQ)}"><div class="stchips">${CH.map(c=>`<button class="stchip${custF===c[0]?" on":""}" type="button" data-cf="${c[0]}">${c[1]} <span class="cn">${c[2]}</span></button>`).join("")}<button class="sm gray" id="ccsv" type="button" style="width:auto;padding:7px 14px;border-radius:999px">تصدير CSV</button></div></div>
 <div class="stsum"><span>نتايج البحث <b>${list.length}</b></span><span>معروض على الشاشة <b>${shown.length}</b>${list.length>shown.length?" من <b>"+list.length+"</b>":""}</span></div>
 <div class="stwrap"><table class="stbl ctbl"><thead><tr><th>العميل</th><th>الموبايل</th><th>الطلبات</th><th>إجمالي الشراء</th><th>آخر طلب</th><th></th></tr></thead><tbody>
 ${shown.length?shown.map(c=>`<tr data-cr="${esc(c.key)}"><td class="sc-name"><b>${esc(c.name||"بدون اسم")} ${c.registered?VBADGE:""}</b>${c.email?`<span class="sku">${esc(c.email)}</span>`:""}</td><td class="cc-ph" dir="ltr">${esc(c.phone||"—")}</td><td class="cc-n">${c.orders}</td><td class="cc-n"><b>${fmt(c.total_spent)}</b></td><td class="cc-d">${c.last_order?dmy(c.last_order):"—"}</td><td class="sc-act"><button class="sm${custOpen===c.key?"":" gray"}" data-c="${esc(c.key)}" type="button">${custOpen===c.key?"إخفاء":"التفاصيل"}</button></td></tr>${custOpen===c.key?`<tr class="cdetail"><td colspan="6">${custDetail(c)}</td></tr>`:""}`).join(""):`<tr class="sempty"><td colspan="6">مفيش عملاء مطابقين للبحث أو الفلتر.</td></tr>`}
 </tbody></table></div>${list.length>shown.length?"<p class='hint'>أول 200 نتيجة، استخدم البحث.</p>":""}</div>`;
 $("cq").oninput=()=>{custQ=$("cq").value;const p=$("cq").selectionStart;custDraw();$("cq").focus();$("cq").setSelectionRange(p,p)};
 document.querySelectorAll("#view [data-cf]").forEach(b=>b.onclick=()=>{custF=b.dataset.cf;custDraw()});
 }
 document.querySelectorAll("#view [data-c]").forEach(b=>b.onclick=()=>{go("customers",encK(b.dataset.c))});
 document.querySelectorAll("#view [data-wa]").forEach(b=>b.onclick=async()=>{const c=custData.find(x=>x.key===custOpen),amt=Number($("wamt").value),note=$("wnote").value.trim(),sign=b.dataset.wa==="add"?1:-1;if(!(amt>0))return flash("wmsg","اكتب مبلغ صحيح");if(!await uiConfirm((sign>0?"شحن ":"خصم ")+fmt(amt)+" جنيه "+(sign>0?"في":"من")+" محفظة "+(c.name||c.email)+"؟"))return;b.disabled=true;const {data,error}=await sb.rpc("admin_wallet_adjust",{p_user:c.user_id,p_amount:sign*amt,p_kind:sign>0?"topup":"adjust",p_note:note||(sign>0?"شحن من المتجر":"خصم من المتجر")});b.disabled=false;if(error)return flash("wmsg",error.message);c.balance=data.balance;const l=await sb.rpc("admin_wallet_ledger",{p_user:c.user_id});custLed[c.user_id]=l.data||[];custDraw();flash("wmsg","تم",true)});
 $("ccsv").onclick=()=>csv("customers-"+today()+".csv",[["الاسم","الموبايل","موبايل 2","الإيميل","المحافظة","العنوان","مسجّل","عدد الطلبات","إجمالي الشراء","رصيد الحساب / قسيمة الشراء"]].concat(list.map(c=>[c.name,c.phone,c.phone2||"",c.email||"",c.governorate||"",c.address||"",c.registered?"نعم":"لا",c.orders,c.total_spent,c.balance==null?"":c.balance])));
}

function invHTML(x){
 const s=stOf(x.status_id)||{},all=x.order_items||[],its=all.filter(i=>Number(i.unit_price)>=0),disc=all.filter(i=>Number(i.unit_price)<0);
 const n=its.reduce((a,i)=>a+Number(i.qty),0),sub=its.reduce((a,i)=>a+Number(i.qty)*Number(i.unit_price),0);
 const discV=disc.reduce((a,i)=>a+Number(i.qty)*Number(i.unit_price),0),base=sub+discV;
 const _t=Number(x.total||0),_sh0=Number(x.shipping_cost||0);
 const ship=_sh0>0?_sh0:Math.max(0,_t-base);
 const gap=Math.round((_t-(base+ship))*100)/100;
 return `<div class="box inv"><div class="inv-h"><div><b>طلب #${esc(x.order_no)}</b><div class="hint">${dtm(x.order_date)}</div></div><span class="stb" style="background:${esc(s.color||"#6b7280")}">${esc(s.name||"")}</span></div>
 <div class="inv-items">${its.map(i=>`<div class="inv-l">${imgOf(i)?`<img src="${esc(imgOf(i))}" alt="" loading="lazy">`:`<span class="noimg"></span>`}<div class="inv-n">${esc(i.product_name)}</div><div class="inv-q" dir="ltr">×${esc(i.qty)}</div><div class="inv-p">${fmt(i.unit_price)} ج</div><div class="inv-t">${fmt(Number(i.qty)*Number(i.unit_price))} ج</div></div>`).join("")}</div>
 ${disc.map(i=>`<div class="inv-kv"><span>${esc(i.product_name)}</span><b>${fmt(Number(i.qty)*Number(i.unit_price))} جنيه</b></div>`).join("")}
 <div class="inv-kv"><span>عدد القطع</span><b>${n}</b></div>
 <div class="inv-kv"><span>المجموع الجزئي</span><b>${fmt(sub)} جنيه</b></div>
 <div class="inv-kv"><span>الشحن</span><b>${fmt(ship)} جنيه</b></div>
 ${gap?`<div class="inv-kv"><span>فرق مسجل في الطلب</span><b>${fmt(gap)} جنيه</b></div>`:""}
 <div class="inv-kv tot"><span>الإجمالي</span><b>${fmt(x.total)} جنيه</b></div>
 <div class="inv-kv"><span>طريقة الدفع</span><b>${esc(x.payment_method||"الدفع عند الاستلام")}</b></div>
 <div class="inv-kv"><span>حالة الطلب</span><b>${esc(s.name||"-")}</b></div>
 ${x.carrier?`<div class="inv-kv"><span>شركة الشحن</span><b>${esc(x.carrier)}</b></div>`:""}
 <div class="inv-kv"><span>العنوان</span><b>${esc([x.governorate,x.address].filter(Boolean).join(" - ")||"-")}</b></div>
 </div>`}
function custDetail(c){
 const os=custOrders(c),led=custLed[c.user_id]||[],K2={topup:"شحن",refund:"استرجاع",adjust:"تعديل",spend:"دفع طلب"};
 return `<div class="oact" style="flex-direction:column;align-items:stretch;gap:8px">
 <div><b>${esc(c.name||"")}</b> ${c.registered?VBADGE+" حساب مسجّل":"زائر (من غير حساب)"}</div>
 <div>الموبايل: <span dir="ltr">${esc(c.phone||"-")}</span>${c.phone2&&String(c.phone2)!==String(c.phone||"")?` | موبايل تاني: <span dir="ltr">${esc(c.phone2)}</span>`:""}</div>
 <div>الإيميل: <span dir="ltr">${esc(c.email||"-")}</span></div><div>العنوان: ${esc([c.governorate,c.address].filter(Boolean).join(" - ")||"-")}</div>
 <div>عدد الطلبات: <b>${c.orders}</b> | إجمالي الشراء: <b>${fmt(c.total_spent)} جنيه</b></div>
 <div><b>طلبات العميل (${os.length})</b></div>${os.length?os.map(o=>`<button class="invrow" data-oc="${esc(o.id)}" type="button"><span class="ir-d">${dtm(o.order_date)}</span><span class="ir-n">طلب #${esc(o.order_no)}</span><span class="ir-t">${fmt(o.total)} ج</span></button>`).join(""):"<div>مفيش طلبات</div>"}
 ${c.registered?`<div class="box" style="margin:6px 0"><b>اللي العميل شايفه في حسابه</b><div>رصيد الحساب / قسيمة الشراء: <b>${fmt(c.balance)} جنيه</b></div>
 <div class="row"><input id="wamt" type="number" inputmode="decimal" placeholder="المبلغ"><input id="wnote" placeholder="ملاحظة (اختياري)"></div>
 <div class="row"><button class="sm" data-wa="add" type="button">شحن رصيد الحساب</button><button class="sm gray" data-wa="sub" type="button">خصم من المحفظة</button></div><p id="wmsg" class="msg"></p>
 <div><b>سجل رصيد الحساب:</b></div>${led.length?led.map(x=>`<div class="ord">${esc(K2[x.kind]||x.kind)}${x.order_no?" #"+x.order_no:""} : <b style="color:${Number(x.amount)<0?"#c0392b":"#15803d"}">${Number(x.amount)>0?"+":""}${fmt(x.amount)}</b> - ${dmy(x.at)}${x.note?" - "+esc(x.note):""}${x.by?" (بواسطة "+esc(x.by)+")":""}</div>`).join(""):"<div>مفيش حركات</div>"}</div>`:""}</div>`}

/* ---------- abandoned checkouts ---------- */
V.abandoned=async()=>{
 $("view").innerHTML='<div class="box skel"></div><div class="box skel"></div>';
 const {data,error}=await sb.from("abandoned_checkouts").select("*").order("updated_at",{ascending:false}).limit(500);
 if(error){$("view").innerHTML=`<div class="box msg">تعذر التحميل: ${esc(error.message)}</div>`;return}
 const byPh=new Map();D.orders.forEach(o=>{const k=normPh(o.phone);(byPh.get(k)||byPh.set(k,[]).get(k)).push(o)});
 const rows=data.map(a=>{const k=normPh(a.phone),done=(byPh.get(k)||[]).some(o=>o.created_at>=a.created_at);return {...a,done,mins:Math.round((Date.now()-new Date(a.updated_at))/60000)}});
 const open=rows.filter(r=>!r.done),wait=r=>r.mins<30;
 const ago=m=>m<60?m+" دقيقة":m<1440?Math.round(m/60)+" ساعة":Math.round(m/1440)+" يوم";
 const wa=r=>{const p="2"+String(r.phone).replace(/^0/,"");const t=`أهلاً ${r.name||""}، لاحظنا إنك بدأت طلب من مطبخي بالجملة ومكملتوش. تحب نساعدك تكمله؟`;return "https://wa.me/"+p+"?text="+encodeURIComponent(t)};
 const itemsCell=r=>{const it=r.items||[];if(!it.length)return '<span class="aempty">—</span>';return '<div class="aitems">'+it.slice(0,4).map(i=>'<span>'+esc(i.name)+' <b>×'+esc(i.qty)+'</b></span>').join("")+(it.length>4?'<span class="amore">+'+(it.length-4)+' كمان</span>':"")+'</div>'};
 if(subKey){const _r=rows.find(x=>x.id===subKey);
  if(_r){
   const _it=_r.items||[];
   $("view").innerHTML=`<div class="set-wrap"><div class="set-head"><div class="set-title"><h2>${esc(_r.name||"بدون اسم")}</h2><p class="hint">${esc(_r.phone||"")} · ${_r.done?"اتأكد طلبها":"سلة متروكة"}</p></div><button id="aback" class="gray set-back">رجوع</button></div>
   <div class="box cust-file"><div class="oact" style="flex-direction:column;align-items:stretch;gap:8px">
     <div>الموبايل: <span dir="ltr">${esc(_r.phone||"-")}</span></div>
     <div>المحافظة: ${esc(_r.governorate||"-")}</div>
     ${_r.address?`<div>العنوان: ${esc(_r.address)}</div>`:""}
     <div>القيمة: <b>${fmt(_r.total)} جنيه</b></div>
     <div>بدأ السلة: ${dmy(_r.created_at)} · آخر تحديث: ${dmy(_r.updated_at)} (${ago(_r.mins)})</div>
     <div><b>المنتجات (${_it.length}):</b></div>
     ${_it.length?_it.map(i=>`<div class="ord">${esc(i.name)} × <b>${esc(i.qty)}</b>${i.price!=null?" - "+fmt(i.price)+" ج":""}</div>`).join(""):"<div>-</div>"}
   </div>
   <div class="row" style="margin-top:12px"><a class="sm wa" target="_blank" rel="noopener" href="${esc(wa(_r))}">واتساب</a> <button class="sm red" id="abdel" type="button">حذف السجل</button></div></div></div>`;
   $("aback").onclick=()=>go("abandoned");
   $("abdel").onclick=async()=>{if(!await uiConfirm("حذف السجل ده؟"))return;const {error}=await sb.from("abandoned_checkouts").delete().eq("id",_r.id);if(error)return uiToast(error.message);uiToast("اتحذف السجل",true);go("abandoned")};
   return;
  }
 }
 $("view").innerHTML=`<div class="box"><div class="sthd"><div><h3>السلات المتروكة</h3><p class="hint">بيتسجل الطلب هنا لما العميل يكتب رقم موبايل صحيح في صفحة إتمام الطلب ويسيبها من غير ما يؤكد. أي طلب اتأكد بنفس الرقم بعد كده بيتشال من القايمة تلقائيًا. الرسالة بتتبعت بضغطتك إنت على زر واتساب، مفيش رسايل أوتوماتيك.</p></div></div>
 <div class="stat"><div>سلات متروكة<b>${open.filter(r=>!wait(r)).length}</b></div><div>قيد الإتمام (أقل من 30 دقيقة)<b>${open.filter(wait).length}</b></div><div>قيمتها<b>${fmt(open.reduce((a,r)=>a+Number(r.total),0))}</b></div></div></div>
 <div class="box"><div class="stsum"><span>السلات المعروضة <b>${open.length}</b></span><span>إجمالي القيمة <b>${fmt(open.reduce((a,r)=>a+Number(r.total),0))} ج</b></span></div>
 ${open.length?`<div class="stwrap"><table class="stbl atbl"><thead><tr><th>العميل</th><th>الموبايل</th><th>المحافظة</th><th>المنتجات</th><th>القيمة</th><th>من</th><th></th></tr></thead><tbody>
 ${open.map(r=>`<tr data-abr="${esc(r.id)}"><td class="sc-name"><b>${esc(r.name||"بدون اسم")}</b></td><td class="cc-ph" dir="ltr">${esc(r.phone)}</td><td class="ab-gov">${esc(r.governorate||"—")}</td><td class="ab-items">${itemsCell(r)}</td><td class="ab-tot"><b>${fmt(r.total)}</b> <span class="ab-cur">ج</span></td><td class="ab-ago">${wait(r)?'<span class="stp" style="background:#EFF6FF;color:#1D4ED8">قيد الإتمام</span>':'<span class="stp" style="background:#F1F5F9;color:#475569">'+ago(r.mins)+'</span>'}</td><td class="sc-act"><a class="sm wa" target="_blank" rel="noopener" href="${esc(wa(r))}">واتساب</a> <button class="sm red" data-ab="${esc(r.id)}" type="button">حذف</button></td></tr>`).join("")}
 </tbody></table></div>`:'<p class="aempty-box">مفيش سلات متروكة دلوقتي.</p>'}
 ${rows.some(r=>r.done)?`<div class="atfoot"><button class="sm gray" id="abclean" type="button">مسح اللي اتأكدت طلباتها (${rows.filter(r=>r.done).length})</button></div>`:""}</div>`;
 document.querySelectorAll("#view tr[data-abr]").forEach(tr=>tr.onclick=(e)=>{if(e.target.closest("a,button"))return;go("abandoned",tr.getAttribute("data-abr"))});
 document.querySelectorAll("#view [data-ab]").forEach(b=>b.onclick=async()=>{if(!await uiConfirm("حذف السجل ده؟"))return;const {error}=await sb.from("abandoned_checkouts").delete().eq("id",b.dataset.ab);if(error)return uiToast(error.message);uiToast("اتحذف السجل",true);V.abandoned()});
 if($("abclean"))$("abclean").onclick=async()=>{if(!await uiConfirm("مسح كل السلات اللي اتأكدت طلباتها؟"))return;const ids=rows.filter(r=>r.done).map(r=>r.id);const {error}=await sb.from("abandoned_checkouts").delete().in("id",ids);if(error)return uiToast(error.message);uiToast("اتمسح "+ids.length+" سجل",true);V.abandoned()};
};

/* ---------- analytics ---------- */
let anDays=30;
V.analytics=async()=>{
 $("view").innerHTML='<div class="box skel"></div><div class="box skel"></div>';
 const {data:A,error}=await sb.rpc("admin_analytics",{p_days:anDays});
 if(error){$("view").innerHTML=`<div class="box msg">تعذر التحميل: ${esc(error.message)}</div>`;return}
 const since=new Date(Date.now()-anDays*864e5).toISOString(),ok=o=>(stOf(o.status_id)||{counts_in_profit:true}).counts_in_profit;
 const os=D.orders.filter(o=>o.created_at>=since&&o.source==="web"),all=D.orders.filter(o=>o.created_at>=since),oc=all.filter(ok);
 const pct=(a,b)=>b?Math.round(a/b*100)+"%":"-";
 const gv={};oc.forEach(o=>{const g=o.governorate||"غير محدد";gv[g]=gv[g]||{n:0,t:0};gv[g].n++;gv[g].t+=Number(o.total)||0});
 const gl=Object.entries(gv).sort((a,b)=>b[1].n-a[1].n),gmax=gl.length?gl[0][1].n:1;
 const out=D.products.filter(p=>p.in_stock===false),hidden=D.products.filter(p=>!p.active).length;
 const nameBySlug=new Map(D.products.map(p=>[p.slug,p.name]));
 const dmax=Math.max(1,...A.daily.map(d=>d.visitors));
 $("view").innerHTML=`<div class="box an-head"><div class="an-h"><h3>التحليلات</h3><details class="note" id="anote"><summary>إزاي بنحسب الأرقام؟</summary><p class="hint">الزيارات بتتسجل من أول ما التحليلات اشتغلت فقط، وبدون أي بيانات شخصية: معرّف عشوائي مجهول على جهاز الزائر وصفحة الزيارة. مفيش IP ولا اسم ولا موبايل. الزائر اللي بيشغّل "Do Not Track" مش بيتسجل. من 11/12/2026 الأرقام بعد استبعاد البوتات والمعاينات وكل زيارة من بره مصر، وإعادة تحميل نفس الصفحة من نفس الجهاز خلال 15 ثانية مش بتتحسب.</p></details></div><div class="an-sel"><label>الفترة</label><select id="and"><option value="7" ${anDays===7?"selected":""}>آخر 7 أيام</option><option value="30" ${anDays===30?"selected":""}>آخر 30 يوم</option><option value="90" ${anDays===90?"selected":""}>آخر 90 يوم</option></select></div></div>
 <div class="stat"><div>زوار مختلفين<b>${A.visitors}</b></div><div>جلسات<b>${A.sessions||0}</b></div><div>مشاهدات صفحات<b>${A.views}</b></div><div>طلبات<b>${all.length}</b></div><div>إجمالي المبيعات<b>${fmt(oc.reduce((a,o)=>a+Number(o.total||0),0))}</b></div></div></div>
 <div class="box"><div class="bh"><h3>قمع الشراء</h3><span class="bh-s">من الزيارة للطلب</span></div><div class="funnel">
 <div class="fr"><span class="fn">زاروا المتجر</span><span class="ft"><i style="width:100%"></i></span><b class="fv">${A.visitors}</b><span class="fp">—</span></div>
 <div class="fr"><span class="fn">أضافوا للسلة</span><span class="ft"><i style="width:${Math.max(2,Math.round((A.cart/(A.visitors||1))*100))}%"></i></span><b class="fv">${A.cart}</b><span class="fp">${pct(A.cart,A.visitors)}</span></div>
 <div class="fr"><span class="fn">بدأوا إتمام الطلب</span><span class="ft"><i style="width:${Math.max(2,Math.round((A.checkout/(A.visitors||1))*100))}%"></i></span><b class="fv">${A.checkout}</b><span class="fp">${pct(A.checkout,A.cart)}</span></div>
 <div class="fr"><span class="fn">أتموا الطلب (من الموقع)</span><span class="ft"><i style="width:${Math.max(2,Math.round((os.length/(A.visitors||1))*100))}%"></i></span><b class="fv">${os.length}</b><span class="fp"></span></div></div></div>
 <div class="box"><div class="bh"><h3>الزوار يوم بيوم</h3><span class="bh-s">زائر / مشاهدة</span></div>${A.daily.length?`<div class="blist">${A.daily.map(d=>`<div class="brow"><span class="bl" dir="ltr">${esc(d.d)}</span><span class="bt"><i style="width:${Math.max(2,Math.round(d.visitors/dmax*100))}%"></i></span><b class="bv">${d.visitors} / ${d.views}</b></div>`).join("")}</div>`:"<p class=\"empty\">لسه مفيش زيارات متسجلة.</p>"}</div>
 <div class="box"><h3>أكتر المنتجات مشاهدة</h3>${A.top.length?`<div class="blist">${A.top.map(t=>{const sl=decodeURIComponent(t.path.replace("/p/",""));return `<div class="brow"><span class="bl">${esc(nameBySlug.get(sl)||sl)}</span><span class="bt"><i style="width:${Math.max(2,Math.round(t.views/(A.top[0].views||1)*100))}%"></i></span><b class="bv">${t.views}</b></div>`}).join("")}</div>`:"<p class=\"empty\">لسه مفيش بيانات.</p>"}</div>
 <div class="box"><h3>الطلبات حسب المحافظة (غير الملغية)</h3>${gl.length?`<div class="blist">${gl.map(([g,v])=>`<div class="brow"><span class="bl">${esc(g)}</span><span class="bt"><i style="width:${Math.max(2,Math.round(v.n/gmax*100))}%"></i></span><b class="bv">${v.n} طلب · ${fmt(v.t)} جنيه</b></div>`).join("")}</div>`:"<p class=\"empty\">مفيش طلبات في الفترة دي.</p>"}</div>
 <div class="box"><div class="bh"><h3>المخزون</h3><span class="bh-s">حالة متوفر / نفذ</span></div><div class="mini"><div><span>نفذت الكمية</span><b>${out.length}</b></div><div><span>مخفية</span><b>${hidden}</b></div><div><span>إجمالي المنتجات</span><b>${D.products.length}</b></div></div><p class="hint">المخزون عندك حالة متوفر/نفذ مش كميات، عشان كده مفيش عدّاد كميات.</p>${out.length?`<div class="chips">${out.slice(0,40).map(p=>`<span class="chip">${esc(p.name)}</span>`).join("")}</div>`:""}</div>`;
 const _secs=[...$("view").querySelectorAll(".box")].filter(b=>!b.classList.contains("an-head"));
 const _names=_secs.map(b=>((b.querySelector("h3")||{}).textContent||"").trim());
 _secs.forEach((b,i)=>{b.dataset.an=String(i)});
 if(subKey!==""&&_secs[Number(subKey)]){
  {const n=$("anote");if(n)n.remove()}
  _secs.forEach((b,i)=>{if(i!==Number(subKey))b.remove()});
  [...$("view").querySelectorAll(".box")].forEach(b=>{if(b!==_secs[Number(subKey)])b.remove()});
  [...$("view").querySelectorAll(".stat,.rbar,.an-h,.hint")].forEach(b=>{if(!_secs[Number(subKey)].contains(b))b.remove()});
  $("view").insertAdjacentHTML("afterbegin",`<div class="set-head"><div class="set-title"><h2>${esc(_names[Number(subKey)]||"التحليلات")}</h2><p class="hint">قسم واحد من التحليلات</p></div><button id="anb" class="gray set-back">رجوع</button></div>`);
  $("anb").onclick=()=>go("analytics");
 }else{
  _secs.forEach((b,i)=>{
   [...b.children].forEach(c=>{if(c.tagName!=="H3"&&!c.classList.contains("bh"))c.style.display="none"});
   b.classList.add("an-row");
   b.onclick=(e)=>{if(e.target.closest("a,button,input,select"))return;go("analytics",String(i))};
  });
 }
 $("and").onchange=()=>{anDays=+$("and").value;V.analytics()};
};


/* ---------- visits (live + sources + countries) ---------- */
AREA.visits="reports";IC.visits=IC.analytics;
let vsDays=30,vsTimer=null;
V.visits=async()=>{
 clearInterval(vsTimer);
 $("view").innerHTML='<div class="box skel"></div><div class="box skel"></div>';
 const load=async()=>{const {data:A,error}=await sb.rpc("admin_visits",{p_days:vsDays});if(!window.PATHLBL){window.PATHLBL={};try{const [pp,cc]=await Promise.all([sb.from("products").select("slug,name"),sb.from("categories").select("slug,name")]);(pp.data||[]).forEach(x=>{if(x.slug)PATHLBL["/p/"+x.slug]=x.name});(cc.data||[]).forEach(x=>{if(x.slug)PATHLBL["/c/"+x.slug]=x.name})}catch(e){}};if(error){$("view").innerHTML=`<div class="box msg">تعذر التحميل: ${esc(error.message)}</div>`;return null}return A};
 const SRC={facebook:"فيسبوك",instagram:"إنستجرام",tiktok:"تيك توك",google:"جوجل",direct:"مباشر",whatsapp:"واتساب",other:"مواقع أخرى"};
 let cn;try{cn=new Intl.DisplayNames(["ar"],{type:"region"})}catch(e){cn=null}
 const cname=c=>c&&c!=="??"?(cn?cn.of(c):c):"غير معروف";
 const FIX={"/":"الصفحة الرئيسية","/products":"كل المنتجات","/wholesale":"طلب جملة","/track":"تتبع الطلب","/contact":"اتصل بنا","/cart":"السلة"};const dec=s=>{let o=String(s);const td=(typeof TextDecoder!=="undefined")?new TextDecoder("utf-8"):null;for(let k=0;k<3;k++){if(o.indexOf("%")<0)break;let out="",i=0;while(i<o.length){const c=o.charAt(i);if(c==="%"&&/^[0-9A-Fa-f]{2}$/.test(o.substr(i+1,2))){const bytes=[];let j=i;while(j<o.length&&o.charAt(j)==="%"&&/^[0-9A-Fa-f]{2}$/.test(o.substr(j+1,2))){bytes.push(parseInt(o.substr(j+1,2),16));j+=3}try{out+=td?td.decode(new Uint8Array(bytes)):String.fromCharCode.apply(null,bytes)}catch(_){out+=o.slice(i,j)}i=j}else{out+=c;i++}}if(out===o)break;o=out}return o};const plabel=p=>{p=String(p||"/");if(p.length>1)p=p.replace(/\/+$/,"");const d=dec(p);if(FIX[d])return FIX[d];if(PATHLBL[d])return PATHLBL[d];if(d.indexOf("/legal/")===0)return "صفحة سياسات";if(d.indexOf("/lp/")===0)return "صفحة هبوط: "+d.slice(4).replace(/-/g," ");const tidy=t=>dec(String(t||"")).replace(/\uFFFD/g,"").replace(/[^\u0600-\u06FF0-9A-Za-z \-]/g," ").replace(/\s+/g," ").trim();const catByPath=t=>{const c=tidy(t);const list=(D.cats||[]).filter(x=>x.slug).map(x=>({n:x.name,k:tidy(x.slug)}));const pre=v=>v.slice(0,Math.min(v.length,14));const hit=list.find(x=>c.length>=6&&(x.k.indexOf(pre(c))===0||c.indexOf(pre(x.k))===0));return hit?hit.n:c.replace(/-/g," ")};if(d.indexOf("/c/")===0)return "قسم: "+catByPath(d.slice(3));if(d.indexOf("/p/")===0)return "منتج: "+tidy(d.slice(3).replace(/-/g," "));return d};const pathAgg=a=>{const m={};(a||[]).forEach(x=>{const l=plabel(x.k);m[l]=(m[l]||0)+x.v});return Object.keys(m).map(k=>({k,v:m[k]})).sort((x,y)=>y.v-x.v).slice(0,30)};const bars=(a,f)=>{const m=Math.max(1,...a.map(x=>x.v));return a.length?`<div class="blist">${a.map(x=>`<div class="brow"><span class="bl">${esc(f?f(x.k):x.k)}</span><span class="bt"><i style="width:${Math.max(2,Math.round(x.v/m*100))}%"></i></span><b class="bv">${x.v}</b></div>`).join("")}</div>`:"<p class=\"empty\">لسه مفيش بيانات</p>"};
 const draw=A=>{
  if(tab!=="visits")return clearInterval(vsTimer);
  $("view").innerHTML=`<div class="box"><div class="row"><label>الفترة</label><select id="vsd"><option value="1" ${vsDays===1?"selected":""}>اليوم</option><option value="7" ${vsDays===7?"selected":""}>آخر 7 أيام</option><option value="30" ${vsDays===30?"selected":""}>آخر 30 يوم</option><option value="90" ${vsDays===90?"selected":""}>آخر 90 يوم</option></select></div>
  <div class="stat"><div>متصفحين الآن<b>${A.now}</b></div><div>زوار فريدين<b>${A.visitors}</b></div><div>جلسات<b>${A.sessions||0}</b></div><div>مرات فتح الصفحات<b>${A.views}</b></div></div>
  <details class="note" id="vsnote"><summary>إزاي بنحسب الأرقام؟</summary><p class="hint">الزائر بيتحسب مرة واحدة حتى لو دخل أكتر من مرة (بمعرّف عشوائي مجهول على جهازه). البوتات والفحص الآلي والزيارات من بره مصر والمعاينات مستبعدة من 11/12/2026. الزائر الفريد = جهاز واحد بيتحسب مرة واحدة في الفترة، والجلسة = زيارة منفصلة لنفس الجهاز، والصفحات = كل فتح صفحة. المصدر والدولة والمنطقة بتتسجل من بعد تشغيل التحديث ده فقط. المنطقة تقريبية حسب شبكة الزائر، ومش دايما دقيقة (شبكات الموبايل ممكن تظهر في مدينة غير مدينته).</p></details></div>
  <div class="box ${A.now_list.length?"":"compact"}"><div class="bh"><h3>المتصفحين الآن</h3><span class="bh-s">آخر 5 دقايق</span></div>${A.now_list.length?`<div class="blist">${A.now_list.map(x=>`<div class="brow"><span class="bl">${esc(plabel(x.path))}</span><span class="bt"><i style="width:100%"></i></span><b class="bv">${esc(SRC[x.src]||x.src||"غير معروف")} · ${esc(cname(x.country))}${x.region?" · "+esc(x.region):""}</b></div>`).join("")}</div>`:"<p class=\"empty\">مفيش حد دلوقتي</p>"}</div>
  <div class="box"><div class="bh"><h3>جايين منين</h3><span class="bh-s">زوار فريدين</span></div>${bars(A.sources,k=>SRC[k]||k)}<p class="hint">${A.with_source} من ${A.visitors} زائر عندهم مصدر مسجل.</p></div>
  <div class="box"><div class="bh"><h3>الدولة</h3><span class="bh-s">زوار فريدين</span></div>${bars(A.countries,cname)}</div>
  <div class="box"><div class="bh"><h3>المنطقة داخل مصر</h3><span class="bh-s">تقريبي حسب الشبكة</span></div>${bars(A.regions)}</div>
  <div class="box"><div class="bh"><h3>أكتر الصفحات زيارة</h3><span class="bh-s">مرات الفتح</span></div>${bars(pathAgg(A.paths))}</div>`;
 const _secs=[...$("view").querySelectorAll(".box")].filter(b=>!b.querySelector("#vsd")&&!b.classList.contains("skel"));
 const _names=_secs.map(b=>((b.querySelector("h3")||{}).textContent||"").trim());
 _secs.forEach((b,i)=>{b.dataset.vs=String(i)});
 if(subKey!==""&&_secs[Number(subKey)]){
  {const n=$("vsnote");if(n)n.remove()}
  _secs.forEach((b,i)=>{if(i!==Number(subKey))b.remove()});
  [...$("view").querySelectorAll(".box")].forEach(b=>{if(b!==_secs[Number(subKey)])b.remove()});
  [...$("view").querySelectorAll(".stat,.rbar,.an-h,.hint")].forEach(b=>{if(!_secs[Number(subKey)].contains(b))b.remove()});
  $("view").insertAdjacentHTML("afterbegin",`<div class="set-head"><div class="set-title"><h2>${esc(_names[Number(subKey)]||"الزيارات")}</h2><p class="hint">قسم واحد من الزيارات</p></div><button id="vsb" class="gray set-back">رجوع</button></div>`);
  $("vsb").onclick=()=>go("visits");
 }else{
  _secs.forEach((b,i)=>{
   [...b.children].forEach(c=>{if(c.tagName!=="H3"&&!c.classList.contains("bh"))c.style.display="none"});
   b.classList.add("an-row");
   b.onclick=(e)=>{if(e.target.closest("a,button,input,select"))return;go("visits",String(i))};
  });
 }
  $("vsd").onchange=()=>{vsDays=+$("vsd").value;V.visits()};
 };
 const A0=await load();if(!A0)return;draw(A0);
 vsTimer=setInterval(async()=>{if(tab!=="visits")return clearInterval(vsTimer);const A=await load();if(A)draw(A)},20000);
};

/* ---------- legal pages ---------- */
const LEGAL_T={"privacy": "# سياسة الخصوصية\n\nبنحترم خصوصيتك. الصفحة دي بتشرح إيه البيانات اللي بنسجلها وبنستخدمها ليه.\n\n# البيانات اللي بنجمعها\n\nلما تعمل طلب: الاسم، رقم الموبايل، العنوان والمحافظة، وملاحظاتك على الطلب. ولو دفعت بتحويل بنستلم صورة إيصال التحويل اللي بترفعها.\n\n# حفظ بيانات الطلب قبل التأكيد (السلات المتروكة)\n\nبمجرد ما تكتب اسمك ورقم موبايلك في صفحة إتمام الطلب، بنحتفظ بالاسم والموبايل والمنتجات اللي في سلتك حتى لو ما أكدتش الطلب، عشان نقدر نتواصل معاك لو حصلت مشكلة أثناء الطلب. لو عايز تمسح بياناتك دي، كلمنا وهنمسحها.\n\n# تسجيل الزيارات\n\nبنسجل زيارات الموقع بشكل مجهول: معرّف عشوائي بيتخزّن على جهازك وصفحة الزيارة فقط، من غير اسم ولا رقم موبايل ولا عنوان IP. الغرض إننا نعرف إيه المنتجات الأكتر مشاهدة ونحسّن المتجر. لو متصفحك مفعّل خاصية \"Do Not Track\" مش بنسجّل زيارتك. البيانات دي بتتمسح تلقائيا بعد 120 يوم.\n\n# استخدام البيانات\n\nبنستخدم بياناتك لتجهيز طلبك وشحنه، وللتواصل معاك بخصوصه، ولمتابعة حالته. مش بنبيع بياناتك لأي حد. بنشاركها بس مع شركة الشحن بالقدر اللازم لتوصيل طلبك.\n\n# ملفات تعريف الارتباط والتخزين المحلي\n\nالموقع بيحفظ على جهازك سلة المشتريات والمعرّف المجهول المذكور فوق. [[لو بتستخدم بيكسل إعلانات (ميتا / تيك توك / جوجل) اذكر ده هنا، ولو مش بتستخدم امسح الجملة دي]]\n\n# حقوقك والتواصل\n\nتقدر تطلب تعديل أو مسح بياناتك في أي وقت عن طريق: [[اكتب رقم الواتساب أو الإيميل اللي هتستقبل عليه الطلبات]]\n\nآخر تحديث: [[اكتب التاريخ]]", "terms": "# الشروط والأحكام\n\nباستخدامك للموقع وإتمام طلب منه، أنت موافق على الشروط دي.\n\n# الطلبات\n\nالطلب بيتأكد بعد مراجعته من المتجر. ممكن نتواصل معاك على رقم الموبايل لتأكيد التفاصيل. بنحتفظ بحق إلغاء الطلب لو المنتج مش متاح أو لو فيه خطأ واضح في السعر أو البيانات، وبنبلّغك بذلك.\n\n# الأسعار\n\nالأسعار بالجنيه المصري. رسوم الشحن بتظهر في صفحة إتمام الطلب حسب المحافظة قبل ما تأكد.\n\n# الدفع\n\nطرق الدفع المتاحة بتظهر في صفحة إتمام الطلب (الدفع عند الاستلام أو التحويل على الأرقام المعروضة). في حالة التحويل، الطلب بيفضل \"بانتظار تأكيد الدفع\" لحد ما المتجر يراجع إيصال التحويل ويأكده.\n\n# الاسترجاع والشحن\n\nتفاصيل الاسترجاع والاستبدال والشحن موجودة في صفحاتها الخاصة بالمتجر.\n\n# بيانات المتجر\n\nاسم المتجر / النشاط: [[اكتب الاسم القانوني للمتجر أو النشاط]]\nوسيلة التواصل: [[اكتب رقم الواتساب أو الإيميل]]\n\n# تعديل الشروط\n\nممكن نعدّل الشروط دي، والنسخة المنشورة على الموقع هي المعمول بها.\n\nآخر تحديث: [[اكتب التاريخ]]", "refund": "# سياسة الاسترجاع والاستبدال\n\n# مدة الاسترجاع\n\nتقدر تطلب استرجاع أو استبدال خلال [[اكتب عدد الأيام]] من استلام الطلب.\n\n# شروط الاسترجاع\n\n[[اكتب حالة المنتج المقبولة للاسترجاع: مثلا غير مستخدم وفي عبوته الأصلية. واكتب أي منتجات مستثناة من الاسترجاع]]\n\n# لو المنتج وصلك بعيب أو غلط\n\n[[اكتب إزاي العميل يبلّغك، وهل المتجر بيتحمل مصاريف الشحن في الحالة دي]]\n\n# طريقة طلب الاسترجاع\n\nكلمنا على [[اكتب رقم الواتساب أو الإيميل]] واكتب رقم الطلب وسبب الاسترجاع.\n\n# رد المبلغ\n\n[[اكتب طريقة ومدة رد المبلغ، وهل مصاريف الشحن بتتردّ]]\n\nآخر تحديث: [[اكتب التاريخ]]", "shipping": "# سياسة الشحن والتوصيل\n\n# مناطق التوصيل\n\nبنوصّل لمحافظات مصر اللي بتظهر في صفحة إتمام الطلب. رسوم الشحن بتتحدد حسب المحافظة وبتظهر قبل ما تأكد طلبك.\n\n# مدة التوصيل\n\n[[اكتب المدة المتوقعة للتوصيل لكل منطقة (مثلا القاهرة والجيزة، باقي المحافظات)]]\n\n# تجهيز الطلب\n\n[[اكتب المدة اللي بيتجهز فيها الطلب قبل الشحن]]\n\n# تتبع الطلب\n\nتقدر تتابع حالة طلبك من صفحة \"تتبع طلبك\" برقم الطلب ورقم الموبايل.\n\n# الاستلام\n\n[[اكتب ملاحظات الاستلام: مثلا الاتصال بالعميل قبل الوصول، وإيه اللي بيحصل لو العميل مردّش]]\n\nآخر تحديث: [[اكتب التاريخ]]"};
const LEGAL_N={privacy:"سياسة الخصوصية",terms:"الشروط والأحكام",refund:"سياسة الاسترجاع والاستبدال",shipping:"سياسة الشحن والتوصيل"};
const lgFl=(e,t,ok)=>{e.textContent=t;e.className=ok?"ok":"msg"};
V.legal=()=>{
 $("view").innerHTML=`<div class="box lg-intro"><div class="bh"><h3>الصفحات القانونية</h3><span class="bh-s">${Object.keys(LEGAL_N).filter(k=>setting("legal_"+k+"_on","")==="1").length} منشورة من ${Object.keys(LEGAL_N).length}</span></div><p class="hint">دي مسودات جاهزة بتعدّلها بنفسك. الأماكن اللي بين [[ ]] لازم تتملّى بمعلوماتك الحقيقية (مدة الاسترجاع، مدد التوصيل، بيانات التواصل). الصفحة ما بتتنشرش ولا بتظهر في الفوتر غير لما تشيل كل علامات [[ ]] وتفعّل "نشر". استخدم سطر يبدأ بـ "# " للعنوان الفرعي، وسطر فاضي بين الفقرات.</p></div>`+Object.keys(LEGAL_N).map(k=>{
  const saved=setting("legal_"+k+"_text",""),on=setting("legal_"+k+"_on","")==="1",txt=saved||LEGAL_T[k];
  return `<div class="box lg-card" data-lg="${k}"><div class="lg-head"><div class="lg-t"><h3>${LEGAL_N[k]}</h3><span class="lg-badge ${on?"on":"off"}">${on?"منشورة":"غير منشورة"}</span></div><div class="lg-meta"><span>${txt.length} حرف</span>${on?`<a class="lg-open" href="/legal/${k}" target="_blank">فتح الصفحة ↗</a>`:""}</div></div>${saved?"":'<p class="hint">ده قالب مسودة، لسه ما اتحفظش.</p>'}<textarea class="lg-ed" rows="12">${esc(txt)}</textarea><div class="lg-foot"><label class="lg-on"><input type="checkbox" class="lgon" ${on?"checked":""}> نشر الصفحة (رابط /legal/${k} وتظهر في الفوتر)</label><span class="lg-actions"><button class="lgsave">حفظ</button> <button class="sm gray lgreset">رجّع القالب</button> <span class="lgm"></span></span></div></div>`}).join("");
 const _KS=Object.keys(LEGAL_N);
 if(subKey&&LEGAL_N[subKey]){
  const _in=$("view").querySelector(".lg-intro");if(_in)_in.remove();
  document.querySelectorAll("#view .lg-card").forEach(c=>{if(c.dataset.lg!==subKey)c.remove()});
  $("view").insertAdjacentHTML("afterbegin",`<div class="set-head"><div class="set-title"><h2>${LEGAL_N[subKey]}</h2><p class="hint">عدّل النص وانشره. الحفظ بيظهر للعملاء خلال 5 دقايق.</p></div><button id="lgb" class="gray set-back">رجوع</button></div>`);
  const _h3=$("view").querySelector(".lg-card .lg-head h3");if(_h3)_h3.style.display="none";
  $("lgb").onclick=()=>go("legal");
 }else{
  document.querySelectorAll("#view .lg-card").forEach(c=>{
   const hd=c.querySelector(".lg-head");if(!hd)return;
   hd.classList.add("lg-click");hd.title="افتح الصفحة";
   hd.onclick=(e)=>{if(e.target.closest("a"))return;go("legal",c.dataset.lg)};
   c.querySelectorAll(".lg-ed,.lg-foot,.lg-open").forEach(e=>e.remove());
  });
 }
 wire($("view"),".lgsave",b=>b.onclick=async()=>{
  const bx=b.closest("[data-lg]"),k=bx.dataset.lg,t=bx.querySelector("textarea").value.trim(),pub=bx.querySelector(".lgon").checked,m=bx.querySelector(".lgm");
  if(pub&&/\[\[/.test(t))return lgFl(m,"لسه فيه أماكن بين [[ ]] لازم تتملّى أو تتشال قبل النشر");
  if(pub&&!t)return lgFl(m,"اكتب نص الصفحة الأول");
  const rows=[{key:"legal_"+k+"_text",value:t},{key:"legal_"+k+"_on",value:pub?"1":"0"}];
  const {error}=await sb.from("settings").upsert(rows.map(r=>({...r,updated_at:new Date().toISOString()})),{onConflict:"key"});
  if(error)return lgFl(m,"خطأ: "+error.message);rows.forEach(r=>D.settings[r.key]=r.value);lgFl(m,"تم الحفظ (التغيير بيظهر للعملاء خلال 5 دقايق)",true)});
 wire($("view"),".lgreset",b=>b.onclick=async()=>{const bx=b.closest("[data-lg]");if(await uiConfirm("ترجّع القالب الأصلي في الخانة (مش هيتحفظ غير لما تدوس حفظ)؟"))bx.querySelector("textarea").value=LEGAL_T[bx.dataset.lg]});
};

IC.aisearch="<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z\"/><path d=\"M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z\"/></svg>";
V.aisearch=async()=>{
 const on=setting("ai_search_on","")==="1",wel=setting("ai_search_welcome",""),ex=(()=>{try{return JSON.parse(setting("ai_search_examples","[]"))}catch(e){return[]}})();
 $("view").innerHTML=`<div class="box"><div class="bh"><h3>البحث الذكي</h3><span class="bh-s">زرار جنب مربع البحث في المتجر</span></div><p class="hint">زرار "بحث ذكي" جنب مربع البحث في المتجر. بيفهم كلام العميل العادي ويرشح من منتجاتك الحقيقية بس، حسب الميزانية والمتاح. المنتجات الجديدة بتدخل البحث تلقائي من غير أي خطوة.</p>
 <div class="set-grid"><div class="fld wide"><label class="lg-on"><input type="checkbox" id="ais_on" ${on?"checked":""}> تشغيل البحث الذكي في المتجر</label></div><div class="fld wide"><label>جملة الترحيب</label><textarea id="ais_w" rows="2" maxlength="200">${esc(wel)}</textarea></div><div class="fld wide"><label>الأمثلة الجاهزة (مثال في كل سطر، حتى 16)</label><textarea id="ais_e" rows="8">${esc(ex.join("\n"))}</textarea></div></div>
 <div class="set-foot"><button id="ais_s">حفظ</button> <span id="ais_m" class="msg"></span></div></div>
 <div class="box"><h3>أكتر عمليات البحث (آخر 30 يوم)</h3><div id="ais_t" class="hint">جاري التحميل...</div></div>`;
 $("ais_s").onclick=async()=>{const exs=$("ais_e").value.split("\n").map(s=>s.trim()).filter(Boolean).slice(0,16);
  const rows=[{key:"ai_search_on",value:$("ais_on").checked?"1":"0"},{key:"ai_search_welcome",value:$("ais_w").value.trim()},{key:"ai_search_examples",value:JSON.stringify(exs)}];
  const {error}=await sb.from("settings").upsert(rows.map(r=>({...r,updated_at:new Date().toISOString()})),{onConflict:"key"});
  if(error)return flash("ais_m","خطأ: "+error.message);rows.forEach(r=>D.settings[r.key]=r.value);flash("ais_m","تم الحفظ (بيظهر للعملاء خلال 5 دقايق)",true)};
 const {data,error}=await sb.rpc("ai_search_top",{p_days:30});
 if(error){$("ais_t").textContent="خطأ: "+error.message;return}
 const t=data.top||[];
 $("ais_t").innerHTML=t.length?`<p>إجمالي العمليات: ${data.total}</p><table><tr><th>الكلمة</th><th>عدد المرات</th><th>متوسط النتايج</th><th>بدون نتايج</th></tr>${t.map(x=>`<tr><td>${esc(x.q)}</td><td>${x.n}</td><td>${x.avg_results}</td><td>${x.zero}</td></tr>`).join("")}</table>`:"لسه مفيش عمليات بحث ذكي من العملاء.";
};

IC.stock='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>';
V.stock=async()=>{const v=$("view");v.innerHTML='<div class="box skel"></div>';
 let prods,sl;try{[prods,sl]=await Promise.all([fetchAll(()=>sb.from("products").select("id,name,sku").order("name")),sb.rpc("stock_list")]);if(sl.error)throw sl.error}catch(e){return v.innerHTML='<div class="box msg">'+esc(e.message||e)+'</div>'}
 const sm={};(sl.data||[]).forEach(r=>sm[r.id]=r);let thr=Number(setting("low_stock_threshold","5"))||5;
 const st=p=>{const s=sm[p.id];if(!s||s.qty==null)return"";return s.qty===0?"out":s.qty<=thr?"low":"ok"};
 const PILL={out:["نفد","#FEF2F2","#B91C1C"],low:["منخفض","#FFF7ED","#B45309"],ok:["متوفر","#ECFDF5","#047857"],"":["غير متتبع","#F1F5F9","#64748B"]};
 const FILTERS=[["","الجميع"],["tracked","المتتبَّعة"],["low","منخفض"],["out","نفد"]];
 let F="";
 const pill=k=>{const p=PILL[k]||PILL[""];return '<span class="stp" style="background:'+p[1]+';color:'+p[2]+'">'+p[0]+'</span>'};
 const draw=()=>{
  const q=($("stq").value||"").trim().toLowerCase();
  const rows=prods.filter(p=>(!q||(p.name||"").toLowerCase().includes(q)||(p.sku||"").toLowerCase().includes(q))&&(!F||(F==="tracked"?st(p)!=="":st(p)===F)));
  const cnt=prods.reduce((a,p)=>{const s=st(p);if(s)a.t++;if(s==="low")a.l++;if(s==="out")a.o++;return a},{t:0,l:0,o:0});
  const shownN=Math.min(rows.length,(typeof innerWidth!=="undefined"&&innerWidth<768?15:80));
  $("stc").innerHTML='<span>إجمالي المنتجات <b>'+prods.length+'</b></span><span>متتبَّع <b>'+cnt.t+'</b></span><span>منخفض <b style="color:#B45309">'+cnt.l+'</b></span><span>نفد <b style="color:#B91C1C">'+cnt.o+'</b></span><span>معروض على الشاشة <b>'+shownN+'</b>'+(rows.length>shownN?' من <b>'+rows.length+'</b>':'')+'</span>';
  v.querySelectorAll("[data-stf]").forEach(b=>b.classList.toggle("on",b.dataset.stf===F));
  const shown=rows.slice(0,shownN);
  $("stt").innerHTML='<table class="stbl"><thead><tr><th>المنتج</th><th>الكمية</th><th>إظهار «باقي X»</th><th>الحالة</th><th></th></tr></thead><tbody>'+
   (shown.length?shown.map(p=>{const s=sm[p.id]||{},k=st(p);return '<tr data-p="'+esc(p.id)+'"><td class="sc-name"><b>'+esc(p.name)+'</b>'+(p.sku?'<span class="sku">'+esc(p.sku)+'</span>':'')+'</td><td class="sc-qty"><input class="stqty" type="number" min="0" inputmode="numeric" value="'+(s.qty==null?"":s.qty)+'" placeholder="—"></td><td class="sc-show"><label class="sw"><input class="sts" type="checkbox" '+(s.show?"checked":"")+'><i></i></label></td><td class="sc-st">'+pill(k)+'</td><td class="sc-act"><button class="sm stsave" type="button">حفظ</button></td></tr>'}).join(""):'<tr class="sempty"><td colspan="5">مفيش منتجات مطابقة للبحث أو الفلتر.</td></tr>')+
   '</tbody></table>'+(rows.length>shown.length?'<p class="hint" style="padding:10px 12px;margin:0;border-top:1px solid #F1F5F9">معروض أول '+shownN+' من '+rows.length+'. ضيّق البحث.</p>':"");
  $("stt").querySelectorAll(".stsave").forEach(b=>b.onclick=async()=>{const tr=b.closest("tr"),id=tr.dataset.p,qv=tr.querySelector(".stqty").value.trim(),show=tr.querySelector(".sts").checked;const qty=qv===""?null:Math.floor(Number(qv));if(qty!==null&&(!isFinite(qty)||qty<0))return uiToast("كمية غير صحيحة",false);b.disabled=true;b.textContent="...";const {error}=await sb.rpc("stock_set",{p_id:id,p_qty:qty,p_show:show});b.disabled=false;b.textContent="حفظ";if(error)return uiToast("خطأ: "+error.message,false);sm[id]={id,qty,show};uiToast("اتحفظت الكمية",true);draw()});
 };
 v.innerHTML='<div class="box"><div class="sthd"><div><h3>المخزون</h3><p class="hint">الكمية بتنقص تلقائيًا مع كل طلب وبترجع لو الطلب اتلغى. الكمية الفاضية = غير متتبع. الطلب مش بيتمنع لو الكمية خلصت.</p></div><div class="stthr"><label>حد التنبيه</label><input id="stth" type="number" min="1" value="'+thr+'"><button id="stthb" class="sm" type="button">حفظ الحد</button></div></div></div>'+
 '<div class="box"><div class="stbar"><input id="stq" placeholder="ابحث باسم المنتج أو الكود"><div class="stchips">'+FILTERS.map(f=>'<button class="stchip" type="button" data-stf="'+f[0]+'">'+f[1]+'</button>').join("")+'</div></div><div class="stsum" id="stc"></div><div class="stwrap" id="stt"></div></div>';
 $("stq").oninput=draw;
 v.querySelectorAll("[data-stf]").forEach(b=>b.onclick=()=>{F=b.dataset.stf;draw()});
 $("stthb").onclick=async()=>{const n=Math.floor(Number($("stth").value));if(!(n>=1&&n<=100000))return uiToast("اكتب رقم بين 1 و100000",false);const {error}=await sb.from("settings").upsert([{key:"low_stock_threshold",value:String(n),updated_at:new Date().toISOString()}],{onConflict:"key"});if(error)return uiToast("خطأ: "+error.message,false);D.settings.low_stock_threshold=String(n);thr=n;uiToast("اتحفظ حد التنبيه: "+n,true);draw()};
 draw()};

IC.aimgr='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="16" height="12" rx="3"/><path d="M12 3v3M9 12h.01M15 12h.01M9 15h6"/></svg>';
V.aimgr=async()=>{const v=$("view");let hist=[];
 const chips=[["مبيعات","إيه ملخص المبيعات والطلبات؟"],["مخزون","إيه المنتجات اللي مخزونها قليل؟"],["تسعير","إيه ملخص الأسعار عندي وفيه حاجة تتراجع؟"],["عملاء","مين أكتر العملاء شراء؟"],["منتجات","إيه حالة الكتالوج والأقسام؟"]];
 v.innerHTML='<div class="box"><div class="bh"><h3>مدير المتجر الذكي</h3><span class="bh-s">بيجاوب من بيانات المتجر الحقيقية</span></div><p class="hint">اسأل عن المبيعات، المخزون، الأسعار، العملاء، والمنتجات. بيجاوب من بيانات المتجر الحقيقية بس. أي تغيير (سعر، كمية، إخفاء منتج) بيتعرض عليك الأول بالقيمة الحالية والجديدة والسبب وعدد المنتجات، ومش بيتنفذ غير بموافقتك، وبيتسجل ويتراجع عنه. الطلبات قليلة حاليا فالتحليلات محدودة.</p><div class="am-chips" id="am_c">'+chips.map(c=>'<button class="am-chip" type="button" data-q="'+esc(c[1])+'">'+esc(c[0])+'</button>').join("")+'</div><div id="am_l" class="am-list"></div><div class="am-bar"><input id="am_i" placeholder="اكتب سؤالك أو طلبك" maxlength="500"><button id="am_s" type="button">إرسال</button></div></div><div class="box"><div class="bh"><h3>سجل العمليات</h3><span class="bh-s">تنفيذ / رفض / تراجع</span></div><div id="am_log" class="hint">...</div></div>';
 const add=(who,html)=>{const d=document.createElement("div");d.className="am-msg "+(who==="u"?"am-u":"am-a");d.innerHTML=html;$("am_l").appendChild(d);$("am_l").scrollTop=1e6;return d};
 const loadLog=async()=>{const {data}=await sb.rpc("ai_mgr_log_list");const kn={question:"سؤال",apply:"تنفيذ",reject:"رفض",undo:"تراجع"};$("am_log").innerHTML=(data||[]).length?'<table><tr><th>الوقت</th><th>النوع</th><th>التفاصيل</th></tr>'+data.map(x=>'<tr><td>'+esc(new Date(x.t).toLocaleString("en-GB"))+'</td><td>'+esc(kn[x.k]||x.k)+'</td><td>'+esc(x.x)+'</td></tr>').join("")+'</table>':"لسه مفيش عمليات."};
 const ak={set_price:"تغيير السعر",set_stock:"تغيير الكمية",set_listed:"إظهار/إخفاء"};
 const send=async(t)=>{t=(t||"").trim();if(!t)return;$("am_i").value="";add("u",esc(t));const w=add("a","بيفكر...");$("am_s").disabled=true;let r;try{const {data,error}=await sb.rpc("ai_mgr_ask",{p_msg:t,p_hist:hist.slice(-6)});if(error)throw error;r=data}catch(e){w.textContent="خطأ: "+(e.message||e);$("am_s").disabled=false;return}
  hist.push({r:"u",t},{r:"a",t:r.answer||""});let h='<div style="white-space:pre-wrap">'+esc(r.answer||"")+'</div>';
  if(r.proposals&&r.proposals.length){h+='<div style="margin-top:10px;border-top:1px solid #e5ded8;padding-top:8px"><b>تغييرات مقترحة ('+r.proposals.length+' منتج). لسه ما اتنفذتش:</b><table><tr><th>المنتج</th><th>الإجراء</th><th>الحالي</th><th>الجديد</th><th>السبب</th></tr>'+r.proposals.map(p=>'<tr><td>'+esc(p.name)+'</td><td>'+esc(ak[p.action]||p.action)+'</td><td>'+esc(p.old||"")+'</td><td><b>'+esc(p.new)+'</b></td><td>'+esc(p.reason||"")+'</td></tr>').join("")+'</table><button class="sm" data-ap="'+esc(r.batch)+'" type="button">موافق، نفّذ</button> <button class="sm gray" data-rj="'+esc(r.batch)+'" type="button">رفض</button> <span class="am_m"></span></div>'}
  w.innerHTML=h;const m=w.querySelector(".am_m");const ap=w.querySelector("[data-ap]"),rj=w.querySelector("[data-rj]");
  if(ap){ap.onclick=async()=>{ap.disabled=rj.disabled=true;const {data,error}=await sb.rpc("ai_mgr_apply",{p_batch:r.batch});if(error){m.textContent="خطأ: "+error.message;return}m.innerHTML='تم تنفيذ '+data.applied+' تغيير. <button class="sm gray" type="button" id="am_u'+esc(String(r.batch).slice(0,6))+'">تراجع</button>';const u=m.querySelector("button");u.onclick=async()=>{u.disabled=true;const {data:d2,error:e2}=await sb.rpc("ai_mgr_undo",{p_batch:r.batch});m.textContent=e2?"خطأ: "+e2.message:"تم التراجع عن "+d2.undone;loadLog()};loadLog()};
   rj.onclick=async()=>{ap.disabled=rj.disabled=true;await sb.rpc("ai_mgr_reject",{p_batch:r.batch});m.textContent="اترفض";loadLog()}}
  $("am_s").disabled=false;loadLog()};
 $("am_s").onclick=()=>send($("am_i").value);$("am_i").onkeydown=e=>{if(e.key==="Enter")send($("am_i").value)};
 v.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>send(b.dataset.q));loadLog()};

IC.lpages='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>';
V.lpages=async()=>{const v=$("view");v.innerHTML='<div class="box skel"></div>';
 const {data:rows,error}=await sb.from("landing_pages").select("id,slug,title,published,updated_at").order("updated_at",{ascending:false});
 if(error){v.innerHTML='<div class="box">خطأ: '+esc(error.message)+'</div>';return}
 const L=(rows||[]);
 v.innerHTML='<div class="box"><div class="phead"><div><h3>صفحات الهبوط</h3><p class="ph-sub">صفحة عرض لمنتجات أو حملة بدون كود: بانر، نص، منتجات من المتجر، وزر. بتظهر على /lp/اسم-الصفحة بعد النشر (خلال 5 دقايق بسبب التخزين المؤقت).</p></div><button id="lp_new" type="button">صفحة جديدة</button></div></div><div class="box">'+
  (L.length?'<div class="scroll"><table class="stbl wtbl wlp"><thead><tr><th>الصفحة</th><th>الرابط</th><th>الحالة</th><th>إجراءات</th></tr></thead><tbody>'+
   L.map(r=>'<tr><td><b>'+esc(r.title)+'</b>'+(r.updated_at?'<div class="hint" dir="ltr">'+esc(new Date(r.updated_at).toLocaleDateString("en-GB"))+'</div>':'')+'</td><td dir="ltr"><span class="mono">/lp/'+esc(r.slug)+'</span></td><td><span class="pill" style="background:'+(r.published?"#16a34a":"#94A3B8")+'">'+(r.published?"منشورة":"مسودة")+'</span></td><td><div class="acts">'+
    '<button class="sm" data-e="'+r.id+'" type="button">تعديل</button>'+(r.published?'<a class="sm" target="_blank" href="/lp/'+esc(r.slug)+'">فتح</a>':'')+'<button class="sm red" data-d="'+r.id+'" type="button">حذف</button></div></td></tr>').join("")+
   '</tbody></table></div>':'<p class="hint">لسه مفيش صفحات.</p>')+'</div>';
 $("lp_new").onclick=()=>edit(null);
 v.querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>edit(b.dataset.e));
 v.querySelectorAll("[data-d]").forEach(b=>b.onclick=async()=>{if(!await uiConfirm("حذف الصفحة نهائيا؟"))return;const {error}=await sb.from("landing_pages").delete().eq("id",b.dataset.d);if(error)return uiToast(error.message);V.lpages()});
 async function edit(id){let pg={slug:"",title:"",seo_desc:"",blocks:[],published:false};
  if(id){const {data}=await sb.from("landing_pages").select("*").eq("id",id).single();if(data)pg=data}
  const names={};const ids=[...new Set(pg.blocks.filter(b=>b.t==="products").flatMap(b=>b.ids||[]))];
  if(ids.length){const {data}=await sb.from("products").select("id,name").in("id",ids);(data||[]).forEach(p=>names[p.id]=p.name)}
  const TN={hero:"بانر رئيسي",text:"نص",products:"منتجات",cta:"زر دعوة"};
  const fld=(i,k,l,ph,area)=>'<div class="fld'+(area?' wide':'')+'"><label>'+l+'</label>'+(area?'<textarea data-i="'+i+'" data-k="'+k+'" rows="4">'+esc(pg.blocks[i][k]||"")+'</textarea>':'<input data-i="'+i+'" data-k="'+k+'" value="'+esc(pg.blocks[i][k]||"")+'" placeholder="'+(ph||"")+'">')+'</div>';
  const draw=()=>{v.innerHTML='<div class="box"><div class="phead"><div><h3>'+(id?"تعديل الصفحة":"صفحة جديدة")+'</h3><p class="ph-sub">العنوان والرابط ووصف البحث، وبعدهم أقسام الصفحة بالترتيب.</p></div>'+(pg.published?'<span class="pill" style="background:#16a34a">منشورة</span>':'<span class="pill" style="background:#94A3B8">مسودة</span>')+'</div>'+
   '<div class="set-grid"><div class="fld"><label>العنوان</label><input id="lp_t" value="'+esc(pg.title)+'" maxlength="120"></div><div class="fld"><label>الرابط (حروف إنجليزي صغيرة وأرقام وشرطة)</label><input id="lp_s" dir="ltr" value="'+esc(pg.slug)+'" maxlength="60" placeholder="ramadan-offers"></div><div class="fld wide"><label>وصف للبحث (اختياري)</label><input id="lp_d" value="'+esc(pg.seo_desc||"")+'" maxlength="200"></div><div class="fld wide"><label class="tgl"><input type="checkbox" id="lp_p" '+(pg.published?"checked":"")+'> منشورة</label></div></div></div>'+
   (pg.blocks.length?pg.blocks.map((b,i)=>'<div class="box blk"><div class="blk-h"><span class="blk-n">'+(i+1)+'</span><b>'+TN[b.t]+'</b><div class="blk-a"><button class="sm gray" data-up="'+i+'" type="button">فوق</button><button class="sm gray" data-dn="'+i+'" type="button">تحت</button><button class="sm red" data-rm="'+i+'" type="button">حذف</button></div></div>'+
    '<div class="set-grid">'+(b.t==="hero"?fld(i,"title","العنوان")+fld(i,"sub","سطر فرعي")+fld(i,"btn","نص الزر")+fld(i,"link","رابط الزر (مثال /products أو /c/اسم-القسم)")+fld(i,"image","رابط صورة الخلفية (اختياري، https)","https://"):
     b.t==="text"?fld(i,"title","عنوان (اختياري)")+fld(i,"body","النص (سطر فاضي بين الفقرات)","",1):
     b.t==="cta"?fld(i,"title","النص")+fld(i,"btn","نص الزر")+fld(i,"link","رابط الزر"):
     fld(i,"title","عنوان القسم (اختياري)"))+'</div>'+
    (b.t==="products"?'<div class="pills">'+((b.ids||[]).map((x,j)=>'<span class="pill" style="background:#F1F5F9;color:#334155">'+esc(names[x]||x)+' <a href="#" data-pr="'+i+':'+j+'">×</a></span>').join("")||'<span class="hint">مفيش منتجات مضافة</span>')+'</div><div class="row"><input data-ps="'+i+'" placeholder="ابحث باسم المنتج للإضافة"><button class="sm" data-pb="'+i+'" type="button">بحث</button></div><div data-pres="'+i+'"></div>':"")+
    '</div>').join(""):'<div class="box"><p class="hint">مفيش أقسام لسه. ضيف أول قسم من تحت.</p></div>')+
   '<div class="box"><h4>إضافة قسم</h4><div class="row">'+Object.keys(TN).map(k=>'<button class="sm gray" data-add="'+k+'" type="button">+ '+TN[k]+'</button>').join(" ")+'</div></div><div class="box"><div class="savebar"><button id="lp_save" type="button">حفظ</button> <button class="gray" id="lp_back" type="button">رجوع</button> <span id="lp_m" class="msg"></span></div></div>';
   const sync=()=>{pg.title=$("lp_t").value;pg.slug=$("lp_s").value.trim();pg.seo_desc=$("lp_d").value;pg.published=$("lp_p").checked;v.querySelectorAll("[data-i]").forEach(el=>{pg.blocks[+el.dataset.i][el.dataset.k]=el.value})};
   v.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{sync();pg.blocks.push({t:b.dataset.add,ids:[]});draw()});
   v.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{sync();pg.blocks.splice(+b.dataset.rm,1);draw()});
   v.querySelectorAll("[data-up]").forEach(b=>b.onclick=()=>{sync();const i=+b.dataset.up;if(i>0){[pg.blocks[i-1],pg.blocks[i]]=[pg.blocks[i],pg.blocks[i-1]]}draw()});
   v.querySelectorAll("[data-dn]").forEach(b=>b.onclick=()=>{sync();const i=+b.dataset.dn;if(i<pg.blocks.length-1){[pg.blocks[i+1],pg.blocks[i]]=[pg.blocks[i],pg.blocks[i+1]]}draw()});
   v.querySelectorAll("[data-pr]").forEach(a=>a.onclick=e=>{e.preventDefault();sync();const [i,j]=a.dataset.pr.split(":").map(Number);pg.blocks[i].ids.splice(j,1);draw()});
   v.querySelectorAll("[data-pb]").forEach(b=>b.onclick=async()=>{sync();const i=+b.dataset.pb,q=v.querySelector('[data-ps="'+i+'"]').value.trim().replace(/[%,()]/g,"");if(q.length<2)return;const {data}=await sb.from("products").select("id,name,price").ilike("name","%"+q+"%").limit(10);const box=v.querySelector('[data-pres="'+i+'"]');box.innerHTML=(data||[]).map(p=>'<div class="row"><span style="flex:1">'+esc(p.name)+' ('+esc(p.price)+' ج)</span><button class="sm" data-pa="'+p.id+'" type="button">إضافة</button></div>').join("")||'<p class="hint">مفيش نتايج</p>';box.querySelectorAll("[data-pa]").forEach(x=>x.onclick=()=>{const p=data.find(z=>z.id===x.dataset.pa);names[p.id]=p.name;pg.blocks[i].ids=pg.blocks[i].ids||[];if(!pg.blocks[i].ids.includes(p.id)&&pg.blocks[i].ids.length<24)pg.blocks[i].ids.push(p.id);draw()})});
   $("lp_back").onclick=()=>V.lpages();
   $("lp_save").onclick=async()=>{sync();if(!pg.title.trim())return flash("lp_m","اكتب العنوان");if(!/^[a-z0-9][a-z0-9-]{1,59}$/.test(pg.slug))return flash("lp_m","الرابط: حروف إنجليزي صغيرة وأرقام وشرطة فقط (2 إلى 60)");
    const row={slug:pg.slug,title:pg.title.trim(),seo_desc:pg.seo_desc||"",blocks:pg.blocks,published:pg.published,updated_at:new Date().toISOString()};
    const q=id?sb.from("landing_pages").update(row).eq("id",id):sb.from("landing_pages").insert(row).select("id").single();const {data,error}=await q;
    if(error)return flash("lp_m",error.code==="23505"?"الرابط ده مستخدم":"خطأ: "+error.message);if(!id&&data)id=data.id;flash("lp_m","تم الحفظ"+(pg.published?" (بتظهر للزوار خلال 5 دقايق)":""),true)}};
  draw()}};
IC.devtool='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>';
V.devtool=async()=>{const v=$("view");v.innerHTML='<div class="box skel"></div>';
 const ST={new:"جديدة",in_progress:"قيد التنفيذ",preview_ready:"المعاينة جاهزة",approved:"تمت الموافقة",published:"منشورة",rolled_back:"اتراجع عنها",rejected:"مرفوضة"};
 const STC={new:"#94A3B8",in_progress:"#0EA5E9",preview_ready:"#D97706",approved:"#16A34A",published:"#16A34A",rolled_back:"#64748B",rejected:"#DC2626"};
 const {data,error}=await sb.rpc("dev_list");if(error){v.innerHTML='<div class="box">خطأ: '+esc(error.message)+'</div>';return}
 const T=data.tickets||[],A=data.audit||[];const fm=x=>new Date(x).toLocaleString("en-GB");
 v.innerHTML='<div class="box"><div class="phead"><div><h3>المطور الذكي</h3><p class="ph-sub">اكتب طلب تعديل أو إصلاح. الطلب بيتسجل كتذكرة، والتنفيذ بيتم على نسخة معاينة منفصلة، ومفيش حاجة بتتنشر غير بعد موافقتك على المعاينة.</p></div></div>'+
  '<div class="set-grid"><div class="fld wide"><label>عنوان الطلب</label><input id="dv_t" maxlength="150" placeholder="مثال: تعديل نص صفحة الشحن"></div><div class="fld wide"><label>تفاصيل الطلب</label><textarea id="dv_r" rows="4" maxlength="3000" placeholder="اكتب المطلوب بالتفصيل"></textarea></div></div>'+
  '<div class="savebar"><button id="dv_s" type="button">إرسال الطلب</button> <button class="gray" id="dv_sc" type="button">فحص شامل للقراءة فقط</button> <span id="dv_m" class="msg"></span></div><div id="dv_scan" class="scan"></div></div>'+
 '<div class="box"><div class="phead"><div><h4>التذاكر</h4><p class="ph-sub">'+T.length+' تذكرة مسجّلة.</p></div></div>'+(T.length?'<div class="tkl">'+T.map(t=>'<div class="tkt"><div class="tk-h"><span class="tk-n">#'+t.id+'</span><span class="pill" style="background:'+(STC[t.status]||"#64748B")+'">'+ST[t.status]+'</span>'+(t.preview_url&&/^https:\/\//.test(t.preview_url)?'<a class="tk-pv" target="_blank" rel="noopener" href="'+esc(t.preview_url)+'">فتح المعاينة</a>':'')+'</div><div class="tk-b"><b>'+esc(t.title)+'</b><p>'+esc(t.request)+'</p>'+(t.notes?'<p class="hint">ملاحظات: '+esc(t.notes)+'</p>':'')+'</div><div class="tk-f">'+(t.status==="preview_ready"?'<button class="sm" data-a="approve:'+t.id+'" type="button">موافقة على النشر</button>':'')+(["new","in_progress","preview_ready"].includes(t.status)?'<button class="sm gray" data-a="reject:'+t.id+'" type="button">رفض</button>':'')+(t.status==="published"?'<button class="sm red" data-a="rollback:'+t.id+'" type="button">تراجع</button>':'')+'</div></div>').join("")+'</div>':'<p class="hint">لسه مفيش تذاكر.</p>')+'</div>'+
 '<div class="box"><div class="phead"><div><h4>سجل العمليات</h4><p class="ph-sub">'+A.length+' حركة مسجّلة.</p></div></div>'+(A.length?'<div class="scroll"><table class="stbl wtbl wda"><thead><tr><th>الوقت</th><th>النوع</th><th>التفاصيل</th></tr></thead><tbody>'+A.map(a=>'<tr><td dir="ltr">'+esc(fm(a.t))+'</td><td>'+esc({create:"طلب جديد",approve:"موافقة",reject:"رفض",rollback:"تراجع",scan:"فحص"}[a.k]||a.k)+'</td><td>'+esc((a.ticket?"#"+a.ticket+" ":"")+(a.x||""))+'</td></tr>').join("")+'</tbody></table></div>':'<p class="hint">فاضي.</p>')+'</div>';
 $("dv_s").onclick=async()=>{const t=$("dv_t").value.trim(),r=$("dv_r").value.trim();if(t.length<3||!r)return flash("dv_m","اكتب العنوان والتفاصيل");const {error}=await sb.rpc("dev_new",{p_title:t,p_request:r});if(error)return flash("dv_m","خطأ: "+error.message);V.devtool()};
 $("dv_sc").onclick=async()=>{$("dv_scan").innerHTML="<p class=\"hint\">بيفحص...</p>";const {data:s,error}=await sb.rpc("dev_scan");if(error){$("dv_scan").innerHTML="<p class=\"hint\">خطأ: "+esc(error.message)+"</p>";return}const L={products_total:"إجمالي المنتجات",listed:"المنتجات الظاهرة",without_image:"من غير صورة",without_description:"من غير وصف",price_one_pound:"سعرها 1 جنيه",sale_above_price:"سعر الخصم أعلى من السعر",out_of_stock:"نفدت الكمية",categories_empty:"أقسام فاضية",orders_total:"إجمالي الطلبات",legal_pages_on:"صفحات قانونية مفعلة",gemini_on:"Gemini (1=شغال)",bosta_enabled:"بوسطة مفعلة"};$("dv_scan").innerHTML='<p class="hint"><b>نتيجة الفحص (قراءة فقط، مفيش حاجة اتغيرت):</b></p><div class="fstrip">'+Object.keys(L).map(k=>'<div class="fc"><span class="fk">'+L[k]+'</span><span class="fv">'+esc(typeof s[k]==="boolean"?(s[k]?"نعم":"لا"):String(s[k]))+'</span></div>').join("")+'</div>'};
 v.querySelectorAll("[data-a]").forEach(b=>b.onclick=async()=>{const [a,id]=b.dataset.a.split(":");if(!await uiConfirm(a==="approve"?"موافقة على نشر التعديل ده في المتجر؟":a==="rollback"?"التراجع عن التعديل ده؟":"رفض الطلب؟"))return;const {error}=await sb.rpc("dev_decide",{p_id:+id,p_action:a});if(error)return uiToast(error.message);V.devtool()})};
/* ---------- categories ---------- */
let editC=null;
V.cats=()=>{
 if(catOpenId){catDetail();return}
 const c=editC||{};
 $("view").innerHTML=`${(editC||catNew)?`<div class="box cform"><h3>${editC?"تعديل قسم":"قسم جديد"}</h3><p class="hint">مثال: منظفات، أجهزة كهربائية، أدوات مطبخ</p>
 <div class="cfgrid">
  <div class="cfull"><label>الاسم</label><input id="cn" value="${esc(c.name)}"></div>
  <div class="cfull"><label>وصف القسم (يظهر في صفحة القسم ويفيد محركات البحث)</label><textarea id="cd">${esc(c.description)}</textarea></div>
  <div class="cfull"><label>صورة (اختياري، تظهر في الرئيسية)</label><input id="cf" type="file" accept="image/*"></div>
 </div>
 <div class="cfrow">
  <label class="swline"><input type="checkbox" id="ca" ${editC?(c.active?"checked":""):"checked"}>ظاهر في المتجر (تعطيله يخفيه تماماً)</label>
 </div>
 <p class="hint">أماكن ظهور القسم:</p>
 <div class="cfrow">
  <label class="swline"><input type="checkbox" id="cH" ${editC&&c.show_home===false?"":"checked"}>الصفحة الرئيسية</label>
  <label class="swline"><input type="checkbox" id="cM" ${editC&&c.show_menu===false?"":"checked"}>شريط الأقسام العلوي</label>
  <label class="swline"><input type="checkbox" id="cF" ${editC&&c.show_footer?"checked":""}>الفوتر</label>
 </div>
 <div class="cfacts"><button id="csave">حفظ</button> <button class="gray" id="ccancel" type="button">إلغاء</button></div></div>`:""}
 <div class="box"><div class="stbar"><input id="cq" placeholder="ابحث عن قسم" value="${esc(catSearch)}"><div class="stchips"><button id="cnew" class="stchip on" type="button">+ إنشاء قسم</button></div></div>
 <div class="stsum"><span>عدد الأقسام <b>${D.cats.length}</b></span><span>الظاهرة في المتجر <b>${D.cats.filter(x=>x.active).length}</b></span><span>المعروض <b>${D.cats.filter(x=>!catSearch||String(x.name||"").includes(catSearch)).length}</b></span></div>
 <div class="stwrap"><table class="stbl xtbl"><thead><tr><th>ترتيب</th><th>الاسم</th><th>الرابط</th><th>المنتجات</th><th>ظاهر</th><th>الرئيسية</th><th>الشريط</th><th>الفوتر</th><th></th></tr></thead><tbody>
 ${D.cats.map((x,i)=>({x,i})).filter(o=>!catSearch||String(o.x.name||"").includes(catSearch)).map(({x,i})=>`<tr data-cat="${esc(x.id)}"><td class="x-ord"><div class="ordbtns"><button class="sm gray" data-u="${i}" type="button" aria-label="فوق">▲</button><button class="sm gray" data-w="${i}" type="button" aria-label="تحت">▼</button></div></td><td class="sc-name"><button class="clink" data-cp="${esc(x.id)}" type="button">${esc(x.name)}</button></td><td class="x-slug" dir="ltr">/c/${esc(x.slug||"")}</td><td class="x-n"><b>${D.products.filter(p=>p.category_id===x.id).length}</b></td><td class="x-vis">${x.active?'<span class="stp" style="background:#ECFDF5;color:#047857">ظاهر</span>':'<span class="stp" style="background:#F1F5F9;color:#64748B">مخفي</span>'}</td>${[["show_home",x.show_home!==false],["show_menu",x.show_menu!==false],["show_footer",x.show_footer===true]].map(f=>`<td class="x-sw"><label class="sw"><input type="checkbox" class="pl" data-pl="${f[0]}" data-id="${esc(x.id)}" ${f[1]?"checked":""}><i></i></label></td>`).join("")}<td class="sc-act"><button class="sm" data-e="${esc(x.id)}" type="button">تعديل</button> <button class="sm red" data-d="${esc(x.id)}" type="button">حذف</button></td></tr>`).join("")||`<tr class="sempty"><td colspan="9">لا توجد أقسام</td></tr>`}
 </tbody></table></div></div>`;
 if($("ccancel"))$("ccancel").onclick=()=>{editC=null;catNew=false;V.cats()};
 $("cnew").onclick=()=>{editC=null;catNew=true;V.cats();scrollTo(0,0)};
 $("cq").oninput=()=>{catSearch=$("cq").value;const pos=$("cq").selectionStart;V.cats();const e2=$("cq");if(e2){e2.focus();e2.setSelectionRange(pos,pos)}};
 if($("csave"))$("csave").onclick=async()=>{try{
  let img=editC?editC.image_url:null;const f=$("cf").files[0];if(f)img=await upload(f,"cats");
  const row={name:$("cn").value.trim(),description:$("cd").value.trim()||null,active:$("ca").checked,show_home:$("cH").checked,show_menu:$("cM").checked,show_footer:$("cF").checked,image_url:img};if(!editC)row.sort_order=D.cats.length*10+10;
  if(!row.name)return flash("cm","الاسم مطلوب");
  const {error}=editC?await sb.from("categories").update(row).eq("id",editC.id):await sb.from("categories").insert(row);
  if(error)throw error;editC=null;catNew=false;await reloadCats();
 }catch(e){flash("cm","خطأ: "+e.message)}};
 document.querySelectorAll("#view .pl").forEach(b=>b.onchange=async()=>{const x=D.cats.find(y=>y.id===b.dataset.id);const {error}=await sb.from("categories").update({[b.dataset.pl]:b.checked}).eq("id",x.id);if(error){b.checked=!b.checked;return uiToast(error.message)}x[b.dataset.pl]=b.checked;uiToast("اتحفظ",true)});
 const move=async(i,d)=>{const j=i+d;if(j<0||j>=D.cats.length)return;const a=D.cats.slice();[a[i],a[j]]=[a[j],a[i]];
  for(let k=0;k<a.length;k++){const {error}=await sb.from("categories").update({sort_order:(k+1)*10}).eq("id",a[k].id);if(error)return uiToast(error.message)}await reloadCats()};
 document.querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>move(+b.dataset.u,-1));document.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>move(+b.dataset.w,1));
 document.querySelectorAll("#view [data-cp]").forEach(b=>b.onclick=()=>{catOpenId=b.dataset.cp;catQ="";catAdd=false;catAddQ="";V.cats();scrollTo(0,0)});
 document.querySelectorAll("#view [data-e]").forEach(b=>b.onclick=()=>{editC=D.cats.find(x=>x.id===b.dataset.e);V.cats();scrollTo(0,0)});
 document.querySelectorAll("#view [data-d]").forEach(b=>b.onclick=async()=>{const x=D.cats.find(y=>y.id===b.dataset.d);if(!await uiConfirm("حذف القسم "+x.name+"؟ المنتجات تبقى بدون قسم."))return;const {error}=await sb.from("categories").delete().eq("id",x.id);if(error)return uiToast(error.message);D.products.forEach(p=>{if(p.category_id===x.id)p.category_id=null});await reloadCats()});
 const _dvb=[...$("view").querySelectorAll(".box")];
 const _dvn=_dvb.map(b=>((b.querySelector("h3,h4")||{}).textContent||"").trim());
 if(subKey!==""&&_dvb[Number(subKey)]){
  const _keep=_dvb[Number(subKey)];
  _dvb.forEach((b,i)=>{if(i!==Number(subKey))b.remove()});
  [...$("view").querySelectorAll(".box")].forEach(b=>{if(b!==_keep&&!b.contains(_keep))b.remove()});
  $("view").insertAdjacentHTML("afterbegin",`<div class="set-head"><div class="set-title"><h2>${esc(_dvn[Number(subKey)]||"المطور الذكي")}</h2><p class="hint">قسم واحد من المطور الذكي</p></div><button id="dvbk" class="gray set-back">رجوع</button></div>`);
  $("dvbk").onclick=()=>go("devtool");
 }else{
  _dvb.forEach((b,i)=>{[...b.children].forEach(c=>{if(!/^H[34]$/.test(c.tagName)&&!c.classList.contains("phead"))c.style.display="none"});b.classList.add("an-row");b.onclick=(e)=>{if(e.target.closest("a,button,input,select,textarea"))return;go("devtool",String(i))}});
 }
};

async function catOrderSave(ids){const {error}=await sb.rpc("set_cat_order",{p_ids:ids});if(error){uiToast("مش قادر أحفظ الترتيب: "+error.message);return false}return true}
function catList(){const c=D.cats.find(x=>x.id===catOpenId);const inCat=D.products.filter(p=>p.category_id===catOpenId).sort((a,b)=>{const x=a.cat_sort==null?1e9:a.cat_sort,y=b.cat_sort==null?1e9:b.cat_sort;return x-y||String(a.name).localeCompare(String(b.name),"ar")});
 const q=(catQ||"").trim(), shown=q?inCat.filter(p=>(p.name||"").includes(q)):inCat;
 const aq=(catAddQ||"").trim(), others=D.products.filter(p=>p.category_id!==catOpenId&&(!aq||(p.name||"").includes(aq))).slice(0,80);
 return {c,inCat,shown,others}}
function catDetail(){
 const {c,inCat,shown,others}=catList();const money=v=>fmt(v)+" جنيه";
 $("view").innerHTML=`<div class="box"><div class="row" style="align-items:center"><button class="sm gray" id="cpback" type="button">← كل الأقسام</button><h3 style="margin:0;flex:1">منتجات القسم: ${esc(c?c.name:"")}</h3><span class="hint">${inCat.length} منتج</span></div>
 <p class="hint">الترتيب هنا هو نفس ترتيب ظهور المنتجات في صفحة القسم بالمتجر. استخدم الأسهم للترتيب، و«أول» / «آخر» للنقل بسرعة.</p>
 <div class="row"><input id="cpq" placeholder="بحث في منتجات القسم" value="${esc(catQ)}"><button id="cpadd" type="button">+ إضافة منتج للقسم</button></div>
 ${catAdd?`<div class="box" id="cpaddbox" style="background:#faf6f1"><h4>إضافة منتج — داخل القسم (${inCat.length}) / خارج القسم</h4><div class="row"><input id="cpaq" placeholder="بحث في المنتجات اللي مش في القسم" value="${esc(catAddQ)}"></div><div class="row" style="align-items:flex-start"><div style="flex:1;min-width:0"><b class="hint">مش في القسم — دوس + لإضافته</b>${others.map(p=>`<div class="prow2"><span>${esc(p.name)}</span><button class="sm" type="button" data-add="${esc(p.id)}">+</button></div>`).join("")||"<p class='hint'>مفيش نتائج</p>"}</div><div style="flex:1;min-width:0"><b class="hint">داخل القسم — دوس − لشيله</b>${inCat.slice(0,80).map(p=>`<div class="prow2"><span>${esc(p.name)}</span><button class="sm red" type="button" data-del="${esc(p.id)}">−</button></div>`).join("")||"<p class='hint'>القسم فاضي</p>"}</div></div></div>`:""}
 <div class="plist">${shown.map((p,i)=>`<div class="prow" data-pid="${esc(p.id)}" style="cursor:default"><div class="pinf"><b>${esc(p.name)}</b><small>${money(p.sale_price??p.price)}${p.status&&p.status!=="active"?" - "+(p.status==="unlisted"?"غير مدرج":"غير نشط"):""}</small></div><div class="pcw"><button class="sm gray" type="button" data-up="${i}" ${i===0?"disabled":""}>▲</button><button class="sm gray" type="button" data-dn="${i}" ${i===shown.length-1?"disabled":""}>▼</button><button class="sm gray" type="button" data-first="${i}" ${i===0?"disabled":""}>أول</button><button class="sm gray" type="button" data-last="${i}" ${i===shown.length-1?"disabled":""}>آخر</button><button class="sm red" type="button" data-rm="${esc(p.id)}">شيل من القسم</button></div></div>`).join("")||"<p>القسم فيه منتجات لكن مفيش نتائج للبحث</p>"}</div></div>`;
 $("cpback").onclick=()=>{catOpenId=null;V.cats();scrollTo(0,0)};
 $("cpq").oninput=()=>{catQ=$("cpq").value;const pos=$("cpq").selectionStart;catDetail();$("cpq").focus();$("cpq").setSelectionRange(pos,pos)};
 $("cpadd").onclick=()=>{catAdd=!catAdd;catDetail()};
 const aqEl=$("cpaq");if(aqEl)aqEl.oninput=()=>{catAddQ=aqEl.value;const pos=aqEl.selectionStart;catDetail();const e2=$("cpaq");if(e2){e2.focus();e2.setSelectionRange(pos,pos)}};
 const moveTo=async(i,j)=>{if(j<0||j>=shown.length)return;const ids=shown.map(p=>p.id);const [x]=ids.splice(i,1);ids.splice(j,0,x);const ok=await catOrderSave(ids);await reloadProducts();catDetail();if(ok)toast("تم حفظ ترتيب القسم")};
 document.querySelectorAll("#view [data-up]").forEach(b=>b.onclick=()=>moveTo(+b.dataset.up,+b.dataset.up-1));
 document.querySelectorAll("#view [data-dn]").forEach(b=>b.onclick=()=>moveTo(+b.dataset.dn,+b.dataset.dn+1));
 document.querySelectorAll("#view [data-first]").forEach(b=>b.onclick=()=>moveTo(+b.dataset.first,0));
 document.querySelectorAll("#view [data-last]").forEach(b=>b.onclick=()=>moveTo(+b.dataset.last,shown.length-1));
 const setCat=async(id,val)=>{const patch={category_id:val};if(val){const mx=D.products.filter(p=>p.category_id===val).reduce((m,p)=>Math.max(m,p.cat_sort||0),0);patch.cat_sort=mx+10}else patch.cat_sort=null;
  const {error}=await sb.from("products").update(patch).eq("id",id);if(error)return uiToast(error.message);const p=D.products.find(y=>y.id===id);if(p){p.category_id=val;p.cat_sort=patch.cat_sort||null}catDetail()};
 document.querySelectorAll("#view [data-add]").forEach(b=>b.onclick=()=>setCat(b.dataset.add,catOpenId));
 document.querySelectorAll("#view [data-del]").forEach(b=>b.onclick=()=>setCat(b.dataset.del,null));
 document.querySelectorAll("#view [data-rm]").forEach(b=>b.onclick=()=>setCat(b.dataset.rm,null));
}
async function reloadProducts(){const {data,error}=await sb.from("products").select("*").order("created_at",{ascending:false});if(error)return uiToast(error.message);D.products=data}
async function reloadCats(){const {data,error}=await sb.from("categories").select("*").order("sort_order").order("name");if(error)return uiToast(error.message);D.cats=data;V.cats()}

/* ---------- orders (+ wholesale requests) ---------- */
const oOpen=new Set();let editO=null,showForm=false,totalManual=false,otab="orders";
function itemRow(i={}){return `<div class="item"><div><label>المنتج</label><input class="in-name" list="plist" value="${esc(i.product_name)}" data-pid="${esc(i.product_id||"")}"></div>
 <div><label>الكمية</label><input class="in-qty" type="number" inputmode="numeric" min="1" value="${esc(i.qty||1)}"></div>
 <div><label>سعر القطعة</label><input class="in-price" type="number" inputmode="decimal" value="${esc(i.unit_price??"")}"></div>
 <div><label>التكلفة</label><input class="in-cost" type="number" inputmode="decimal" value="${esc(i.unit_cost??"")}"></div>
 <button class="sm red in-del" type="button">x</button></div>`}
const sumItems=()=>[...document.querySelectorAll(".item")].reduce((s,r)=>s+num(r.querySelector(".in-qty").value)*num(r.querySelector(".in-price").value),0);
const recalc=()=>{if(!totalManual)$("ot").value=sumItems()};
function wireItems(){document.querySelectorAll(".item").forEach(r=>{
 const auto=()=>{const p=D.products.find(x=>String(x.id)===r.querySelector(".in-name").dataset.pid);if(p&&!r.querySelector(".in-price").dataset.m)r.querySelector(".in-price").value=tierPrice(p,num(r.querySelector(".in-qty").value)||1)};
 r.querySelector(".in-name").onchange=e=>{const p=D.products.find(x=>x.name===e.target.value);if(p){e.target.dataset.pid=String(p.id);delete r.querySelector(".in-price").dataset.m;const c=D.costs[String(p.id)];r.querySelector(".in-cost").value=c??"";auto()}else e.target.dataset.pid="";recalc()};
 r.querySelector(".in-qty").oninput=()=>{auto();recalc()};r.querySelector(".in-price").oninput=e=>{e.target.dataset.m=1;recalc()};r.querySelector(".in-cost").oninput=recalc;
 r.querySelector(".in-del").onclick=()=>{r.remove();recalc()}})}
V.orders=()=>{
 $("view").innerHTML=`<div class="sub"><button data-s="orders" class="${otab==="orders"?"on":""}">الطلبات (${D.orders.length})</button><button data-s="wh" class="${otab==="wh"?"on":""}">طلبات الجملة ${newWh()?`(${newWh()} جديد)`:`(${D.wholesale.length})`}</button></div><div id="sv"></div>`;
 document.querySelectorAll(".sub [data-s]").forEach(b=>b.onclick=()=>{otab=b.dataset.s;V.orders()});(otab==="orders"?ordersView:whView)();
};
function payBlock(x){const st=x.payment_status;if(!st||st==="cod")return "";
 return `<div class="opay"><b>الدفع:</b> ${esc(x.payment_method||"")} ${st==="paid"?`<span class="pill" style="background:#16a34a">تم تأكيد الدفع</span>`:`<span class="pill" style="background:#d97706">بانتظار تأكيد الدفع</span>`}${x.payment_ref?`<div dir="ltr">رقم العملية: ${esc(x.payment_ref)}</div>`:""}<div class="oact">${x.payment_proof?`<button class="sm gray" type="button" data-proof="${esc(x.payment_proof)}">عرض صورة التحويل</button>`:""}${st==="paid"?`<button class="sm gray" type="button" data-pay="${esc(x.id)}">إلغاء تأكيد الدفع</button>`:`<button class="sm" type="button" data-pay="${esc(x.id)}">تأكيد استلام الدفع</button>`}</div></div>`}
let otf="",openO=null;
function filteredOrders(){const fs=($("of")||{}).value||"",q=($("oq")||{}).value||"",d1=($("od1")||{}).value||"",d2=($("od2")||{}).value||"",fg=($("og")||{}).value||"";
 return D.orders.filter(o=>(otf!=="unpaid"||o.payment_status==="pending"||o.payment_status==="partial")&&(otf!=="noship"||!o.carrier)&&(!fs||o.status_id===fs)&&(!fg||o.governorate===fg)&&(!pdmy(d1)||o.order_date>=pdmy(d1))&&(!pdmy(d2)||o.order_date<=pdmy(d2))&&(!q||[o.customer_name,o.phone,o.address,String(o.order_no)].some(v=>(v||"").includes(q))))}
function ordersView(){
  openO=(subKey&&D.orders.some(x=>x.id===subKey))?subKey:null;
  if(openO&&D.orders.find(x=>x.id===openO)){return orderPage()}openO=null;
 const fs=($("of")||{}).value||"",q=($("oq")||{}).value||"",d1=($("od1")||{}).value||"",d2=($("od2")||{}).value||"",fg=($("og")||{}).value||"";
 const list=filteredOrders();const o=editO||{};const govs=D.zones.map(z=>z.governorate);
 $("sv").innerHTML=`<datalist id="plist">${D.products.map(p=>`<option value="${esc(p.name)}">`).join("")}</datalist>
 <button id="onew">+ طلب جديد</button>
 <div class="box" id="oform" style="display:${showForm?"block":"none"};margin-top:12px"><h3>${editO?"تعديل طلب رقم "+o.order_no:"طلب جديد"}</h3>
  <div class="row"><div><label>اسم العميل</label><input id="oc" value="${esc(o.customer_name)}"></div><div><label>الموبايل</label><input id="oph" type="tel" value="${esc(o.phone)}"></div></div>
  <div class="row"><div><label>موبايل آخر</label><input id="oph2" type="tel" value="${esc(o.phone2||"")}"></div><div><label>الإيميل</label><input id="oem" type="email" dir="ltr" value="${esc(o.email||"")}"></div></div>
  <div class="row"><div><label>المحافظة</label><select id="ogv"><option value="">-</option>${govs.map(g=>`<option ${g===o.governorate?"selected":""}>${esc(g)}</option>`).join("")}</select></div><div><label>الحالة</label><select id="os">${D.statuses.map(s=>`<option value="${esc(s.id)}" ${(o.status_id||newStatusId())===s.id?"selected":""}>${esc(s.name)}</option>`).join("")}</select></div><div><label>تاريخ الطلب</label>${dIn("odt",dmy(o.order_date||today()))}</div></div>
  <label>العنوان</label><textarea id="oa">${esc(o.address)}</textarea>
  <h4>المنتجات</h4><div id="items">${(o.order_items&&o.order_items.length?o.order_items:[{}]).map(itemRow).join("")}</div><button class="sm gray" id="oadd" type="button">+ إضافة منتج</button>
  <div class="row" style="margin-top:10px"><div><label>الإجمالي المطلوب من العميل (شامل الشحن)</label><input id="ot" type="number" inputmode="decimal" value="${esc(o.total??0)}"></div><div><label>تكلفة الشحن علينا</label><input id="osh" type="number" inputmode="decimal" value="${esc(o.shipping_cost??setting("courier_cost",0))}"></div></div>
  <label>ملاحظات العميل</label><input id="on" value="${esc(o.notes)}"><label>ملاحظاتي على الطلب (داخلية)</label><textarea id="oan" rows="2">${esc(o.admin_notes)}</textarea>
  <button id="osave">حفظ الطلب</button> <button class="gray" id="ocancel">إلغاء</button> <span id="om"></span></div>
  <div class="ostc">${D.statuses.map(t=>{const n=D.orders.filter(o=>o.status_id===t.id).length;return `<button type="button" class="ostcard${fs===t.id?" on":""}" data-sf="${esc(t.id)}" style="border-top:3px solid ${esc(t.color||"#6b7280")}"><b>${n}</b><span>${esc(t.name)}</span></button>`}).join("")}</div>
  <div class="otabs">${[["","الكل"],["unpaid","غير مدفوع"],["noship","بدون شركة شحن"]].map(t=>`<button type="button" data-ot="${t[0]}" class="${otf===t[0]?"on":""}">${t[1]}</button>`).join("")}</div>
 <div class="box"><div class="row"><select id="of"><option value="">كل الحالات</option>${D.statuses.map(s=>`<option value="${esc(s.id)}" ${fs===s.id?"selected":""}>${esc(s.name)}</option>`).join("")}</select><select id="og"><option value="">كل المحافظات</option>${govs.map(g=>`<option ${fg===g?"selected":""}>${esc(g)}</option>`).join("")}</select><input id="oq" placeholder="بحث: اسم / موبايل / رقم الطلب" value="${esc(q)}"><div><label>من</label>${dIn("od1",d1)}</div><div><label>إلى</label>${dIn("od2",d2)}</div></div>
 <p>عدد الطلبات: ${list.length} <button class="sm gray" id="ocsv">تصدير Excel/CSV</button></p>
  ${list.length?`<div class="otbl-wrap"><table class="otbl"><thead><tr><th>#</th><th>العميل</th><th>التاريخ</th><th>الإجمالي</th><th>الحالة</th><th>الدفع</th><th>القطع</th><th>الشحن</th><th></th></tr></thead><tbody>`+list.slice(0,100).map(orow).join("")+"</tbody></table></div>":"<p>لا توجد طلبات</p>"}
 ${list.length>100?`<p>يظهر أحدث 100 طلب. استخدم الفلاتر أو التصدير.</p>`:""}</div>`;
 wireItems();totalManual=!!editO;$("ot").oninput=()=>{totalManual=true};
 $("onew").onclick=()=>{editO=null;showForm=true;ordersView();scrollTo(0,0)};
  document.querySelectorAll("#sv [data-open]").forEach(b=>b.onclick=()=>{go("orders",b.dataset.open)});
  document.querySelectorAll("#sv [data-sf]").forEach(b=>b.onclick=()=>{const v=b.classList.contains("on")?"":b.dataset.sf;$("of").value=v;ordersView()});
  document.querySelectorAll("#sv [data-ot]").forEach(b=>b.onclick=()=>{otf=b.dataset.ot;ordersView()});
 $("oadd").onclick=()=>{$("items").insertAdjacentHTML("beforeend",itemRow());wireItems()};
 $("ocancel").onclick=()=>{editO=null;showForm=false;ordersView()};$("osave").onclick=saveOrder;
 ["of","og","od1","od2"].forEach(i=>$(i).onchange=ordersView);$("oq").oninput=()=>{const pos=$("oq").selectionStart;ordersView();$("oq").focus();$("oq").setSelectionRange(pos,pos)};
 $("ocsv").onclick=()=>csv("orders-"+today()+".csv",[["رقم","التاريخ","العميل","الموبايل","المحافظة","العنوان","المنتجات","الإجمالي","تكلفة المنتجات","الشحن علينا","الربح","الحالة","المصدر","ملاحظات"],...filteredOrders().map(x=>[x.order_no,dmy(x.order_date),x.customer_name,x.phone,x.governorate,x.address,(x.order_items||[]).map(i=>i.product_name+" × "+i.qty).join(" | "),x.total,itemsCost(x),x.shipping_cost,orderProfit(x),(stOf(x.status_id)||{}).name,x.source,[x.notes,x.admin_notes].filter(Boolean).join(" / ")])]);
 document.querySelectorAll("#sv .ohd").forEach(h=>{const tg=()=>{const id=h.dataset.tg,c=h.parentElement,b=c.querySelector(".obody"),o=!oOpen.has(id);o?oOpen.add(id):oOpen.delete(id);c.classList.toggle("open",o);b.hidden=!o;h.querySelector(".chev").innerHTML=o?"&#9650;":"&#9660;"};h.onclick=tg;h.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();tg()}}});
 document.querySelectorAll(".st").forEach(s=>s.onchange=async()=>{const {error}=await sb.from("orders").update({status_id:s.value}).eq("id",s.dataset.id);if(error)return uiToast(error.message);D.orders.find(x=>x.id===s.dataset.id).status_id=s.value;drawNav();ordersView()});
 document.querySelectorAll("#sv [data-inv]").forEach(b=>b.onclick=async()=>{const x=D.orders.find(y=>y.id===b.dataset.inv),t0=b.textContent;b.disabled=true;b.textContent="جاري تجهيز الفاتورة...";try{const {data}=await sb.auth.getSession();const r=await fetch("/api/notify-order",{method:"POST",headers:{Authorization:"Bearer "+data.session.access_token,"Content-Type":"application/json"},body:JSON.stringify({order_id:x.id})});if(!r.ok)throw new Error("فشل تجهيز الفاتورة ("+r.status+")");const u=URL.createObjectURL(await r.blob()),a=document.createElement("a");a.href=u;a.download="invoice-"+x.order_no+".pdf";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}catch(e){uiToast(e.message||"فشل")}b.disabled=false;b.textContent=t0});
 document.querySelectorAll("#sv [data-pay]").forEach(b=>b.onclick=async()=>{const x=D.orders.find(y=>y.id===b.dataset.pay),v=x.payment_status==="paid"?"pending":"paid";if(v==="paid"&&!await uiConfirm("تأكيد إنك استلمت مبلغ الطلب #"+x.order_no+" ("+fmt(x.total)+" جنيه)؟"))return;const {error}=await sb.from("orders").update({payment_status:v}).eq("id",x.id);if(error)return uiToast(error.message);x.payment_status=v;ordersView()});
 document.querySelectorAll("#sv [data-proof]").forEach(b=>b.onclick=async()=>{const {data,error}=await sb.storage.from("payment-proofs").createSignedUrl(b.dataset.proof,600);if(error)return uiToast("تعذر فتح الصورة: "+error.message);b.closest(".oact").insertAdjacentHTML("afterend",`<a href="${esc(data.signedUrl)}" target="_blank" rel="noopener"><img class="proof" src="${esc(data.signedUrl)}" alt="صورة التحويل"></a>`);b.remove()});
 document.querySelectorAll("#sv [data-e]").forEach(b=>b.onclick=()=>{editO=D.orders.find(x=>x.id===b.dataset.e);showForm=true;ordersView();scrollTo(0,0)});
 document.querySelectorAll("#sv [data-d]").forEach(b=>b.onclick=async()=>{const x=D.orders.find(y=>y.id===b.dataset.d);if(!await uiConfirm("حذف الطلب #"+x.order_no+"؟"))return;const {error}=await sb.from("orders").delete().eq("id",x.id);if(error)return uiToast(error.message);D.orders=D.orders.filter(y=>y!==x);drawNav();ordersView()});
}

const dtm=iso=>{if(!iso)return "";const d=new Date(iso),p=n=>String(n).padStart(2,"0");return p(d.getDate())+"/"+p(d.getMonth()+1)+"/"+d.getFullYear()+" "+p(d.getHours())+":"+p(d.getMinutes())};
const payInfo=x=>{const ps=x.payment_status;return ps==="paid"?["تم الدفع","#16a34a"]:ps==="partial"?["مدفوع جزئياً","#d97706"]:ps==="pending"?["بانتظار الدفع","#d97706"]:["عند الاستلام","#6b7280"]};
function orow(x){const s=stOf(x.status_id)||{},its=(x.order_items||[]).filter(i=>Number(i.unit_price)>=0),n=its.reduce((a,i)=>a+Number(i.qty),0),pi=payInfo(x);
 return `<tr data-open="${esc(x.id)}" role="button" tabindex="0"><td><b class="on0">#${x.order_no}</b></td><td><b>${esc(x.customer_name)}</b></td><td dir="ltr">${esc(dmy(x.order_date))}</td><td><b>${fmt(x.total)}</b> <small>جنيه</small></td><td><span class="stb" style="background:${esc(s.color||"#6b7280")}">${esc(s.name||"")}</span></td><td><span class="pill" style="background:${pi[1]}">${pi[0]}</span></td><td>${n}</td><td>${x.carrier?esc(x.carrier):"لم يُشحن"}${x.tracking_no?` <small dir="ltr">${esc(x.tracking_no)}</small>`:""}</td><td class="ocell"><button class="sm gray" type="button">فتح</button></td></tr>`}

async function orderPage(){
 const x=D.orders.find(y=>y.id===openO),s=stOf(x.status_id)||{},all=x.order_items||[],its=all.filter(i=>Number(i.unit_price)>=0),disc=all.filter(i=>Number(i.unit_price)<0),n=its.reduce((a,i)=>a+Number(i.qty),0),sub=its.reduce((a,i)=>a+Number(i.qty)*Number(i.unit_price),0),discV=disc.reduce((a,i)=>a+Number(i.qty)*Number(i.unit_price),0),ship=Math.max(0,Number(x.total)-sub-discV),pi=payInfo(x),paid=x.payment_status==="paid"?Number(x.total):Number(x.paid_amount||0),wal=Number(x.wallet_used||0),vou=Number(x.voucher_used||0);
 const rest=Math.max(0,Number(x.total)-(x.payment_status==="paid"?Number(x.total):paid+wal+vou));
 $("sv").innerHTML=`<div class="opg"><div class="oph"><button class="sm gray" id="obk" type="button">&rarr; رجوع للطلبات</button><h2 style="margin:8px 0">طلب #${x.order_no} <span class="stb" style="background:${esc(s.color||"#6b7280")}">${esc(s.name||"")}</span></h2><small dir="ltr">${esc(dtm(x.created_at))}</small></div>
 <div class="opgrid"><div class="opmain">
  <div class="box"><h3>المنتجات (${n} قطعة)</h3>${its.map(i=>`<div class="ol">${imgOf(i)?`<img src="${esc(imgOf(i))}" alt="" loading="lazy">`:`<span class="noimg"></span>`}<div class="oln">${esc(i.product_name)}</div><div class="olq" dir="ltr">${i.qty} × ${fmt(i.unit_price)} = <b>${fmt(Number(i.qty)*Number(i.unit_price))}</b></div></div>`).join("")}</div>
  <div class="box"><h3><span class="dot" style="background:${pi[1]}"></span> ${pi[0]}</h3>
   <div class="kv"><span>المجموع الجزئي</span><b>${fmt(sub)} جنيه</b></div>${disc.map(i=>`<div class="kv"><span>${esc(i.product_name)}</span><b>${fmt(Number(i.qty)*Number(i.unit_price))} جنيه</b></div>`).join("")}<div class="kv"><span>الشحن</span><b>${fmt(ship)} جنيه</b></div><div class="kv tt"><span>المجموع</span><b>${fmt(x.total)} جنيه</b></div>
   <div class="kv"><span>وسيلة الدفع</span><b>${esc(x.payment_method||"الدفع عند الاستلام")}</b></div>${vou>0?`<div class="kv"><span>مدفوع بقسيمة${x.voucher_code?" ("+esc(x.voucher_code)+")":""}</span><b>${fmt(vou)} جنيه</b></div>`:""}${wal>0?`<div class="kv"><span>مدفوع من رصيد الحساب</span><b>${fmt(wal)} جنيه</b></div>`:""}<div class="kv"><span>المدفوع (يدوي)</span><b>${fmt(paid)} جنيه</b></div><div class="kv"><span>المتبقي</span><b>${fmt(rest)} جنيه</b></div>
   <div class="oact">${x.payment_status!=="paid"?`<button class="sm" data-pf="full" type="button">مدفوع بالكامل</button><button class="sm gray" data-pf="part" type="button">مدفوع جزئياً</button>`:`<button class="sm gray" data-pf="undo" type="button">إلغاء تأكيد الدفع</button>`}${x.payment_proof?`<button class="sm gray" data-proof="${esc(x.payment_proof)}" type="button">صورة التحويل</button>`:""}</div></div>
  <div class="box"><h3>الشحن</h3><label>شركة الشحن</label><input id="ocar" list="ocarl" value="${esc(x.carrier||"")}" placeholder="اختار أو اكتب اسم الشركة"><datalist id="ocarl"><option value="شحن ذاتي"><option value="Aramex"><option value="Bosta"><option value="MyLerz"></datalist><label style="margin-top:8px">رقم البوليصة / التتبع (اكتبه من تطبيق شركة الشحن، بيظهر في قائمة الطلبات وللعميل)</label><input id="otrk" dir="ltr" value="${esc(x.tracking_no||"")}">${x.carrier_status?`<p class="hint">حالة الشحنة من الشركة: <b>${esc(x.carrier_status)}</b></p>`:""}<button class="sm" id="ocars" type="button" style="margin-top:6px">حفظ الشحن</button> <button class="sm gray" id="ogoc" type="button" style="margin-top:6px">اذهب إلى شركة الشحن</button>${/bosta|بوسطة/i.test(x.carrier||"")&&!x.tracking_no?`<div style="margin-top:10px"><button class="sm" id="obpv" type="button">معاينة بيانات بوسطة (بدون إرسال)</button> <button class="sm red" id="obcr" type="button">إنشاء شحنة في بوسطة</button> <span id="obmsg"></span></div>`:""}${arxBlock(x)}<p class="hint">العنوان: ${esc(x.governorate||"")} - ${esc(x.address||"")}</p></div>
  <div class="box"><h3>الجدول الزمني والملاحظات</h3><div class="row"><input id="onote" placeholder="أضف ملاحظة أو تعليق"><button class="sm" id="onadd" type="button">إضافة</button></div><div id="otl">جاري التحميل...</div></div>
 </div><div class="opside">
  <div class="box"><h3>بيانات العميل</h3><b>${esc(x.customer_name)}</b>${x.user_id?` <span class="pill" style="background:#2563eb">حساب مسجل</span>`:""}<div dir="ltr" class="ocl">${esc(x.phone||"")} ${x.phone?`<a href="https://wa.me/${esc(String(x.phone).replace(/\D/g,"").replace(/^0/,"20"))}" target="_blank" rel="noopener">واتساب</a>`:""}</div>${x.phone2?`<div dir="ltr" class="ocl">${esc(x.phone2)}</div>`:""}${x.email?`<div dir="ltr" class="ocl">${esc(x.email)}</div>`:""}<hr><small>عنوان الشحن</small><div>${esc(x.governorate||"")}<br>${esc(x.address||"")}</div>${x.notes?`<div class="hint">ملاحظة العميل: ${esc(x.notes)}</div>`:""}</div>
  <div class="box"><h3>حالة الطلب</h3><select id="ost" style="border-color:${esc(s.color||"#ccc")}">${D.statuses.map(t=>`<option value="${esc(t.id)}" ${t.id===x.status_id?"selected":""}>${esc(t.name)}</option>`).join("")}</select>
   <div class="oact" style="margin-top:10px"><button class="sm" data-inv="${esc(x.id)}" type="button">تحميل الفاتورة PDF</button><button class="sm gray" id="oed" type="button">تعديل الطلب</button><button class="sm red" id="odel" type="button">حذف</button></div></div>
 </div></div></div>`;
 const upd=async(patch,msg)=>{const {error}=await sb.from("orders").update(patch).eq("id",x.id);if(error)return uiToast(error.message);Object.assign(x,patch);orderPage()};
 $("obk").onclick=()=>{openO=null;go("orders")};
 $("ost").onchange=async e=>{const {error}=await sb.from("orders").update({status_id:e.target.value}).eq("id",x.id);if(error)return uiToast(error.message);x.status_id=e.target.value;orderPage()};
 $("ogoc").onclick=()=>{const c=($("ocar").value||"").toLowerCase();const u=/bosta|بوسطة/.test(c)?"https://business.bosta.co":/aramex|ارامكس|أرامكس/.test(c)?"https://www.aramex.com/eg/en":/mylerz|ميلرز/.test(c)?"https://mylerz.net":"";if(!u)return toast("اكتب اسم الشركة الأول (Bosta أو Aramex أو MyLerz)");window.open(u,"_blank","noopener")};
 const bsum=p=>"الاسم: "+p.receiver.firstName+" "+p.receiver.lastName+"\nالموبايل: "+p.receiver.phone+"\nمدينة بوسطة: "+(p.dropOffAddress.city||"غير متطابقة")+"\nالعنوان: "+p.dropOffAddress.firstLine+"\nالتحصيل (COD): "+p.cod+" ج\nعدد القطع: "+p.specs.packageDetails.itemsCount+"\nمحتوى الطرد: "+p.specs.packageDetails.description+"\nمرجعنا: "+p.businessReference;
 arxWire(x);
 if($("obpv")){$("obpv").onclick=async()=>{const {data,error}=await sb.rpc("bosta_payload",{p_order:x.id});if(error)return uiToast(error.message);uiToast((data._ok?"":"ناقص: "+(data._missing||[]).join("، ")+"\n\n")+bsum(data)+"\n\n(ده اللي هيتبعت. لسه ما اتبعتش حاجة)")};
  $("obcr").onclick=async()=>{const {data:p,error}=await sb.rpc("bosta_payload",{p_order:x.id});if(error)return uiToast(error.message);if(!p._ok)return uiToast("بيانات ناقصة: "+(p._missing||[]).join("، "));if(!await uiConfirm("هتنشئ شحنة حقيقية في بوسطة (طلب استلام مندوب):\n\n"+bsum(p)+"\n\nتأكيد؟"))return;$("obcr").disabled=true;$("obmsg").textContent="بيتم الإرسال...";const {data,error:e2}=await sb.rpc("bosta_create",{p_order:x.id});if(e2){$("obmsg").textContent="خطأ: "+e2.message;$("obcr").disabled=false;return}if(data.ok){toast("اتعملت الشحنة. رقم البوليصة "+data.tracking);const {data:fresh}=await sb.from("orders").select("*,order_items(*)").eq("id",x.id).single();if(fresh){const i=D.orders.findIndex(z=>z.id===x.id);if(i>=0)D.orders[i]=fresh}V.orders()}else{$("obmsg").textContent=data.msg;$("obcr").disabled=false}}}
 $("ocars").onclick=()=>upd({carrier:$("ocar").value.trim()||null,tracking_no:$("otrk").value.trim()||null});
 document.querySelectorAll("#sv [data-pf]").forEach(b=>b.onclick=async()=>{const k=b.dataset.pf;if(k==="full"){if(!await uiConfirm("تأكيد إنك استلمت كامل مبلغ الطلب #"+x.order_no+" ("+fmt(x.total)+" جنيه)؟"))return;upd({payment_status:"paid",paid_amount:Number(x.total)})}else if(k==="part"){const v=Number(await uiPrompt("المبلغ المدفوع (جنيه):",{title:"دفع جزئي"}));if(!(v>0&&v<Number(x.total)))return uiToast("اكتب مبلغ أكبر من صفر وأقل من إجمالي الطلب");upd({payment_status:"partial",paid_amount:v})}else{if(!await uiConfirm("إلغاء تأكيد الدفع؟"))return;upd({payment_status:"pending",paid_amount:0})}});
 document.querySelectorAll("#sv [data-proof]").forEach(b=>b.onclick=async()=>{const {data,error}=await sb.storage.from("payment-proofs").createSignedUrl(b.dataset.proof,600);if(error)return uiToast("تعذر فتح الصورة");window.open(data.signedUrl,"_blank")});
 $("oed").onclick=()=>{editO=x;showForm=true;openO=null;ordersView();scrollTo(0,0)};
 $("odel").onclick=async()=>{if(!await uiConfirm("حذف الطلب #"+x.order_no+"؟"))return;const {error}=await sb.from("orders").delete().eq("id",x.id);if(error)return uiToast(error.message);D.orders=D.orders.filter(y=>y.id!==x.id);openO=null;ordersView()};
 document.querySelectorAll("#sv [data-inv]").forEach(b=>b.onclick=async()=>{const x=D.orders.find(y=>y.id===b.dataset.inv),t0=b.textContent;b.disabled=true;b.textContent="جاري تجهيز الفاتورة...";try{const {data}=await sb.auth.getSession();const r=await fetch("/api/notify-order",{method:"POST",headers:{Authorization:"Bearer "+data.session.access_token,"Content-Type":"application/json"},body:JSON.stringify({order_id:x.id})});if(!r.ok)throw new Error("فشل تجهيز الفاتورة ("+r.status+")");const u=URL.createObjectURL(await r.blob()),a=document.createElement("a");a.href=u;a.download="invoice-"+x.order_no+".pdf";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}catch(e){uiToast(e.message||"فشل")}b.disabled=false;b.textContent=t0});
 const tl=async()=>{const {data,error}=await sb.from("order_events").select("*").eq("order_id",x.id).order("created_at",{ascending:false});$("otl").innerHTML=error?esc(error.message):(data||[]).map(e=>`<div class="tle"><span class="tld ${esc(e.kind)}"></span><div><div>${esc(e.text||"")}</div><small dir="ltr">${esc(dtm(e.created_at))}${e.by_email?" - "+esc(e.by_email):""}</small></div></div>`).join("")||"لا توجد أحداث"};
 tl();
 $("onadd").onclick=async()=>{const t=$("onote").value.trim();if(!t)return;const {error}=await sb.from("order_events").insert({order_id:x.id,kind:"note",text:t,by_email:((await sb.auth.getSession()).data.session||{user:{}}).user.email||null});if(error)return uiToast(error.message);$("onote").value="";tl()};
}
async function saveOrder(){
 flash("om","جاري الحفظ...",true);
 try{
  const items=[...document.querySelectorAll(".item")].map(r=>({product_id:r.querySelector(".in-name").dataset.pid||null,product_name:r.querySelector(".in-name").value.trim(),qty:Math.max(1,parseInt(r.querySelector(".in-qty").value)||1),unit_price:num(r.querySelector(".in-price").value),unit_cost:num(r.querySelector(".in-cost").value)})).filter(i=>i.product_name);
  const row={customer_name:$("oc").value.trim(),phone:$("oph").value.trim(),phone2:$("oph2").value.trim()||null,email:$("oem").value.trim()||null,governorate:$("ogv").value||null,address:$("oa").value.trim(),notes:$("on").value.trim(),admin_notes:$("oan").value.trim()||null,status_id:$("os").value||null,order_date:pdmy($("odt").value)||today(),total:num($("ot").value),shipping_cost:num($("osh").value)};
  if(!row.customer_name)return flash("om","اسم العميل مطلوب");if(!items.length)return flash("om","أضف منتج واحد على الأقل");
  let id,oldIds=[];
  if(editO){id=editO.id;oldIds=(editO.order_items||[]).map(i=>i.id);const {error}=await sb.from("orders").update(row).eq("id",id);if(error)throw error}
  else{const {data,error}=await sb.from("orders").insert(row).select("id").single();if(error)throw error;id=data.id}
  const {error:ie}=await sb.from("order_items").insert(items.map(i=>({...i,order_id:id})));if(ie)throw ie;
  if(oldIds.length){const {error}=await sb.from("order_items").delete().in("id",oldIds);if(error)throw error}
  const {data:fresh,error:fe}=await sb.from("orders").select("*,order_items(*)").eq("id",id).single();if(fe)throw fe;
  const k=D.orders.findIndex(x=>x.id===id);if(k>=0)D.orders[k]=fresh;else D.orders.unshift(fresh);
  editO=null;showForm=false;drawNav();ordersView();
 }catch(e){flash("om","خطأ: "+e.message)}
}
const WST=["جديد","تم التواصل","تم الاتفاق","مرفوض"];
function whView(){
 $("sv").innerHTML=`<div class="box">${D.wholesale.map(w=>`<div class="ord"><div class="h"><b>${esc(w.name)}</b><span>${esc(String(w.created_at).slice(0,10))}</span></div><div>${esc(w.phone)} <a href="https://wa.me/${esc(w.phone.replace(/\D/g,"").replace(/^0/,"20"))}" target="_blank" rel="noopener">واتساب</a> ${w.business?" - "+esc(w.business):""} ${w.governorate?" - "+esc(w.governorate):""}</div><div style="white-space:pre-wrap">${esc(w.message)}</div>
 <div class="row" style="margin-top:6px"><select data-ws="${esc(w.id)}">${WST.map(s=>`<option ${s===w.status?"selected":""}>${s}</option>`).join("")}</select><input data-wn="${esc(w.id)}" placeholder="ملاحظاتي" value="${esc(w.notes)}"><button class="sm red" data-wd="${esc(w.id)}">حذف</button></div></div>`).join("")||"<p>لا توجد طلبات جملة بعد. الصفحة: /wholesale</p>"}</div>`;
 const upd=async(id,v)=>{const {error}=await sb.from("wholesale_requests").update(v).eq("id",id);if(error)return uiToast(error.message);Object.assign(D.wholesale.find(x=>x.id===id),v);drawNav()};
 document.querySelectorAll("[data-ws]").forEach(s=>s.onchange=()=>upd(s.dataset.ws,{status:s.value}).then(V.orders));
 document.querySelectorAll("[data-wn]").forEach(s=>s.onchange=()=>upd(s.dataset.wn,{notes:s.value}));
 document.querySelectorAll("[data-wd]").forEach(b=>b.onclick=async()=>{if(!await uiConfirm("حذف الطلب؟"))return;const {error}=await sb.from("wholesale_requests").delete().eq("id",b.dataset.wd);if(error)return uiToast(error.message);D.wholesale=D.wholesale.filter(x=>x.id!==b.dataset.wd);drawNav();V.orders()});
}

/* ---------- reports ---------- */
let rf="",rt="",rinit=false;const monthStart=()=>today().slice(0,8)+"01";
V.reports=()=>{
 if(!rinit){rf=monthStart();rt=today();rinit=true}
 const ok=D.orders.filter(o=>(stOf(o.status_id)||{counts_in_profit:true}).counts_in_profit&&(!rf||o.order_date>=rf)&&(!rt||o.order_date<=rt));
 const rev=ok.reduce((a,o)=>a+Number(o.total),0),cost=ok.reduce((a,o)=>a+itemsCost(o),0),ship=ok.reduce((a,o)=>a+Number(o.shipping_cost),0),profit=rev-cost-ship;
 const grp=kf=>{const m={};ok.forEach(o=>{const k=kf(o),g=m[k]||(m[k]={n:0,rev:0,pf:0});g.n++;g.rev+=Number(o.total);g.pf+=orderProfit(o)});return Object.entries(m).sort((a,b)=>b[0].localeCompare(a[0]))};
 const pm={};ok.forEach(o=>(o.order_items||[]).forEach(i=>{const k=i.product_id||i.product_name,g=pm[k]||(pm[k]={name:i.product_name,q:0,rev:0,pf:0});g.q+=i.qty;g.rev+=i.qty*Number(i.unit_price);g.pf+=i.qty*(Number(i.unit_price)-Number(i.unit_cost))}));
 const pl=Object.values(pm);
 const tbl=(rows,h,cls)=>`<div class="stwrap"><table class="stbl rtbl${cls?" "+cls:""}"><thead><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.join("")||`<tr class="sempty"><td colspan=${h.length}>لا توجد بيانات في الفترة دي</td></tr>`}</tbody></table></div>`;
 const days=grp(o=>o.order_date),months=grp(o=>o.order_date.slice(0,7));
 const num=v=>`<td class="r-n">${fmt(v)}</td>`;
 $("view").innerHTML=`<div class="box"><div class="sthd"><div><h3>التقارير</h3><p class="hint">الربح = إجمالي الطلب − تكلفة المنتجات − تكلفة الشحن. الحالات غير المحسوبة: ${esc(D.statuses.filter(s=>!s.counts_in_profit).map(s=>s.name).join("، "))||"لا يوجد"} (من الإعدادات).</p></div></div>
 <div class="stbar rbar"><div class="rdate"><label>من</label>${dIn("rf",dmy(rf))}</div><div class="rdate"><label>إلى</label>${dIn("rt",dmy(rt))}</div><div class="stchips"><button class="stchip" id="r1" type="button">هذا الشهر</button><button class="stchip" id="r2" type="button">آخر 30 يوم</button><button class="stchip" id="r3" type="button">الكل</button><button class="stchip on" id="rcsv" type="button">تصدير CSV</button></div></div>
 <div class="stat rkpi"><div>الطلبات<b>${ok.length}</b></div><div>المبيعات<b>${fmt(rev)}</b></div><div>التكلفة<b>${fmt(cost)}</b></div><div>الشحن<b>${fmt(ship)}</b></div><div>صافي الربح<b class="${profit>=0?"pos":"neg"}">${fmt(profit)}</b></div></div></div>
 <div class="rgrid"><div class="box"><h3>حسب اليوم</h3>${tbl(days.slice(0,60).map(([k,g])=>`<tr><td dir="ltr" class="r-d">${dmy(k)}</td><td class="r-n">${g.n}</td>${num(g.rev)}${num(g.pf)}</tr>`),["اليوم","الطلبات","المبيعات","الربح"])}</div>
 <div class="box"><h3>حسب الشهر</h3>${tbl(months.map(([k,g])=>`<tr><td class="r-d">${k}</td><td class="r-n">${g.n}</td>${num(g.rev)}${num(g.pf)}</tr>`),["الشهر","الطلبات","المبيعات","الربح"])}</div></div>
 <div class="rgrid"><div class="box"><h3>الأكثر مبيعاً</h3>${tbl(pl.slice().sort((a,b)=>b.q-a.q).slice(0,10).map(g=>`<tr><td class="r-p">${esc(g.name)}</td><td class="r-n">${g.q}</td>${num(g.rev)}${num(g.pf)}</tr>`),["المنتج","الكمية","المبيعات","الربح"])}</div>
 <div class="box"><h3>الأكثر ربحاً</h3>${tbl(pl.slice().sort((a,b)=>b.pf-a.pf).slice(0,10).map(g=>`<tr><td class="r-p">${esc(g.name)}</td><td class="r-n">${g.q}</td>${num(g.rev)}${num(g.pf)}</tr>`),["المنتج","الكمية","المبيعات","الربح"])}</div></div>`;
 const set=(a,b)=>{rf=a;rt=b;V.reports()};
 $("rf").onchange=()=>set(pdmy($("rf").value),pdmy($("rt").value));$("rt").onchange=()=>set(pdmy($("rf").value),pdmy($("rt").value));
 $("r1").onclick=()=>set(monthStart(),today());$("r2").onclick=()=>set(new Date(Date.now()-30*864e5).toISOString().slice(0,10),today());$("r3").onclick=()=>set("","");
 $("rcsv").onclick=()=>csv("report-"+today()+".csv",[["ملخص","الطلبات",ok.length,"المبيعات",rev,"التكلفة",cost,"الشحن",ship,"الربح",profit],[],["اليوم","الطلبات","المبيعات","الربح"],...days.map(([k,g])=>[dmy(k),g.n,g.rev,g.pf]),[],["الشهر","الطلبات","المبيعات","الربح"],...months.map(([k,g])=>[k,g.n,g.rev,g.pf]),[],["المنتج","الكمية","المبيعات","الربح"],...pl.sort((a,b)=>b.q-a.q).map(g=>[g.name,g.q,g.rev,g.pf])]);

/* reports: 4 table sections as rows -> one alone */
 const _rsecs=[...$("view").querySelectorAll(".rgrid .box")];
 _rsecs.forEach((b,i)=>{b.dataset.rs=String(i)});
 if(subKey!==""&&_rsecs[Number(subKey)]){
  const _keep=_rsecs[Number(subKey)];
  _rsecs.forEach(b=>{if(b!==_keep)b.remove()});
  [...$("view").querySelectorAll(".box,.stat,.stbar,.rgrid")].forEach(b=>{if(b!==_keep&&!b.contains(_keep)&&b!==_keep)b.remove()});
  $("view").querySelectorAll(".rgrid").forEach(g=>{if(!g.children.length)g.remove()});
  const _nm=((_keep.querySelector("h3")||{}).textContent||"التقارير").trim();
  $("view").insertAdjacentHTML("afterbegin",`<div class="set-head"><div class="set-title"><h2>${esc(_nm)}</h2><p class="hint">قسم واحد من التقارير</p></div><button id="rsb" class="gray set-back">رجوع</button></div>`);
  $("rsb").onclick=()=>go("reports");
 }else{
  _rsecs.forEach((b,i)=>{[...b.children].forEach(c=>{if(c.tagName!=="H3")c.style.display="none"});b.classList.add("an-row");b.onclick=()=>go("reports",String(i))});
 }

};

/* ---------- store look (everything on the home page) ---------- */
const SECS={intro:"بطاقة التعريف بالمتجر (النص الملون)",reviews:"آراء العملاء",chats:"محادثات العملاء (واتساب)",catsecs:"أقسام المنتجات (التي تختارها)",trust:"شريط المميزات (الدفع عند الاستلام...)",featured:"المنتجات المميزة",latest:"أحدث المنتجات",about:"نبذة عن المتجر"};
const BADGE={intro:["<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px\"><path d=\"M5 6V4h14v2\"/><path d=\"M12 4v16\"/><path d=\"M9 20h6\"/></svg>","تعريف"],reviews:["","آراء"],chats:["","محادثات"],catsecs:["<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px\"><path d=\"M20 12l-8 8-9-9V3h8z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.2\"/></svg>","منتجات"],trust:["<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px\"><path d=\"M8 6h12M8 12h12M8 18h12\"/><circle cx=\"4\" cy=\"6\" r=\"1\"/><circle cx=\"4\" cy=\"12\" r=\"1\"/><circle cx=\"4\" cy=\"18\" r=\"1\"/></svg>","مميزات"],featured:["<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px\"><path d=\"M20 12l-8 8-9-9V3h8z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.2\"/></svg>","منتجات"],latest:["<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px\"><path d=\"M20 12l-8 8-9-9V3h8z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.2\"/></svg>","منتجات"],about:["<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px\"><path d=\"M5 6V4h14v2\"/><path d=\"M12 4v16\"/><path d=\"M9 20h6\"/></svg>","نبذة"],catrow:["<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px\"><path d=\"M3 8h18v12H3z\"/><path d=\"M8 8V5h8v3\"/><path d=\"M12 12v4\"/></svg>","مجموعات (صف أقسام)"],cat:["<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px\"><path d=\"M20 12l-8 8-9-9V3h8z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.2\"/></svg>","منتجات قسم"],text:["<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px\"><path d=\"M5 6V4h14v2\"/><path d=\"M12 4v16\"/><path d=\"M9 20h6\"/></svg>","نص"],banner:["<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px\"><path d=\"M6 3h9l4 4v14H6z\"/><path d=\"M9 11h7M9 15h7\"/></svg>","بانر / لافتة"],code:["<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px\"><path d=\"M8 7l-5 5 5 5M16 7l5 5-5 5\"/></svg>","كود"],video:["<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M10 9l5 3-5 3z\" fill=\"currentColor\"/></svg>","فيديو"]};
const CUSTOM={code:"كود / HTML",video:"فيديو",catrow:"صف أقسام",cat:"قسم منتجات",text:"نبذة / نص",banner:"بانر صورة"};
let layout=null;
const getLayout=()=>{if(layout)return layout;let j=[];try{j=JSON.parse(setting("home_layout"))}catch(e){}const V2=D.settings.home_layout_v==="2";const keys=Object.keys(SECS);j=(Array.isArray(j)?j:[]).filter(x=>x&&(SECS[x.k]||CUSTOM[x.k]));if(V2){j.forEach(x=>{if(CUSTOM[x.k]&&!x.id)x.id=x.k});return layout=j}if(!j.some(x=>x.k==="chats")){const ai=j.findIndex(x=>x.k==="about");j.splice(ai>=0?ai:j.length,0,{k:"chats",on:true})}const NEWK=["intro","reviews","catsecs"],front=[];keys.forEach(k=>{if(!j.some(x=>x.k===k))(NEWK.includes(k)?front:j).push({k,on:true})});j=[...front,...j];return layout=j};
let lookSub=null;
const INTRO_DEF="متخصصون في توفير جميع أدوات ورفايع المطبخ العصرية بأسعار الجملة الحقيقية من أول قطعة، نجمع لك بين الجودة والخامات والتوفير العالي بدون حد أدنى للشراء.";
const LK=[["logo","","اللوجو","رفع اللوجو، حجمه، أيقونة المتجر"],["colors","","الألوان","ألوان المتجر والأزرار والخلفية"],["fonts","","الخطوط","اختر خطاً عربياً مع معاينة"],["ticker","","شريط الإعلانات","الشريط المتحرك أعلى الموقع"],["hero","","سلايدر البانر","صور متعددة وأزرار بنصك"],["product","","عرض المنتجات والقائمة","شكل الكروت وقائمة الأقسام"],["home","","أقسام الصفحة الرئيسية","التعريف، آراء العملاء، أقسام المنتجات، المميزات"],["footer","","الفوتر","نص أسفل الموقع"],["contact","","بيانات التواصل","واتساب، هاتف، إيميل، عنوان"],["social","","شبكات التواصل","فيسبوك، إنستجرام، تيك توك..."],["chatsx","","محادثات العملاء (واتساب)","شات واتساب حقيقي من عملاء: إضافة وتعديل وحذف"],["donemsg","","رسالة تأكيد الطلب","النص اللي بيظهر للعميل بعد ما يأكد طلبه"],["maint","","وضع الصيانة","قفل المتجر مؤقتاً برسالة للزوار"]];
const jparse=(k)=>{try{const a=JSON.parse(D.settings[k]||"[]");return Array.isArray(a)?a:[]}catch(e){return[]}};
const mvArr=(a,i,d)=>{const j=i+d;if(j<0||j>=a.length)return false;[a[i],a[j]]=[a[j],a[i]];return true};
const wire=(root,sel,fn)=>root.querySelectorAll(sel).forEach(fn);
let lkTab="order",lkTabs="";
const homeTabs=cur=>{lkTab=cur;lkTabs=`<div class="sub">${[["order","الترتيب"],["intro","شريط التعريف"],["reviews","آراء العملاء"],["chats","محادثات واتساب"],["cats","أقسام المنتجات"],["trust","المميزات"]].map(t=>`<button type="button" data-ht="${t[0]}" class="${t[0]===cur?"on":""}">${t[1]}</button>`).join("")}</div>`};
function lkPage(title,inner,init,extra,save){
 $("view").innerHTML=`<div id="lk"><div class="box lkhead"><div class="lkback-w"><button class="sm gray" id="lkback" type="button">→ رجوع لمظهر المتجر</button></div><div class="bh"><h3>${title}</h3><span class="bh-s">مظهر المتجر</span></div></div>${lkTabs}${inner}<div class="lk-foot"><button id="lsave" type="button">${save||"حفظ"}</button> <span id="lm"></span></div></div>`;
 lkTabs="";wire($("lk"),"[data-ht]",b=>b.onclick=()=>{lkTab=b.dataset.ht;V.look()});
 $("lkback").onclick=()=>{lookSub=null;V.look()};
 init&&init();
 $("lsave").onclick=()=>{const chk=extra&&extra.check&&extra.check();if(chk)return flash("lm",chk);saveBlock($("lk"),"lm",extra&&extra.rows).then(ok=>{if(ok&&extra&&extra.after)extra.after()})};
}
V.look=()=>{
  if(!lookSub){layout=null;lkTab="order";$("view").innerHTML=`<div class="box"><div class="bh"><h3>مظهر المتجر</h3><span class="bh-s">${LK.length} جزء</span></div><p class="hint">اختر الجزء اللي عايز تعدله. كل جزء له صفحته وزر حفظ خاص بيه، والتغيير بيظهر في المتجر بعد الحفظ.</p></div><div class="lkgrid">${LK.map(c=>`<button class="lkcard" data-lk="${c[0]}" type="button"><span class="lkcard-t">${c[2]}</span><span class="lkcard-d">${c[3]}</span><span class="lkcard-a">‹</span></button>`).join("")}</div>`;
  wire($("view"),"[data-lk]",b=>b.onclick=()=>{lookSub=b.dataset.lk;V.look();scrollTo(0,0)});return}
 LKP[lookSub]();
};
const LKP={
 ticker(){
  const TK=jparse("ticker_items").map(String);if(!TK.length)TK.push("");
  lkPage("شريط الإعلانات المتحرك",`<div class="box"><div class="bh"><h3>شريط الإعلانات</h3><span class="bh-s">شريط متحرك أعلى الموقع</span></div><p class="hint">رسائل تتحرك باستمرار فوق الهيدر من اليمين لليسار، وتتوقف عند اللمس. اكتب ما تريد بنفسك. الشريط متوقف افتراضياً حتى تفعّله.</p>
  <div class="set-grid"><div class="fld wide"><label class="lg-on"><input type="checkbox" id="tkon" ${D.settings.ticker_on==="1"?"checked":""} style="width:auto"> تشغيل الشريط</label></div></div>
  <div class="sec-t">الرسائل</div><div id="tkl" class="lk-list"></div><div class="set-foot"><button class="sm gray" id="tkadd" type="button">+ رسالة جديدة</button></div>
  <div class="set-grid"><div class="fld"><label>السرعة</label><select data-k="ticker_speed">${[["1","بطيئة"],["2","متوسطة"],["3","سريعة"]].map(o=>`<option value="${o[0]}" ${(D.settings.ticker_speed||"2")===o[0]?"selected":""}>${o[1]}</option>`).join("")}</select></div>${F([["ticker_bg","لون الخلفية","color"],["ticker_fg","لون النص","color"]])}</div>
  <div class="set-grid"><div class="fld wide"><label class="lg-on"><input type="checkbox" id="tkdef" style="width:auto" ${D.settings.ticker_bg?"":"checked"}> استخدام ألوان المتجر الأساسية بدل الألوان أعلاه</label></div></div></div>`,
  ()=>{const draw=()=>{$("tkl").innerHTML=TK.map((t,i)=>`<div class="lk-row"><span class="lk-idx">${i+1}</span><input data-tk="${i}" value="${esc(t)}" maxlength="140" placeholder="اكتب رسالة الشريط هنا"><span class="lk-acts"><button class="sm gray" data-tu="${i}" type="button">▲</button><button class="sm gray" data-td="${i}" type="button">▼</button><button class="sm red" data-tx="${i}" type="button">حذف</button></span></div>`).join("");
    wire($("tkl"),"[data-tk]",e=>e.oninput=()=>{TK[+e.dataset.tk]=e.value});
    wire($("tkl"),"[data-tu]",b=>b.onclick=()=>{if(mvArr(TK,+b.dataset.tu,-1))draw()});wire($("tkl"),"[data-td]",b=>b.onclick=()=>{if(mvArr(TK,+b.dataset.td,1))draw()});
    wire($("tkl"),"[data-tx]",b=>b.onclick=()=>{TK.splice(+b.dataset.tx,1);draw()})};
   $("tkadd").onclick=()=>{TK.push("");draw()};draw()},
  {rows:()=>{const r=[{key:"ticker_items",value:JSON.stringify(TK.map(t=>t.trim()).filter(Boolean))},{key:"ticker_on",value:$("tkon").checked?"1":"0"}];if($("tkdef").checked)r.push({key:"ticker_bg",value:""},{key:"ticker_fg",value:""});return r}})},
 hero(){
  const SL=jparse("hero_slides").map(x=>({img:x.img||"",img2:x.img2||"",alt:x.alt||"",btns:(x.btns||[]).slice(0,2).map(b=>({text:b.text||"",link:b.link||""}))}));
  const isKnown=v=>v==="/"||v==="/products"||v==="/wholesale"||D.cats.some(c=>c.slug&&"/c/"+c.slug===v);
  const linkOpts=sel=>{const base=[["/","الصفحة الرئيسية"],["/products","كل المنتجات"],["/wholesale","طلب جملة"]].concat(D.cats.filter(c=>c.slug).map(c=>["/c/"+c.slug,"قسم: "+c.name]));
   const known=base.some(o=>o[0]===sel);return base.map(o=>`<option value="${esc(o[0])}" ${o[0]===sel?"selected":""}>${esc(o[1])}</option>`).join("")+`<option value="__custom" ${sel&&!known?"selected":""}>رابط آخر...</option>`};
  lkPage("سلايدر البانر",`<div class="box"><p class="hint">كل شريحة: صورة + زر أو زرين بنص من اختيارك ووجهة تختارها. تتحرك تلقائياً وتتوقف عند اللمس، ويمكن سحبها بالإصبع. الصورة الأساسية مربعة للموبايل (يفضّل 1080×1080)، وصورة الكمبيوتر العريضة اختيارية (يفضّل 1920×720).</p><div id="hsl"></div><button class="sm gray" id="hsadd" type="button">+ شريحة جديدة</button>
   <div class="row"><div><label>ثواني بقاء كل شريحة (1 إلى 10)</label><input data-k="hero_interval" inputmode="decimal" value="${esc(D.settings.hero_interval||"2")}"></div></div></div>
   <div class="box"><h3>البانر البسيط (يظهر فقط عند عدم وجود شرائح)</h3>${F([["hero_title","العنوان"],["hero_subtitle","النص"]])}<div class="row">${F([["hero_cta_text","نص الزر"],["hero_cta_link","رابط الزر (مثال /products)","ltr"],["hero_image_url","صورة البانر","img"]])}</div></div>`,
  ()=>{const draw=()=>{$("hsl").innerHTML=SL.map((s,i)=>`<div class="lay" style="display:block"><div class="row" style="align-items:center"><b>شريحة ${i+1}</b><span>${s.img?`<img src="${esc(s.img)}" height="44" alt="">`:"بدون صورة"}</span><button class="sm gray" data-su="${i}" type="button">▲</button><button class="sm gray" data-sd="${i}" type="button">▼</button><button class="sm red" data-sx="${i}" type="button">حذف</button></div>
    <label>الصورة (مربعة للموبايل)</label><input type="file" accept="image/*" data-si="${i}">
    <label>صورة الكمبيوتر العريضة (اختيارية) ${s.img2?`<img src="${esc(s.img2)}" height="30" alt=""> <button class="sm gray" data-s2x="${i}" type="button">إزالة</button>`:""}</label><input type="file" accept="image/*" data-s2="${i}">
    ${[0,1].map(j=>{const b=s.btns[j];if(!b)return j===0||s.btns[0]?`<button class="sm gray" data-sb="${i}" type="button">+ إضافة زر</button>`:"";
     const known=isKnown(b.link)||!b.link;return `<div class="row"><div><label>نص الزر ${j+1}</label><input data-bt="${i}:${j}" value="${esc(b.text)}" maxlength="40"></div><div><label>الوجهة</label><select data-bl="${i}:${j}">${linkOpts(b.link||"/products")}</select><input data-bc="${i}:${j}" dir="ltr" placeholder="/page أو https://..." value="${known?"":esc(b.link)}" style="${known?"display:none":""}"></div><button class="sm red" data-bx="${i}:${j}" type="button">×</button></div>`}).join("")}</div>`).join("")||'<p class="hint">لا توجد شرائح بعد.</p>';
   const q=(s,f)=>wire($("hsl"),s,f);
   q("[data-su]",b=>b.onclick=()=>{if(mvArr(SL,+b.dataset.su,-1))draw()});q("[data-sd]",b=>b.onclick=()=>{if(mvArr(SL,+b.dataset.sd,1))draw()});
   q("[data-sx]",b=>b.onclick=()=>{SL.splice(+b.dataset.sx,1);draw()});q("[data-s2x]",b=>b.onclick=()=>{SL[+b.dataset.s2x].img2="";draw()});
   q("[data-sb]",b=>b.onclick=()=>{SL[+b.dataset.sb].btns.push({text:"",link:"/products"});draw()});
   q("[data-bx]",b=>b.onclick=()=>{const [i,j]=b.dataset.bx.split(":").map(Number);SL[i].btns.splice(j,1);draw()});
   q("[data-bt]",e=>e.oninput=()=>{const [i,j]=e.dataset.bt.split(":").map(Number);SL[i].btns[j].text=e.value});
   q("[data-bl]",e=>{const [i,j]=e.dataset.bl.split(":").map(Number);if(e.value!=="__custom"&&!SL[i].btns[j].link)SL[i].btns[j].link=e.value;
    e.onchange=()=>{const c=document.querySelector(`#hsl [data-bc="${i}:${j}"]`);if(e.value==="__custom"){c.style.display="";SL[i].btns[j].link=c.value}else{c.style.display="none";SL[i].btns[j].link=e.value}}});
   q("[data-bc]",e=>e.oninput=()=>{const [i,j]=e.dataset.bc.split(":").map(Number);SL[i].btns[j].link=e.value.trim()});
   const up=(attr,field)=>q("["+attr+"]",e=>e.onchange=async()=>{const f=e.files[0];if(!f)return;flash("lm","جاري رفع الصورة...",true);try{const sm=await shrink(f);SL[+e.getAttribute(attr)][field]=await upload(sm,"hero");draw();flash("lm","تم رفع الصورة. اضغط حفظ.",true)}catch(x){flash("lm","فشل رفع الصورة")}});
   up("data-si","img");up("data-s2","img2")};
   $("hsadd").onclick=()=>{SL.push({img:"",img2:"",alt:"",btns:[]});draw()};draw()},
  {check:()=>{for(const [i,s] of SL.entries()){if(!s.img)return "الشريحة "+(i+1)+" بدون صورة. ارفع صورة أو احذفها.";
     for(const b of s.btns){if(!b.text.trim()||!b.link)return "الشريحة "+(i+1)+": اكتب نص الزر أو احذفه.";if(!/^(\/(?!\/)|https:\/\/)/.test(b.link))return "الشريحة "+(i+1)+": الرابط لازم يبدأ بـ / أو https://"}}
    const e=$("lk").querySelector('[data-k="hero_interval"]');e.value=String(Math.min(10,Math.max(1,num(e.value)||2)))},
   rows:()=>[{key:"hero_slides",value:JSON.stringify(SL.map(s=>({img:s.img,img2:s.img2,alt:s.alt,btns:s.btns.map(b=>({text:b.text.trim(),link:b.link}))})))}]})},
 intro(){
  homeTabs("intro");lkPage("شريط التعريف بالمتجر",`<div class="box"><p class="hint">شريط ملوّن متحرك تحت البانر. عدّل النص كما تريد أو أوقفه.</p><label><input type="checkbox" id="ion" ${D.settings.intro_on==="0"?"":"checked"} style="width:auto"> إظهار الشريط</label>
   <label>النص</label><textarea data-k="intro_text" rows="4" maxlength="400">${esc(D.settings.intro_text===undefined?INTRO_DEF:D.settings.intro_text)}</textarea></div>`,null,{rows:()=>[{key:"intro_on",value:$("ion").checked?"1":"0"}]})},
 reviews(){
  homeTabs("reviews");const RV=jparse("reviews").map(x=>({img:x.img||"",name:x.name||"",text:x.text||""}));
  lkPage("آراء العملاء",`<div class="box"><p class="hint">ارفع صور محادثات واتساب أو أي صور، أو اكتب الرأي بنفسك. تظهر كشرائط قابلة للسحب. لا يوجد أي رأي جاهز، والقسم يختفي إن كان فارغاً.</p>
   <label>عنوان القسم</label><input data-k="reviews_title" value="${esc(D.settings.reviews_title===undefined?"آراء عملائنا":D.settings.reviews_title)}" maxlength="80"><div id="rvl"></div><button class="sm gray" id="rvadd" type="button">+ رأي جديد</button></div>`,
  ()=>{const draw=()=>{$("rvl").innerHTML=RV.map((r,i)=>`<div class="lay" style="display:block"><div class="row" style="align-items:center"><b>${i+1}</b><span>${r.img?`<img src="${esc(r.img)}" height="56" alt="">`:""}</span><button class="sm gray" data-ru="${i}" type="button">▲</button><button class="sm gray" data-rd="${i}" type="button">▼</button><button class="sm red" data-rx="${i}" type="button">حذف</button></div>
    <label>صورة (اختيارية) ${r.img?`<button class="sm gray" data-rix="${i}" type="button">إزالة الصورة</button>`:""}</label><input type="file" accept="image/*" data-ri="${i}">
    <label>اسم العميل (اختياري)</label><input data-rn="${i}" value="${esc(r.name)}" maxlength="60"><label>نص الرأي (اختياري)</label><textarea data-rt="${i}" rows="2" maxlength="500">${esc(r.text)}</textarea></div>`).join("")||'<p class="hint">لا توجد آراء بعد.</p>';
   const q=(s,f)=>wire($("rvl"),s,f);
   q("[data-ru]",b=>b.onclick=()=>{if(mvArr(RV,+b.dataset.ru,-1))draw()});q("[data-rd]",b=>b.onclick=()=>{if(mvArr(RV,+b.dataset.rd,1))draw()});
   q("[data-rx]",b=>b.onclick=()=>{RV.splice(+b.dataset.rx,1);draw()});q("[data-rix]",b=>b.onclick=()=>{RV[+b.dataset.rix].img="";draw()});
   q("[data-rn]",e=>e.oninput=()=>{RV[+e.dataset.rn].name=e.value});q("[data-rt]",e=>e.oninput=()=>{RV[+e.dataset.rt].text=e.value});
   q("[data-ri]",e=>e.onchange=async()=>{const f=e.files[0];if(!f)return;flash("lm","جاري رفع الصورة...",true);try{const sm=await shrink(f);RV[+e.dataset.ri].img=await upload(sm,"reviews");draw();flash("lm","تم رفع الصورة. اضغط حفظ.",true)}catch(x){flash("lm","فشل رفع الصورة")}})};
   $("rvadd").onclick=()=>{RV.push({img:"",name:"",text:""});draw()};draw()},
  {check:()=>{const i=RV.findIndex(r=>!r.img&&!r.text.trim());if(i>=0)return "الرأي "+(i+1)+" فارغ. أضف صورة أو نصاً أو احذفه."},rows:()=>[{key:"reviews",value:JSON.stringify(RV.map(r=>({img:r.img,name:r.name.trim(),text:r.text.trim()})))}]})},
 chats(){
  homeTabs("chats");const CH=jparse("chats").map(c=>({msgs:(Array.isArray(c.msgs)?c.msgs:[]).map(m=>({d:m.d==="out"?"out":"in",t:m.t||"",tm:m.tm||""}))}));
  lkPage("محادثات العملاء (واتساب)",`<div class="box"><p class="hint">كل محادثة بتظهر كشاشة شات واتساب بشارة "عميل موثّق". كل رسالة إما من العميل (أبيض) أو من المتجر (أخضر). القسم بيظهر في الرئيسية بين الأقسام، وتقدر تخفيه أو تغيّر مكانه من تبويب "الترتيب". اكتب نصوص حقيقية بس.</p>
   <label>عنوان القسم</label><input data-k="chats_title" value="${esc(D.settings.chats_title===undefined?"من محادثات عملاء مطبخي بالجملة":D.settings.chats_title)}" maxlength="100"><label>سطر تحت العنوان</label><input data-k="chats_sub" value="${esc(D.settings.chats_sub===undefined?"آراء وانطباعات حقيقية لعملاء بعد استلام أوردراتهم (اسحب لرؤية المزيد)":D.settings.chats_sub)}" maxlength="160">
   <label><input type="checkbox" id="chon" ${D.settings.chats_on==="0"?"":"checked"}> إظهار القسم في الصفحة الرئيسية</label><div id="chl"></div><button class="sm gray" id="chadd" type="button">+ محادثة جديدة</button></div>`,
  ()=>{const draw=()=>{$("chl").innerHTML=CH.map((c,i)=>`<div class="lay" style="display:block"><div class="row" style="align-items:center"><b>محادثة ${i+1}</b><button class="sm gray" data-cu="${i}" type="button">▲</button><button class="sm gray" data-cd="${i}" type="button">▼</button><button class="sm red" data-cx="${i}" type="button">حذف المحادثة</button></div>
    ${c.msgs.map((m,j)=>`<div class="row" style="align-items:flex-start;margin-top:6px"><select data-md="${i}.${j}"><option value="in" ${m.d==="in"?"selected":""}>العميل</option><option value="out" ${m.d==="out"?"selected":""}>المتجر</option></select><textarea data-mt="${i}.${j}" rows="2" maxlength="600" style="flex:1">${esc(m.t)}</textarea><input data-mm="${i}.${j}" value="${esc(m.tm)}" placeholder="الوقت مثال ١٠:٤٦ ص" maxlength="12" style="max-width:120px"><button class="sm red" data-mx="${i}.${j}" type="button">x</button></div>`).join("")}
    <button class="sm gray" data-ma="${i}" type="button">+ رسالة</button></div>`).join("")||'<p class="hint">لا توجد محادثات.</p>';
   const q=(s,f)=>wire($("chl"),s,f),ix=e=>e.split(".").map(Number);
   q("[data-cu]",b=>b.onclick=()=>{if(mvArr(CH,+b.dataset.cu,-1))draw()});q("[data-cd]",b=>b.onclick=()=>{if(mvArr(CH,+b.dataset.cd,1))draw()});q("[data-cx]",b=>b.onclick=async()=>{if(await uiConfirm("حذف المحادثة؟")){CH.splice(+b.dataset.cx,1);draw()}});
   q("[data-ma]",b=>b.onclick=()=>{const m=CH[+b.dataset.ma].msgs;m.push({d:m.length&&m[m.length-1].d==="in"?"out":"in",t:"",tm:""});draw()});
   q("[data-mx]",b=>b.onclick=()=>{const[i,j]=ix(b.dataset.mx);CH[i].msgs.splice(j,1);draw()});
   q("[data-md]",e=>e.onchange=()=>{const[i,j]=ix(e.dataset.md);CH[i].msgs[j].d=e.value});q("[data-mt]",e=>e.oninput=()=>{const[i,j]=ix(e.dataset.mt);CH[i].msgs[j].t=e.value});q("[data-mm]",e=>e.oninput=()=>{const[i,j]=ix(e.dataset.mm);CH[i].msgs[j].tm=e.value})};
   $("chadd").onclick=()=>{CH.push({msgs:[{d:"in",t:"",tm:""},{d:"out",t:"",tm:""}]});draw()};draw()},
  {check:()=>{const i=CH.findIndex(c=>!c.msgs.some(m=>m.t.trim()));if(i>=0)return "المحادثة "+(i+1)+" مفيهاش رسايل. اكتب رسالة أو احذفها."},rows:()=>[{key:"chats",value:JSON.stringify(CH.map(c=>({msgs:c.msgs.filter(m=>m.t.trim()).map(m=>({d:m.d,t:m.t.trim(),tm:m.tm.trim()}))})))},{key:"chats_on",value:$("chon").checked?"1":"0"}]})},
 home(){({order:LKP.h_order,trust:LKP.h_trust,intro:LKP.intro,reviews:LKP.reviews,chats:LKP.chats,cats:LKP.h_cats,cgrid:LKP.h_cgrid}[lkTab]||LKP.h_order)()},
 h_order(){
  homeTabs("order");layout=null;const Ly=getLayout();
  const nm=x=>(D.cats.find(c=>c.slug===x)||{}).name||"";const rid=()=>"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
  Ly.forEach(x=>{if(CUSTOM[x.k]&&!x.id)x.id=rid()});
  const OPEN={};const lname=x=>x.k==="catrow"?"صف أقسام: "+((x.items||[]).map(i=>nm(i.slug)).filter(Boolean).join(" + ")||"اختر الأقسام"):x.k==="cat"?"قسم منتجات: "+(nm(x.slug)||"اختر قسم"):x.k==="text"?"نبذة/نص: "+(x.title||"بدون عنوان"):x.k==="banner"?"بانر صورة":x.k==="code"?"كود / HTML":x.k==="video"?"فيديو: "+(x.title||x.url||"بدون رابط"):SECS[x.k];
  lkPage("الصفحة الرئيسية: الأقسام والترتيب",`<div class="box"><p class="hint">اسحب القسم من علامة ⋮⋮ لفوق أو لتحت (أو استخدم الأسهم). تقدر تخفي أو تحذف أي قسم (حتى التعريف وآراء العملاء) وترجعه تاني من "+ إضافة قسم". الشارة بتوضح نوع كل قسم. "تعديل" بيفتح إعدادات القسم. "+ إضافة قسم" بيضيف قسم جديد. البانر المتحرك والشريط العلوي ثابتين في الأعلى. بعد ما تخلص اضغط حفظ.</p><div id="lay"></div><div style="margin-top:10px"><button class="sm" id="addsec" type="button">+ إضافة قسم</button></div><div id="addm" class="box" hidden style="margin-top:8px"><b>اختار نوع القسم اللي تضيفه:</b><div id="addb" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"></div></div><datalist id="lnkl">${["/","/products","/wholesale"].concat(D.cats.filter(c=>c.slug).map(c=>"/c/"+c.slug)).map(v=>`<option value="${esc(v)}">`).join("")}</datalist></div>`,
  ()=>{
   const editor=(x,i)=>{
    const bgT=`<label><input type="checkbox" data-fbg="${i}" ${x.bg?"checked":""} style="width:auto"> لون خلفية للقسم</label> <input type="color" data-f="bg" data-i="${i}" value="${esc(x.bg||"#f3e9df")}" style="width:60px;padding:2px;margin:0">`;
    if(x.k==="cat")return `<label>القسم</label><select data-f="slug" data-i="${i}"><option value="">اختر القسم</option>${D.cats.filter(c=>c.slug).map(c=>`<option value="${esc(c.slug)}" ${c.slug===x.slug?"selected":""}>${esc(c.name)}</option>`).join("")}</select>
     <label>عنوان القسم (اختياري، الافتراضي اسم القسم)</label><input data-f="title" data-i="${i}" maxlength="60" value="${esc(x.title||"")}">
     <div class="row"><div><label>شكل العرض</label><select data-f="layout" data-i="${i}"><option value="grid" ${x.layout!=="scroll"?"selected":""}>شبكة</option><option value="scroll" ${x.layout==="scroll"?"selected":""}>سلايدر أفقي</option></select></div>
     <div><label>منتجات في الصف (موبايل)</label><select data-f="cols" data-i="${i}" data-num="1">${[1,2,3].map(n=>`<option ${n===(+x.cols||2)?"selected":""}>${n}</option>`).join("")}</select></div>
     <div><label>عدد المنتجات</label><select data-f="n" data-i="${i}" data-num="1">${[4,6,8,10,12,16,20,24].map(n=>`<option ${n===(+x.n||8)?"selected":""}>${n}</option>`).join("")}</select></div></div>
     <label><input type="checkbox" data-f="more" data-i="${i}" ${x.more===false?"":"checked"} style="width:auto"> زر "عرض الكل"</label><div>${bgT}</div>`;
    if(x.k==="catrow"){x.items=x.items||[];const n=Math.min(4,Math.max(1,+x.cols||2));while(x.items.length<n)x.items.push({slug:"",t:""});
     return `<label>كام قسم جنب بعض في الصف؟</label><select data-f="cols" data-i="${i}" data-num="1">${[1,2,3,4].map(c=>`<option ${c===n?"selected":""}>${c}</option>`).join("")}</select><label>عنوان فوق الصف (اختياري)</label><input data-f="title" data-i="${i}" maxlength="60" value="${esc(x.title||"")}">`+x.items.slice(0,n).map((it,j)=>`<div class="box" style="margin:8px 0"><b>القسم ${j+1}</b><select data-ci="${i}:${j}"><option value="">اختر القسم</option>${D.cats.filter(c=>c.slug).map(c=>`<option value="${esc(c.slug)}" ${c.slug===it.slug?"selected":""}>${esc(c.name)}</option>`).join("")}</select><input data-ct="${i}:${j}" maxlength="120" placeholder="سطر تعريف قصير تحت القسم (اختياري)" value="${esc(it.t||"")}"></div>`).join("")+`<p class="hint">ضيف تحت الصف قسم "نبذة / نص" أو بانر صورة بالترتيب اللي تحبه. الزائر يدخل القسم من الصورة، أو من زر "متجر" تحت.</p>`}
    if(x.k==="text")return `<label>العنوان</label><input data-f="title" data-i="${i}" maxlength="80" value="${esc(x.title||"")}"><label>النص</label><textarea data-f="body" data-i="${i}" rows="4" maxlength="1500">${esc(x.body||"")}</textarea><div>${bgT}</div>`;
    if(x.k==="code")return `<label>كود HTML / CSS / JavaScript</label><textarea data-f="html" data-i="${i}" dir="ltr" rows="10" maxlength="20000" style="font-family:monospace;font-size:13px">${esc(x.html||"")}</textarea><p class="hint">الكود بيشتغل جوه إطار معزول (sandbox): ما يقدرش يقرا سلة العميل ولا بيانات المتجر ولا يغير باقي الصفحة. الروابط بتفتح في تبويب جديد. محتوى الكود عام (أي حد يشوفه).</p>`;
    if(x.k==="video")return `<label>رابط فيديو يوتيوب</label><input data-f="url" data-i="${i}" dir="ltr" maxlength="200" placeholder="https://www.youtube.com/watch?v=..." value="${esc(x.url||"")}"><label>عنوان فوق الفيديو (اختياري)</label><input data-f="title" data-i="${i}" maxlength="80" value="${esc(x.title||"")}"><p class="hint">يوتيوب بس (youtube.com أو youtu.be). الفيديو بيشتغل جوه الصفحة.</p>`;
    if(x.k==="banner")return `<label>الصورة ${x.img?`<img src="${esc(x.img)}" height="40" alt="">`:""}</label><input type="file" accept="image/*" data-bi="${i}"><label>وصف الصورة (اختياري)</label><input data-f="alt" data-i="${i}" maxlength="120" value="${esc(x.alt||"")}"><label>رابط عند الضغط (اختياري، يبدأ بـ / أو https://)</label><input data-f="link" data-i="${i}" list="lnkl" dir="ltr" value="${esc(x.link||"")}">`;
    return `<p class="hint">القسم ده جاهز ومعموله تعديل من تبويبه فوق (مثلاً: شريط التعريف، آراء العملاء، محادثات واتساب، شبكة الأقسام). هنا تقدر تظهره أو تخفيه وتحركه.</p>`};
   const draw=()=>{$("lay").innerHTML=Ly.map((x,i)=>{const id=x.id||x.k;return `<div class="lay sec-row" data-i="${i}" style="flex-wrap:wrap;align-items:center"><span data-dh="${i}" title="اسحب" style="cursor:grab;touch-action:none;padding:6px 10px;font-size:20px;user-select:none">⋮⋮</span><input type="checkbox" data-on="${i}" ${x.on?"checked":""}><span class="tb" style="background:#f3e9df;border-radius:12px;padding:2px 8px;font-size:12px;white-space:nowrap">${(BADGE[x.k]||["▫",""])[0]} ${(BADGE[x.k]||["",""])[1]}</span><span style="flex:1;min-width:110px">${esc(lname(x))}</span><button class="sm gray" data-u="${i}" type="button">▲</button><button class="sm gray" data-w="${i}" type="button">▼</button><button class="sm" data-ed="${i}" type="button">تعديل</button><button class="sm red" data-rm="${i}" type="button">حذف</button><div style="flex-basis:100%" ${OPEN[id]?"":"hidden"}>${OPEN[id]?editor(x,i):""}</div></div>`}).join("");
    const q=(sel,f)=>wire($("lay"),sel,f);
    q("[data-on]",c=>c.onchange=()=>{Ly[+c.dataset.on].on=c.checked});q("[data-u]",b=>b.onclick=()=>{if(mvArr(Ly,+b.dataset.u,-1))draw()});q("[data-w]",b=>b.onclick=()=>{if(mvArr(Ly,+b.dataset.w,1))draw()});
    q("[data-ed]",b=>b.onclick=()=>{const x=Ly[+b.dataset.ed],id=x.id||x.k;OPEN[id]=!OPEN[id];draw()});
    q("[data-rm]",b=>b.onclick=async()=>{if(await uiConfirm("حذف القسم ده من الصفحة الرئيسية؟ تقدر ترجعه تاني من إضافة قسم.")){Ly.splice(+b.dataset.rm,1);draw()}});
    q("[data-f]",e=>{const f=()=>{const x=Ly[+e.dataset.i];x[e.dataset.f]=e.type==="checkbox"?e.checked:e.dataset.num?+e.value:e.value;if(e.dataset.f==="cols"&&x.k==="catrow"){x.items=x.items||[];while(x.items.length<x.cols)x.items.push({slug:"",t:""})}if(e.dataset.f==="bg"&&!document.querySelector(`#lay [data-fbg="${e.dataset.i}"]`).checked)x.bg=""};e.addEventListener(e.tagName==="SELECT"||e.type==="checkbox"?"change":"input",f);if(["slug","title","cols"].includes(e.dataset.f))e.addEventListener("change",()=>draw())});
    q("[data-ci]",e=>e.onchange=()=>{const[i,j]=e.dataset.ci.split(":").map(Number);Ly[i].items[j].slug=e.value;draw()});q("[data-ct]",e=>e.oninput=()=>{const[i,j]=e.dataset.ct.split(":").map(Number);Ly[i].items[j].t=e.value});
    q("[data-fbg]",c=>c.onchange=()=>{const x=Ly[+c.dataset.fbg];x.bg=c.checked?document.querySelector(`#lay [data-f="bg"][data-i="${c.dataset.fbg}"]`).value:""});
    q("[data-bi]",e=>e.onchange=async()=>{const f=e.files[0];if(!f)return;flash("lm","جاري رفع الصورة...",true);try{const sm=await shrink(f);Ly[+e.dataset.bi].img=await upload(sm,"home");draw();flash("lm","تم رفع الصورة. اضغط حفظ.",true)}catch(x){flash("lm","فشل رفع الصورة")}});
    q("[data-dh]",h=>h.onpointerdown=e=>{e.preventDefault();const row=h.closest(".sec-row");h.setPointerCapture(e.pointerId);row.style.opacity=".55";const box=$("lay");
     h.onpointermove=ev=>{const rows=[...box.children].filter(r=>r!==row);const t=rows.find(r=>{const b=r.getBoundingClientRect();return ev.clientY<b.top+b.height/2});if(t){if(row.nextSibling!==t)box.insertBefore(row,t)}else if(box.lastChild!==row)box.appendChild(row)};
     const end=()=>{h.onpointermove=h.onpointerup=h.onpointercancel=null;const order=[...box.children].map(r=>+r.dataset.i);const nl=order.map(i=>Ly[i]);Ly.splice(0,Ly.length,...nl);draw()};h.onpointerup=end;h.onpointercancel=end})};
   const ADDT=[["intro","intro"],["reviews","reviews"],["chats","chats"],["catrow","catrow"],["cat","cat"],["video","video"],["banner","banner"],["text","text"],["code","code"],["featured","featured"],["latest","latest"],["trust","trust"],["about","about"]];
   const ADDL={intro:"بطاقة التعريف",reviews:"آراء العملاء (صور/نص)",chats:"آراء محادثات واتساب",catrow:"صف أقسام (مجموعات)",cat:"منتجات من قسم",video:"فيديو يوتيوب",banner:"بانر صورة",text:"نبذة / نص",code:"كود / HTML",featured:"المنتجات المميزة",latest:"أحدث المنتجات",trust:"شريط المميزات",about:"نبذة عن المتجر"};
   const SINGLE=["intro","reviews","chats","featured","latest","trust","about"];
   const drawAdd=()=>{$("addb").innerHTML=ADDT.filter(([k])=>!SINGLE.includes(k)||!Ly.some(y=>y.k===k)).map(([k])=>`<button class="sm gray" data-add="${k}" type="button">${(BADGE[k]||["",""])[0]} ${ADDL[k]}</button>`).join("");
    wire($("addb"),"[data-add]",b=>b.onclick=()=>{const k=b.dataset.add,x={k,on:true};if(CUSTOM[k])x.id=rid();if(k==="catrow")Object.assign(x,{cols:2,title:"",items:[{slug:"",t:""},{slug:"",t:""}]});if(k==="cat")Object.assign(x,{slug:"",title:"",layout:"grid",cols:2,n:8,more:true,bg:""});if(k==="text")Object.assign(x,{title:"",body:"",bg:""});if(k==="banner")Object.assign(x,{img:"",alt:"",link:""});if(k==="video")Object.assign(x,{url:"",title:""});if(k==="code")Object.assign(x,{html:""});
     const at=Ly.findIndex(y=>y.k==="about");Ly.splice(at>=0?at:Ly.length,0,x);if(CUSTOM[k])OPEN[x.id]=true;$("addm").hidden=true;draw();setTimeout(()=>{const r=document.querySelector(`#lay [data-i="${Ly.indexOf(x)}"]`);r&&r.scrollIntoView({block:"center"})},50)})};
   $("addsec").onclick=()=>{drawAdd();$("addm").hidden=!$("addm").hidden};
   draw()},
  {check:()=>{for(const x of Ly){if(!x.on)continue;if(x.k==="catrow"&&(x.items||[]).slice(0,+x.cols||2).some(i=>!i.slug))return "في صف أقسام فيه خانة قسم فاضية. اختار القسم أو قلل العدد أو احذف الصف.";if(x.k==="cat"&&!x.slug)return "في قسم منتجات من غير ما تختار القسم. اختار القسم أو احذفه.";if(x.k==="code"&&!(x.html||"").trim())return "في قسم كود فاضي. اكتب الكود أو احذفه.";if(x.k==="video"&&!/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))[A-Za-z0-9_-]{11}/.test(x.url||""))return "رابط الفيديو لازم يكون رابط يوتيوب صحيح.";if(x.k==="banner"&&!x.img)return "في بانر من غير صورة. ارفع صورة أو احذفه.";if(x.k==="banner"&&x.link&&!/^(\/(?!\/)|https:\/\/)/.test(x.link))return "رابط البانر لازم يبدأ بـ / أو https://";if(x.k==="text"&&!(x.title||"").trim()&&!(x.body||"").trim())return "في قسم نص فاضي. اكتب فيه أو احذفه."}},
   rows:()=>[{key:"home_layout",value:JSON.stringify(Ly.map(x=>{const o={...x};if(o.title!=null)o.title=String(o.title).trim();return o}))},{key:"home_layout_v",value:"2"}],after:()=>{layout=null}})},
 h_cats(){
  homeTabs("cats");
  let CS=jparse("home_cat_sections").filter(x=>x&&D.cats.some(c=>c.slug===x.slug)).map(x=>({slug:x.slug,on:true,n:+x.n||8}));
  D.cats.filter(c=>c.slug&&!CS.some(x=>x.slug===c.slug)).forEach(c=>CS.push({slug:c.slug,on:false,n:8}));
  lkPage("أقسام المنتجات في الرئيسية",`<div class="box"><p class="hint">اختر الأقسام (مطبخ، الأكثر رواجاً، تنظيف، أجهزة كهربائية...) التي تظهر منتجاتها في الصفحة الرئيسية، ورتّبها، وحدد عدد المنتجات لكل قسم. تُضاف الأقسام من شاشة "الأقسام".</p><div id="csl"></div></div>`,
  ()=>{const nm=s=>(D.cats.find(c=>c.slug===s)||{}).name||s;
   const d2=()=>{$("csl").innerHTML=CS.map((x,i)=>`<div class="lay"><input type="checkbox" data-co="${i}" ${x.on?"checked":""}><span>${esc(nm(x.slug))}</span><select data-cn="${i}" style="width:auto;margin:0">${[4,6,8,12].map(n=>`<option ${n===x.n?"selected":""}>${n}</option>`).join("")}</select><button class="sm gray" data-cu="${i}" type="button">▲</button><button class="sm gray" data-cd="${i}" type="button">▼</button></div>`).join("")||'<p class="hint">أضف أقساماً من شاشة الأقسام أولاً.</p>';
    wire($("csl"),"[data-co]",c=>c.onchange=()=>{CS[+c.dataset.co].on=c.checked});wire($("csl"),"[data-cn]",c=>c.onchange=()=>{CS[+c.dataset.cn].n=+c.value});
    wire($("csl"),"[data-cu]",b=>b.onclick=()=>{if(mvArr(CS,+b.dataset.cu,-1))d2()});wire($("csl"),"[data-cd]",b=>b.onclick=()=>{if(mvArr(CS,+b.dataset.cd,1))d2()})};d2()},
  {rows:()=>[{key:"home_cat_sections",value:JSON.stringify(CS.filter(x=>x.on).map(x=>({slug:x.slug,n:x.n})))}]})},
 h_cgrid(){
  homeTabs("cgrid");
  let G={cols:2,items:[]};try{const j=JSON.parse(D.settings.home_cat_grid||"null");if(j&&Array.isArray(j.items)){G.cols=[1,2,3].includes(+j.cols)?+j.cols:2;G.items=j.items.filter(x=>x&&D.cats.some(c=>c.slug===x.slug)).map(x=>({slug:x.slug,on:x.on!==false,t:x.t||""}))}}catch(e){}
  const seeded=G.items.length>0;
  D.cats.filter(c=>c.slug&&!G.items.some(x=>x.slug===c.slug)).forEach(c=>G.items.push({slug:c.slug,on:!seeded&&c.show_home!==false,t:""}));
  lkPage("شبكة الأقسام (بالصور)",`<div class="box"><p class="hint">دي الشبكة اللي بتظهر في الصفحة الرئيسية. رتّب الأقسام بالأسهم (فوق/تحت)، اختار كام قسم في الصف، واكتب سطر تعريف قصير تحت كل قسم (اختياري). القسم المقفول مش بيظهر.</p><label>كام قسم في الصف؟</label><select id="gcols" style="width:auto"><option value="1">قسم واحد في الصف</option><option value="2">قسمين في الصف</option><option value="3">3 أقسام في الصف</option></select><div id="gl"></div><p class="hint">الأقسام الجديدة تتضاف من شاشة "الأقسام". أماكن القسم في الشبكة: الصف الأول هو أول عنصرين مثلاً لو اخترت قسمين في الصف.</p></div>`,
  ()=>{$("gcols").value=String(G.cols);$("gcols").onchange=()=>{G.cols=+$("gcols").value};
   const nm=s=>(D.cats.find(c=>c.slug===s)||{}).name||s;
   const d=()=>{$("gl").innerHTML=G.items.map((x,i)=>`<div class="lay" style="flex-wrap:wrap"><input type="checkbox" data-go="${i}" ${x.on?"checked":""}><b>${esc(nm(x.slug))}</b><button class="sm gray" data-gu="${i}" type="button">▲</button><button class="sm gray" data-gd="${i}" type="button">▼</button><input data-gt="${i}" value="${esc(x.t)}" maxlength="120" placeholder="سطر تعريف قصير (اختياري)" style="flex-basis:100%;margin:4px 0 0"></div>`).join("");
    wire($("gl"),"[data-go]",c=>c.onchange=()=>{G.items[+c.dataset.go].on=c.checked});wire($("gl"),"[data-gt]",c=>c.oninput=()=>{G.items[+c.dataset.gt].t=c.value});
    wire($("gl"),"[data-gu]",b=>b.onclick=()=>{if(mvArr(G.items,+b.dataset.gu,-1))d()});wire($("gl"),"[data-gd]",b=>b.onclick=()=>{if(mvArr(G.items,+b.dataset.gd,1))d()})};d()},
  {rows:()=>[{key:"home_cat_grid",value:JSON.stringify({cols:G.cols,items:G.items.map(x=>({slug:x.slug,on:x.on,t:x.t.trim()}))})}]})},
 h_trust(){
  homeTabs("trust");
  lkPage("شريط المميزات",`<div class="box"><p class="hint">مربعات صغيرة في الصفحة الرئيسية. اترك العنوان فارغاً لإخفاء المربع. اكتب فقط ما هو صحيح فعلاً في متجرك.</p>${[1,2,3,4].map(n=>`<div class="row"><div>${F([["trust"+n+"_t","عنوان "+n]])}</div><div>${F([["trust"+n+"_d","وصف "+n]])}</div></div>`).join("")}</div>`)},
 logo(){
  lkPage("اللوجو",`<div class="box">${F([["logo_url","اللوجو (يظهر في أعلى المتجر)","img"]])}
   <label>حجم اللوجو</label><select data-k="logo_size">${[["s","صغير"],["m","متوسط"],["l","كبير"]].map(o=>`<option value="${o[0]}" ${(D.settings.logo_size||"m")===o[0]?"selected":""}>${o[1]}</option>`).join("")}</select>
   ${F([["favicon_url","أيقونة المتجر (تظهر في تبويب المتصفح، مربعة، يفضّل 256×256)","img"]])}
   <p class="hint">إن لم ترفع أيقونة يُستخدم اللوجو. اسم المتجر والشعار النصي يُعدّلان من الإعدادات.</p>${F([["store_name","اسم المتجر"],["tagline","شعار نصي قصير"]])}</div>`)},
 colors(){
  lkPage("ألوان المتجر",`<div class="box"><div class="row">${F([["primary_color","اللون الأساسي (الهيدر والعناوين)","color"],["accent_color","لون الأزرار","color"],["bg_color","لون خلفية الصفحات","color"]])}</div>
   <label><input type="checkbox" id="bgdef" style="width:auto" ${D.settings.bg_color?"":"checked"}> استخدام خلفية المتجر الافتراضية الدافئة</label></div>`,null,{rows:()=>$("bgdef").checked?[{key:"bg_color",value:""}]:[]})},
 fonts(){
  const FN=[["Cairo","Cairo"],["Tajawal","Tajawal"],["Almarai","Almarai"],["IBM Plex Sans Arabic","IBM Plex Sans Arabic"],["Noto Kufi Arabic","Noto Kufi Arabic"],["Changa","Changa"]];
  if(!document.getElementById("fontprev")){const l=document.createElement("link");l.id="fontprev";l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?"+["Cairo:wght@400;700","Tajawal:wght@400;700","Almarai:wght@400;700","IBM+Plex+Sans+Arabic:wght@400;700","Noto+Kufi+Arabic:wght@400;700","Changa:wght@400;700"].map(f=>"family="+f).join("&")+"&display=swap";document.head.appendChild(l)}
  const cur=FN.some(f=>f[0]===D.settings.font_family)?D.settings.font_family:"Cairo";
  lkPage("الخطوط",`<div class="box"><p class="hint">اختر الخط الذي يناسب متجرك. المعاينة بالأسفل بنفس شكل الخط، واضغط حفظ ليظهر في المتجر.</p>${FN.map(f=>`<label class="lay" style="cursor:pointer;display:block"><input type="radio" name="ff" value="${esc(f[0])}" ${f[0]===cur?"checked":""} style="width:auto"> <b>${esc(f[1])}</b><div style="font-family:'${esc(f[0])}',sans-serif;font-size:20px;margin-top:6px;line-height:1.7">أدوات مطبخ عصرية بأسعار الجملة الحقيقية<br><span style="font-size:15px">طقم أواني ١٢٣٤٥٦ - توصيل لجميع المحافظات</span></div></label>`).join("")}</div>`,null,{rows:()=>[{key:"font_family",value:document.querySelector('input[name=ff]:checked').value}]})},
 product(){
  const sel=(k,list,def)=>`<select data-k="${k}">${list.map(o=>`<option value="${o[0]}" ${(D.settings[k]||def)===o[0]?"selected":""}>${o[1]}</option>`).join("")}</select>`;
  const NX=jparse("nav_extra").map(x=>({text:x.text||"",link:x.link||""}));
  lkPage("عرض المنتجات والقائمة الرئيسية",`<div class="box"><h3>شكل كروت المنتجات</h3>
   <label>عدد المنتجات في الصف على الموبايل</label>${sel("product_cols_mobile",[["2","منتجان بجانب بعض"],["1","منتج واحد كبير"]],"2")}
   <label>شكل صورة المنتج</label>${sel("card_img",[["sq","مربعة"],["tall","طولية (4:5)"]],"sq")}
   <label>حواف الكرت</label>${sel("card_radius",[["m","متوسطة"],["l","دائرية أكثر"],["s","حادة"]],"m")}
   <label>شارة نسبة الخصم</label>${sel("card_badge",[["1","إظهار"],["0","إخفاء"]],"1")}
   <label>سطر سعر الجملة / أقل كمية تحت السعر</label>${sel("card_tier",[["1","إظهار"],["0","إخفاء"]],"1")}</div>
   <div class="box"><h3>القائمة الرئيسية (شريط الأقسام)</h3><p class="hint">أقسام الشريط تُحدَّد من شاشة "الأقسام" (أماكن ظهور القسم). هنا التحكم العام وروابط إضافية.</p>
   <label>شريط الأقسام تحت البحث</label>${sel("nav_chips",[["1","إظهار"],["0","إخفاء"]],"1")}
   <label>رابط "طلب جملة" في الهيدر</label>${sel("nav_wholesale",[["1","إظهار"],["0","إخفاء"]],"1")}
   <label>روابط إضافية في الشريط (حتى 8)</label><div id="nxl"></div><button class="sm gray" id="nxadd" type="button">+ رابط</button></div>`,
  ()=>{const lo=sel=>{const base=[["/","الصفحة الرئيسية"],["/products","كل المنتجات"],["/wholesale","طلب جملة"]].concat(D.cats.filter(c=>c.slug).map(c=>["/c/"+c.slug,"قسم: "+c.name]));return base.map(o=>`<option value="${esc(o[0])}" ${o[0]===sel?"selected":""}>${esc(o[1])}</option>`).join("")};
   const d=()=>{$("nxl").innerHTML=NX.map((x,i)=>`<div class="lay"><input data-nt="${i}" value="${esc(x.text)}" maxlength="30" placeholder="النص"><select data-nl="${i}" style="margin:0">${lo(x.link||"/products")}</select><button class="sm red" data-nx="${i}" type="button">حذف</button></div>`).join("");
    wire($("nxl"),"[data-nt]",e=>e.oninput=()=>{NX[+e.dataset.nt].text=e.value});wire($("nxl"),"[data-nl]",e=>{if(!NX[+e.dataset.nl].link)NX[+e.dataset.nl].link=e.value;e.onchange=()=>{NX[+e.dataset.nl].link=e.value}});wire($("nxl"),"[data-nx]",b=>b.onclick=()=>{NX.splice(+b.dataset.nx,1);d()})};
   $("nxadd").onclick=()=>{if(NX.length<8){NX.push({text:"",link:"/products"});d()}};d()},
  {check:()=>NX.some(x=>!x.text.trim())?"اكتب نص كل رابط إضافي أو احذفه.":"",rows:()=>[{key:"nav_extra",value:JSON.stringify(NX.map(x=>({text:x.text.trim(),link:x.link})))}]})},
 chatsx(){LKP.chats()},
 donemsg(){
  lkPage("رسالة تأكيد الطلب",`<div class="box"><p class="hint">النص ده بيظهر للعميل في شاشة "شكراً" بعد تأكيد الطلب، تحت رقم الطلب وبيانات الدفع. اتركه فاضي لو مش عايز رسالة إضافية. اكتب اللي تعدّ بيه فعلاً بس (مثلاً مدة التوصيل لو متأكد منها).</p>${F([["order_done_msg","رسالة تأكيد الطلب","area"]])}</div><div class="box"><h3>كارت تتبع الطلب (بعد التأكيد)</h3><p class="hint">كارت بثلاث خطوات (تم الشراء، يتم معالجة طلبك، تم التوصيل) بتاريخ الطلب تلقائي، وتحته رابط لتتبع الطلب. عدّل أي نص تحت.</p><label>إظهار الكارت</label><select data-k="ost_on"><option value="1" ${D.settings.ost_on==="0"?"":"selected"}>إظهار</option><option value="0" ${D.settings.ost_on==="0"?"selected":""}>إخفاء</option></select>${F([["ost_banner","الشريط الأحمر (أعلى الكارت)"],["ost_s1","الخطوة 1"],["ost_s2","الخطوة 2"],["ost_s3","الخطوة 3"],["ost_s3d","نص تحت الخطوة 3 (مثال: خلال ... أيام)"],["ost_foot","الملاحظة السفلية"]])}</div><div class="box"><h3>إيميل تأكيد الطلب للعميل</h3><p class="hint">بيتبعت تلقائياً من Gmail المتجر (xxkerolos@gmail.com) لإيميل العميل لحظة تأكيد الطلب. الحد اليومي 100 إيميل (حد جوجل المجاني). لو الإيميل فشل الطلب بيتسجل عادي ومبيتأثرش. اكتب اللي تعدّ بيه فعلاً بس.</p><label>الإرسال</label><select data-k="email_on"><option value="0" ${D.settings.email_on==="1"?"":"selected"}>متوقف</option><option value="1" ${D.settings.email_on==="1"?"selected":""}>شغال</option></select>${F([["email_subject","عنوان الإيميل"],["email_body","نص الإيميل","area"]])}<p class="hint">رموز بتتبدّل ببيانات الطلب: <b dir="ltr">{name} {order_no} {date} {items} {subtotal} {shipping} {total} {payment} {address} {governorate} {phone} {phone2} {delivery_time}</b><br>{items} = جدول المنتجات بالكميات والأسعار. {delivery_time} بياخد نص "خلال ... أيام" من كارت تتبع الطلب (الخطوة 3).</p><button class="sm gray" id="empv" type="button">معاينة بمثال</button><div id="emprev" style="margin-top:8px"></div></div>`,()=>{$("empv").onclick=()=>{const g=k=>(document.querySelector(`[data-k="${k}"]`)||{}).value||"";const e=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");const v={name:"أحمد",order_no:"123",date:"25/11/2026",phone:"01001234567",phone2:"01101234567",address:"المنطقة، الشارع، رقم المبنى",governorate:"القاهرة",payment:"الدفع عند الاستلام",subtotal:"250 جنيه",shipping:"50 جنيه",total:"300 جنيه",delivery_time:D.settings.ost_s3d||""};const it='<table style="width:100%;border-collapse:collapse"><tr style="background:#f6efe6"><th style="padding:6px;text-align:right">المنتج</th><th>الكمية</th><th style="text-align:left">الإجمالي</th></tr><tr><td style="padding:6px;border-bottom:1px solid #eee">منتج تجريبي</td><td style="text-align:center">2</td><td style="text-align:left">250 جنيه</td></tr></table>';const f=(t,h)=>e(t).replace(/\{(\w+)\}/g,(m,k)=>k==="items"?(h?it:"[جدول المنتجات]"):(k in v?e(v[k]):m));$("emprev").innerHTML='<div class="box" style="background:#fff"><b>'+f(g("email_subject"),0)+'</b><hr><div dir="rtl" style="line-height:1.9">'+f(g("email_body"),1).replace(/\n/g,"<br>")+"</div></div>"}})},
 maint(){
  lkPage("وضع الصيانة",`<div class="box"><p class="hint">لما تفعّله، الزوار بيشوفوا صفحة "المتجر في صيانة" بدل المتجر (ممكن يفضل ظاهر لهم لحد 5 دقايق بسبب التخزين المؤقت). لوحة التحكم مش بتتأثر. الطلبات الجاية من متصفح كان فاتح قبلها ممكن تدخل لحد ما يقفل الصفحة.</p><label>الحالة</label><select data-k="maintenance_on"><option value="0" ${D.settings.maintenance_on==="1"?"":"selected"}>المتجر شغال</option><option value="1" ${D.settings.maintenance_on==="1"?"selected":""}>وضع الصيانة مفعّل</option></select>${F([["maintenance_msg","الرسالة اللي بتظهر للزوار","area"]])}</div>`)},
 footer(){
  const FL=jparse("footer_links").map(x=>({text:x.text||"",link:x.link||""}));
  lkPage("الفوتر",`<div class="box">${F([["footer_text","نص الفوتر"]])}<p class="hint">يظهر أسفل كل الصفحات مع الأقسام التي فعّلت لها "الفوتر" وبيانات التواصل وروابط السوشيال.</p></div><div class="box"><h3>روابط إضافية في الفوتر</h3><p class="hint">الرابط لازم يبدأ بـ / (صفحة في المتجر مثل /products) أو https://. الصفحات القانونية بتظهر لوحدها بعد نشرها.</p><div id="fll"></div><button class="sm gray" id="fladd" type="button">+ رابط</button></div>`,
  ()=>{const draw=()=>{$("fll").innerHTML=FL.map((x,i)=>`<div class="row" style="align-items:center;margin-top:6px"><input data-fn="${i}" value="${esc(x.text)}" placeholder="النص" maxlength="40"><input data-fu="${i}" dir="ltr" value="${esc(x.link)}" placeholder="/products أو https://..." maxlength="300"><button class="sm red" data-fx="${i}" type="button">x</button></div>`).join("");
   wire($("fll"),"[data-fn]",e=>e.oninput=()=>{FL[+e.dataset.fn].text=e.value});wire($("fll"),"[data-fu]",e=>e.oninput=()=>{FL[+e.dataset.fu].link=e.value});wire($("fll"),"[data-fx]",b=>b.onclick=()=>{FL.splice(+b.dataset.fx,1);draw()})};$("fladd").onclick=()=>{FL.push({text:"",link:""});draw()};draw()},
  {check:()=>{const b=FL.find(x=>(x.text.trim()||x.link.trim())&&(!x.text.trim()||!/^(\/(?!\/)|https:\/\/)/.test(x.link.trim())));if(b)return "كل رابط محتاج نص ورابط صحيح (يبدأ بـ / أو https://)"},rows:()=>[{key:"footer_links",value:JSON.stringify(FL.filter(x=>x.text.trim()&&x.link.trim()).map(x=>({text:x.text.trim(),link:x.link.trim()})))}]})},
 contact(){
  lkPage("بيانات التواصل",`<div class="box">${F([["whatsapp","رقم الواتساب (دولي بدون +، مثال 201001234567)","ltr"],["contact_phone","رقم الهاتف (يظهر في الفوتر)","ltr"],["contact_email","الإيميل","ltr"],["contact_address","العنوان"]])}</div>`)},
 social(){
  lkPage("شبكات التواصل",`<div class="box"><p class="hint">تظهر في الفوتر كأيقونات. اترك الحقل فارغاً لإخفاء المنصة. الرابط لازم يبدأ بـ https://</p>${F([["facebook_url","فيسبوك","ltr"],["instagram_url","إنستجرام","ltr"],["tiktok_url","تيك توك","ltr"],["youtube_url","يوتيوب","ltr"],["x_url","X (تويتر)","ltr"],["telegram_url","تيليجرام","ltr"],["whatsapp_url","رابط واتساب (اختياري)","ltr"]])}</div>`)}
};

/* ---------- apps (integrations) ---------- */
V.apps=async()=>{
 let sec={};try{const {data}=await sb.rpc("app_secret_status");sec=data||{}}catch(e){}
 const O=location.origin,S=D.settings,isOn=k=>S[k]!=="0",isOn1=k=>S[k]==="1";
 const APPS=[
  {id:"meta",ico:"",name:"Meta (فيسبوك وإنستجرام)",desc:"بيكسل + Conversions API لتتبع الشراء وإعلانات فيسبوك وإنستجرام.",on:"app_meta_on",ids:[["meta_pixel_id","Pixel ID (أرقام فقط)","^\\d{5,20}$"]],srv:{on:"app_meta_capi_on",secret:"meta_capi_token",label:"Conversions API (إرسال الشراء من السيرفر)",slabel:"Access Token للـ Conversions API"},extra:[["meta_test_code","Test Event Code (اختياري، للاختبار فقط ثم امسحه)"]],events:"PageView، ViewContent، AddToCart، InitiateCheckout، Purchase (من المتصفح) + Purchase من السيرفر بنفس رقم الحدث لمنع التكرار."},
  {id:"tiktok",ico:"",name:"TikTok",desc:"بيكسل + Events API لتتبع الشراء وإعلانات تيك توك.",on:"app_tiktok_on",ids:[["tiktok_pixel_id","Pixel ID (حروف وأرقام)","^[A-Za-z0-9]{8,30}$"]],srv:{on:"app_tiktok_capi_on",secret:"tiktok_events_token",label:"Events API (إرسال الشراء من السيرفر)",slabel:"Access Token للـ Events API"},events:"PageView، ViewContent، AddToCart، InitiateCheckout، PlaceAnOrder (الشراء) من المتصفح + الشراء من السيرفر بنفس رقم الحدث."},
  {id:"ga",ico:"",name:"Google Analytics 4",desc:"تحليلات الزيارات والمبيعات + Measurement Protocol لإرسال الشراء من السيرفر.",on:"app_ga_on",ids:[["ga_id","Measurement ID (يبدأ بـ G-)","^(G|AW)-[A-Za-z0-9-]{4,20}$"]],srv:{on:"app_ga_mp_on",secret:"ga4_api_secret",label:"Measurement Protocol (إرسال الشراء من السيرفر)",slabel:"API Secret"},events:"page_view، view_item، add_to_cart، begin_checkout، purchase."},
  {id:"gtm",ico:"",name:"Google Tag Manager",desc:"حاوية GTM لإدارة أي أكواد تسويق من غير تعديل المتجر. الأحداث بتتبعت في dataLayer.",on:"app_gtm_on",ids:[["gtm_id","Container ID (يبدأ بـ GTM-)","^GTM-[A-Z0-9]{4,12}$"]],events:"view_item، add_to_cart، begin_checkout، purchase في dataLayer (بصيغة ecommerce بتاعة GA4)."},
  {id:"gmc",ico:"",name:"Google Merchant Center",desc:"رابط خلاصة المنتجات لعرض منتجاتك في Google Shopping. أضفه في Merchant Center > المنتجات > الخلاصات.",feed:"/feed/google.xml",note:"الخلاصة بتتحدّث تلقائياً من المنتجات النشطة (الاسم، الوصف، السعر، الصورة، التوفر). المنتجات اللي سعرها 1 جنيه (مؤقت) أو من غير صورة بتتستبعد."},
  {id:"cat",ico:"",name:"كتالوج Meta و TikTok Shop",desc:"رابط ملف CSV لكتالوج المنتجات. أضفه في Meta Commerce Manager (Data source بالرابط) وفي TikTok Catalog Manager.",feed:"/feed/meta.csv",note:"نفس شروط الاستبعاد. رقم المنتج في الكتالوج هو نفس content_id اللي بيبعته البيكسل."}];
 const badge=a=>{if(a.feed)return ["جاهز","ok"];if(S[a.on]==="0")return ["متوقف","off"];const miss=a.ids.some(i=>!S[i[0]]);return miss?["محتاج بيانات","warn"]:["شغال","ok"]};
 $("view").innerHTML=`<div class="box lg-intro"><p class="hint">ربط المتجر بأدوات التسويق والتحليل (زي تطبيقات Shopify). كل أداة ليها إعداداتها، وبتشتغل في المتجر بعد الحفظ (التغيير بيظهر للزوار خلال 5 دقايق بسبب التخزين المؤقت). التوكنات السرية بتتخزن في خزنة السيرفر ومش بتظهر تاني ولا بتتبعت للمتصفح.</p></div><div id="apps">${APPS.map(a=>{const b=badge(a);const bc=b[1]==="ok"?"on":b[1]==="warn"?"warn":"off";return `<div class="box app-card" data-app="${a.id}"><div class="app-h app-trig" data-ah="${a.id}"><div class="app-t"><b>${a.name}</b><p class="hint">${a.desc}</p></div><div class="app-a"><span class="app-badge ${bc}">${b[0]}</span><span class="chev">▾</span></div></div><div class="abody app-p" data-ab="${a.id}" hidden>${a.feed?`<div class="fld"><label>رابط الخلاصة</label><div class="cp-row"><input readonly dir="ltr" value="${O}${a.feed}" id="fu_${a.id}"><button class="sm gray" type="button" data-cp="fu_${a.id}">نسخ</button></div><p class="hint">${a.note}</p></div>`:`<div class="set-grid"><div class="fld"><label>الحالة</label><select data-k="${a.on}"><option value="1" ${isOn(a.on)?"selected":""}>مفعّل</option><option value="0" ${isOn(a.on)?"":"selected"}>متوقف</option></select></div>${a.ids.map(i=>`<div class="fld"><label>${i[1]}</label><input data-k="${i[0]}" dir="ltr" value="${esc(S[i[0]]||"")}" data-re="${i[2]}" autocomplete="off"></div>`).join("")}${(a.extra||[]).map(i=>`<div class="fld"><label>${i[1]}</label><input data-k="${i[0]}" dir="ltr" value="${esc(S[i[0]]||"")}" autocomplete="off"></div>`).join("")}${a.srv?`<div class="fld"><label>${a.srv.label}</label><select data-k="${a.srv.on}"><option value="0" ${isOn1(a.srv.on)?"":"selected"}>متوقف</option><option value="1" ${isOn1(a.srv.on)?"selected":""}>مفعّل</option></select></div><div class="fld wide"><label>${a.srv.slabel} ${sec[a.srv.secret]?'<b class="sec-on">محفوظ ✓</b>':'<b class="sec-off">غير محفوظ</b>'}</label><input type="password" id="sc_${a.id}" dir="ltr" autocomplete="new-password" placeholder="${sec[a.srv.secret]?"اكتب قيمة جديدة للتغيير أو سيبه فاضي":"الصق التوكن هنا"}"><p class="hint">التوكن بيتبعت مرة واحدة للسيرفر ويتخزن مشفّر، ومحدش يقدر يشوفه بعد كده.</p>${sec[a.srv.secret]?`<button class="sm red" type="button" data-sd="${a.id}">مسح التوكن المحفوظ</button>`:""}</div>`:""}</div><p class="hint"><b>الأحداث:</b> ${a.events}</p><div class="set-foot"><button type="button" data-as="${a.id}">حفظ</button> <span id="am_${a.id}"></span></div>`}</div></div>`}).join("")}</div>`;
 wire($("view"),"[data-ah]",h=>h.onclick=()=>{const b=document.querySelector(`[data-ab="${h.dataset.ah}"]`);b.hidden=!b.hidden;const c=h.closest(".app-card");if(c)c.classList.toggle("open",!b.hidden)});
 wire($("view"),"[data-cp]",b=>b.onclick=async()=>{const i=$(b.dataset.cp);try{await navigator.clipboard.writeText(i.value)}catch(e){i.select();document.execCommand("copy")}b.textContent="تم النسخ";setTimeout(()=>b.textContent="نسخ",1500)});

 {const cw=k=>S[k]??"";const fld=[["cw_phone","واتساب واتصال (رقم بصيغة دولية، مثال 201270266866)","201270266866"],["cw_ms","Messenger (رقم الصفحة أو اسمها)","663625230164164"],["cw_fb","Facebook (رقم الصفحة أو اسمها)","663625230164164"],["cw_ig","Instagram (اسم الحساب)","mtb5eee"],["cw_tt","TikTok (اسم الحساب بدون @)","0mtb5e"]];
 $("view").insertAdjacentHTML("beforeend",`<div class="box" id="cwbox"><div class="bh"><h3>زر التواصل (تواصل معانا)</h3><span class="bh-s">زر عائم في المتجر</span></div><p class="hint">زر دهبي على يمين المتجر بيفتح أزرار واتساب وماسنجر وفيسبوك وإنستجرام واتصال وتيك توك. أي خانة تسيبها فاضية بتاخد القيمة الافتراضية الظاهرة جواها. لإخفاء الزر كله شيل علامة الإظهار.</p><label class="lg-on"><input type="checkbox" id="cw_on" ${S.contact_widget==="0"?"":"checked"}> إظهار الزر في المتجر</label><div class="set-grid">${fld.map(f=>`<div class="fld"><label>${f[1]}</label><input data-cw="${f[0]}" dir="ltr" placeholder="${f[2]}" value="${esc(cw(f[0]))}"></div>`).join("")}</div><div class="set-foot"><button class="sm" id="cw_s" type="button">حفظ</button> <span id="cw_m"></span></div></div>`);
 $("cw_s").onclick=async()=>{const rows=[{key:"contact_widget",value:$("cw_on").checked?"1":"0"},...[...document.querySelectorAll("[data-cw]")].map(i=>({key:i.dataset.cw,value:i.value.trim().replace(/^@/,"").replace(/^\+/,"")}))];try{const {error}=await sb.from("settings").upsert(rows.map(r=>({...r,updated_at:new Date().toISOString()})));if(error)throw error;rows.forEach(r=>D.settings[r.key]=r.value);flash("cw_m","تم الحفظ، بيظهر في المتجر بعد ريفرش",true)}catch(e){flash("cw_m","خطأ: "+e.message)}}}
 const A=id=>APPS.find(a=>a.id===id);
 wire($("view"),"[data-as]",b=>b.onclick=async()=>{const a=A(b.dataset.as),root=document.querySelector(`[data-ab="${a.id}"]`),m="am_"+a.id;
  const rows=[...root.querySelectorAll("[data-k]")].map(i=>({key:i.dataset.k,value:i.value.trim()}));
  for(const i of root.querySelectorAll("[data-re]")){const v=i.value.trim();if(v&&!new RegExp(i.dataset.re).test(v))return flash(m,"الرقم ده شكله غلط، راجعه من حساب المنصة")}
  const sv=$("sc_"+a.id);flash(m,"جاري الحفظ...",true);
  try{const {error}=await sb.from("settings").upsert(rows.map(r=>({...r,updated_at:new Date().toISOString()})));if(error)throw error;rows.forEach(r=>D.settings[r.key]=r.value);
   if(sv&&sv.value.trim()){const {error:e2}=await sb.rpc("app_secret_set",{p_name:a.srv.secret,p_value:sv.value.trim()});if(e2)throw e2;sv.value=""}
   flash(m,"تم الحفظ",true);setTimeout(()=>V.apps(),700)}catch(e){flash(m,"خطأ: "+e.message)}});
 wire($("view"),"[data-sd]",b=>b.onclick=async()=>{const a=A(b.dataset.sd);if(!await uiConfirm("مسح التوكن المحفوظ؟ الإرسال من السيرفر هيتوقف."))return;const {error}=await sb.rpc("app_secret_set",{p_name:a.srv.secret,p_value:""});if(error)return uiToast(error.message);V.apps()});
};

/* ---------- shipping ---------- */
V.shipping=()=>{
 const zs=D.zones||[],act=zs.filter(z=>z.active),fees=act.map(z=>Number(z.fee)||0);
 const mn=fees.length?Math.min(...fees):0,mx=fees.length?Math.max(...fees):0;
 $("view").innerHTML=`<div class="box" id="shb">
 <div class="phead"><div><h3>إعدادات الشحن</h3><p class="ph-sub">الشحن المجاني وتكلفة الشحن علينا، والتكلفة دي بتدخل في حساب الربح لكل طلب.</p></div></div>
 <div class="set-grid">${F([["free_shipping_min","شحن مجاني للطلبات من (جنيه، 0 = بدون)","num"],["courier_cost","تكلفة الشحن علينا لكل طلب (جنيه، تدخل في حساب الربح)","num"]])}</div>
 <div class="fstrip">
  <div class="fc"><span class="fk">الشحن المجاني</span><span class="fv">${Number(D.settings.free_shipping_min)>0?fmt(D.settings.free_shipping_min)+' <small>جنيه وأكثر</small>':'<small>غير مفعّل</small>'}</span></div>
  <div class="fc"><span class="fk">الشحن علينا</span><span class="fv">${fmt(D.settings.courier_cost||0)} <small>جنيه / طلب</small></span></div>
  <div class="fc"><span class="fk">محافظات مفعّلة</span><span class="fv">${act.length} <small>من ${zs.length}</small></span></div>
  <div class="fc"><span class="fk">نطاق السعر</span><span class="fv">${fees.length?fmt(mn)+' – '+fmt(mx):'—'} <small>جنيه</small></span></div>
 </div>
 <div class="savebar"><button id="shs">حفظ الإعدادات</button><span id="shm" class="msg"></span></div></div>
 <div class="box">
 <div class="phead"><div><h3>سعر الشحن لكل محافظة</h3><p class="ph-sub">يظهر للعميل قبل تأكيد الطلب. المحافظة المعطّلة لا تظهر في الطلب.</p></div><span class="pill" style="background:#0F172A">${act.length} من ${zs.length} مفعّلة</span></div>
 <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 10px"><label style="margin:0;font-size:13px;color:#475569;flex:0 0 auto">تطبيق سعر موحد على الكل</label><input id="zall" type="number" inputmode="decimal" placeholder="مثال 60" style="width:110px;height:36px;margin:0;flex:0 0 110px"><button id="zallb" class="gray" type="button" style="height:36px;margin:0;flex:0 0 auto">تطبيق</button></div>
 <div class="scroll"><table class="stbl wtbl wsh"><thead><tr><th>المحافظة</th><th>السعر (جنيه)</th><th>مفعّلة</th></tr></thead><tbody>${zs.map(z=>`<tr><td>${esc(z.governorate)}</td><td><input class="zf" data-g="${esc(z.governorate)}" type="number" inputmode="decimal" value="${esc(z.fee)}"></td><td><label class="sw"><input class="za" data-g="${esc(z.governorate)}" type="checkbox" ${z.active?"checked":""}><i></i></label></td></tr>`).join("")}</tbody></table></div>
 <div class="savebar"><button id="zs" type="button">حفظ أسعار المحافظات</button><span id="zm" class="msg"></span></div></div>`;
 $("shs").onclick=()=>saveBlock($("shb"),"shm");
 $("zallb").onclick=()=>document.querySelectorAll(".zf").forEach(i=>i.value=Math.max(0,num($("zall").value)));
 $("zs").onclick=async()=>{try{flash("zm","جاري الحفظ...",true);const rows=D.zones.map(z=>({governorate:z.governorate,sort_order:z.sort_order,fee:Math.max(0,num(document.querySelector(`.zf[data-g="${CSS.escape(z.governorate)}"]`).value)),active:document.querySelector(`.za[data-g="${CSS.escape(z.governorate)}"]`).checked}));
  const {error}=await sb.from("shipping_zones").upsert(rows);if(error)throw error;D.zones=rows;flash("zm","تم الحفظ",true)}catch(e){flash("zm","خطأ: "+e.message)}};
 const _shb=[...$("view").querySelectorAll(".box")];
 const _shn=_shb.map(b=>((b.querySelector("h3")||{}).textContent||"").trim());
 if(subKey!==""&&_shb[Number(subKey)]){
  const _keep=_shb[Number(subKey)];
  _shb.forEach((b,i)=>{if(i!==Number(subKey))b.remove()});
  [...$("view").querySelectorAll(".box")].forEach(b=>{if(b!==_keep&&!b.contains(_keep))b.remove()});
  $("view").insertAdjacentHTML("afterbegin",`<div class="set-head"><div class="set-title"><h2>${esc(_shn[Number(subKey)]||"الشحن")}</h2><p class="hint">قسم واحد من الشحن</p></div><button id="shbk" class="gray set-back">رجوع</button></div>`);
  $("shbk").onclick=()=>go("shipping");
 }else{
  _shb.forEach((b,i)=>{[...b.children].forEach(c=>{if(c.tagName!=="H3"&&!c.classList.contains("phead")&&!c.classList.contains("ph-sub"))c.style.display="none"});b.classList.add("an-row");b.onclick=(e)=>{if(e.target.closest("a,button,input,select"))return;go("shipping",String(i))}});
 }
};
V.mkt=async()=>{
 const S=D.settings,on=k=>S[k]==="1",val=(k,d)=>(S[k]!==undefined&&S[k]!==""?S[k]:d);
 const setK=async rows=>{const {error}=await sb.from("settings").upsert(rows.map(r=>({...r,updated_at:new Date().toISOString()})));if(error)throw error;rows.forEach(r=>S[r.key]=r.value)};
 const BADGE=(t,c)=>`<span style="padding:3px 10px;border-radius:12px;font-size:12px;background:${c==="ok"?"#dff3e3":c==="off"?"#eee":"#fff3cd"}">${t}</span>`;
 const NEW=[
  {id:"proof",name:"إشعارات المبيعات (Social Proof)",desc:"إشعار صغير في المتجر بآخر الطلبات الحقيقية (الاسم الأول والمحافظة والمنتج). بيتاخد من طلبات فعلية في قاعدة البيانات، مفيش أرقام وهمية. بيظهر بس لو فيه 3 طلبات حقيقية على الأقل في المدة المحددة."},
  {id:"cross",name:"البيع المتقاطع (Cross Selling)",desc:"في السلة بيظهر للعميل منتجات من نفس أقسام اللي اختاره، بزر إضافة للسلة بنفس أسعار المتجر."}];
 const LINK=[
  {n:"بيكسل ميتا وتيك توك",d:"تتبع الأحداث وإعلانات فيسبوك وتيك توك.",go:"apps",st:S.meta_pixel_id||S.tiktok_pixel_id?["مثبت","ok"]:["محتاج بيانات","warn"]},
  {n:"Google Analytics 4 وTag Manager",d:"تحليل الزيارات وإدارة الأكواد.",go:"apps",st:S.ga_id||S.gtm_id?["مثبت","ok"]:["محتاج بيانات","warn"]},
  {n:"Google Merchant وكتالوج ميتا",d:"روابط خلاصة المنتجات (feed/google.xml و feed/meta.csv).",go:"apps",st:["مثبت","ok"]},
  {n:"الكوبونات والخصم",d:"أكواد خصم وخصم تلقائي في السلة.",go:"coupons",st:["مثبت","ok"]},
  {n:"الحد الأدنى للشحن المجاني",d:"شحن مجاني لما قيمة الطلب توصل لحد معين.",go:"shipping",st:Number(S.free_shipping_min)>0?["مفعّل من "+S.free_shipping_min+" جنيه","ok"]:["غير مفعّل","off"]},
  {n:"السلات المتروكة",d:"متابعة العملاء اللي سابوا السلة (واتساب يدوي).",go:"abandoned",st:["مثبت","ok"]},
  {n:"صفحات الهبوط",d:"إنشاء صفحات بيع مخصصة.",go:"lpages",st:["مثبت","ok"]},
  {n:"البحث الذكي",d:"بحث بالذكاء الاصطناعي في المتجر.",go:"aisearch",st:["مثبت","ok"]},
  {n:"المشرفين بصلاحيات",d:"موظفين بصلاحيات محددة.",go:"staff",st:["مثبت","ok"]}];
 const card=a=>{const i=on("mkt_"+a.id+"_on");return `<div class="box app-card"><div class="app-h"><div class="app-t"><b>${a.name}</b><p class="hint">${a.desc}</p></div><div class="app-a"><span class="app-badge ${i?"on":"off"}">${i?"مثبت":"غير مثبت"}</span><button class="sm" data-i="${a.id}" type="button">${i?"إدارة":"تثبيت"}</button></div></div><div data-p="${a.id}" hidden class="app-p"></div></div>`};
 $("view").innerHTML=`<div class="box lg-intro"><p class="hint">أدوات التسويق. كل أداة هنا بتشتغل فعلاً على المتجر. "تثبيت" بيشغّلها، وبعده الزر يبقى "إدارة" وتفتح إعداداتها. المجاني بس.</p></div>
 <div class="sec-t">أدوات تثبّتها وتتحكم فيها</div>${NEW.map(card).join("")}
 <div class="box app-card"><div class="app-h"><div class="app-t"><b>منشئ روابط UTM</b><p class="hint">يعمل رابط بمصدر الحملة عشان تعرف الزيارات جاية منين في Google Analytics. أداة جاهزة، من غير تثبيت.</p></div><div class="app-a"><span class="app-badge on">جاهز</span><button class="sm" data-i="utm" type="button">فتح</button></div></div><div data-p="utm" hidden class="app-p"></div></div>
 <div class="sec-t">مثبّتة ومتصلة بالمتجر</div>${LINK.map((l,k)=>`<div class="box app-card"><div class="app-h"><div class="app-t"><b>${l.n}</b><p class="hint">${l.d}</p></div><div class="app-a"><span class="app-badge ${l.st[1]==="ok"?"on":"off"}">${l.st[0]}</span><button class="sm" data-g="${k}" type="button">إدارة</button></div></div></div>`).join("")}`;
 wire($("view"),"[data-g]",b=>b.onclick=()=>go(LINK[+b.dataset.g].go));
 const panel=id=>document.querySelector(`[data-p="${id}"]`);
 const P={
  proof:()=>`<label>عرض الطلبات اللي حصلت في آخر</label><select id="pr_d">${[3,7,14,30].map(n=>`<option value="${n}" ${String(val("mkt_proof_days","7"))===String(n)?"selected":""}>${n} يوم</option>`).join("")}</select><label>ثواني بين كل إشعار</label><input id="pr_s" type="number" min="8" max="120" value="${esc(val("mkt_proof_secs","20"))}"><label class="chk"><input type="checkbox" id="pr_n" ${val("mkt_proof_names","1")==="1"?"checked":""}> إظهار الاسم الأول للعميل (لو مقفول بيظهر "عميل")</label><div id="pr_c" class="hint">بيتحسب عدد الطلبات...</div><button class="sm" id="pr_save" type="button">حفظ</button> <button class="sm red" id="pr_off" type="button">إلغاء التثبيت</button> <span id="pr_m"></span>`,
  cross:()=>`<label>عدد المنتجات المقترحة في السلة</label><select id="cr_n">${[2,3,4,6].map(n=>`<option value="${n}" ${String(val("mkt_cross_n","3"))===String(n)?"selected":""}>${n}</option>`).join("")}</select><button class="sm" id="cr_save" type="button">حفظ</button> <button class="sm red" id="cr_off" type="button">إلغاء التثبيت</button> <span id="cr_m"></span>`,
  utm:()=>`<label>رابط الصفحة</label><input id="u_url" dir="ltr" value="${esc(location.origin)}/"><label>المصدر (utm_source) مثال: facebook</label><input id="u_s" dir="ltr" value="facebook"><label>الوسيلة (utm_medium) مثال: cpc</label><input id="u_m" dir="ltr" value="cpc"><label>اسم الحملة (utm_campaign)</label><input id="u_c" dir="ltr" placeholder="eid-offer"><label>الرابط الناتج</label><input id="u_out" dir="ltr" readonly><button class="sm" id="u_cp" type="button">نسخ</button>`};
 const save=async(id,rows,m)=>{try{await setK(rows);flash(m,"تم الحفظ. بيظهر في المتجر خلال 5 دقايق",true)}catch(e){flash(m,"خطأ: "+e.message)}};
 const open=id=>{const p=panel(id);p.hidden=false;p.innerHTML=P[id]();
  if(id==="proof"){sb.rpc("recent_sales",{p_days:+$("pr_d").value,p_limit:20}).then(({data})=>{const n=(data||[]).length;$("pr_c").textContent=n>=3?"فيه "+n+" طلب حقيقي في المدة دي، فالإشعارات هتظهر.":"فيه "+n+" طلب بس في المدة دي، ومحتاج 3 على الأقل، فالإشعارات مش هتظهر لحد ما الطلبات تزيد."});
   $("pr_save").onclick=()=>save(id,[{key:"mkt_proof_days",value:$("pr_d").value},{key:"mkt_proof_secs",value:String(Math.max(8,Math.min(120,+$("pr_s").value||20)))},{key:"mkt_proof_names",value:$("pr_n").checked?"1":"0"}],"pr_m");
   $("pr_off").onclick=async()=>{await setK([{key:"mkt_proof_on",value:"0"}]);V.mkt()}}
  if(id==="cross"){$("cr_save").onclick=()=>save(id,[{key:"mkt_cross_n",value:$("cr_n").value}],"cr_m");$("cr_off").onclick=async()=>{await setK([{key:"mkt_cross_on",value:"0"}]);V.mkt()}}
  if(id==="utm"){const g=()=>{try{const u=new URL($("u_url").value.trim());[["utm_source","u_s"],["utm_medium","u_m"],["utm_campaign","u_c"]].forEach(([k,i])=>{const v=$(i).value.trim();if(v)u.searchParams.set(k,v);else u.searchParams.delete(k)});$("u_out").value=u.toString()}catch(e){$("u_out").value="الرابط غير صحيح"}};["u_url","u_s","u_m","u_c"].forEach(i=>$(i).oninput=g);g();$("u_cp").onclick=async()=>{try{await navigator.clipboard.writeText($("u_out").value)}catch(e){$("u_out").select();document.execCommand("copy")}$("u_cp").textContent="تم النسخ";setTimeout(()=>$("u_cp").textContent="نسخ",1500)}}};
 wire($("view"),"[data-i]",b=>b.onclick=async()=>{const id=b.dataset.i;if(id!=="utm"&&!on("mkt_"+id+"_on")){try{await setK([{key:"mkt_"+id+"_on",value:"1"}])}catch(e){uiToast("خطأ: "+e.message);return}await V.mkt();open(id);return}const p=panel(id);if(!p.hidden){p.hidden=true;return}open(id)});
};
V.coupons=async()=>{
 $("view").innerHTML='<div class="box skel"></div><div class="box skel"></div>';
 const {data,error}=await sb.from("coupons").select("*").order("created_at",{ascending:false});
 if(error){$("view").innerHTML=`<div class="box msg">تعذر تحميل الكوبونات: ${esc(error.message)}</div>`;return}
 const act=data.filter(c=>c.active).length;
 const desc=c=>c.kind==="percent"?num(c.value)+"%"+(c.max_discount?" (حد أقصى "+fmt(c.max_discount)+" جنيه)":""):fmt(c.value)+" جنيه";
 $("view").innerHTML=`<div class="box"><h3>العروض وكوبونات الخصم</h3><p class="hint">${act?`عندك ${act} كود مفعّل، وحقل الكوبون ظاهر للعملاء في صفحة إتمام الطلب.`:"مفيش أي كود مفعّل حالياً، فحقل الكوبون مش ظاهر للعملاء. أي كود تضيفه بيفضل متوقف لحد ما تفعّله."} الخصم بيتحسب على ثمن المنتجات (من غير الشحن) ويظهر في الفاتورة والتيليجرام.</p></div>
 <div class="box" id="cpn"><div class="bh"><h3 id="chead">إضافة كود جديد</h3><span class="bh-s">الكود بيظهر للعميل في صفحة إتمام الطلب</span></div>
  <div class="set-grid">
   <div class="fld"><label>الكود (حروف إنجليزي أو أرقام)</label><input id="cc" dir="ltr" maxlength="30" autocomplete="off"></div>
   <div class="fld"><label>نوع الخصم</label><select id="ck"><option value="percent">نسبة %</option><option value="fixed">مبلغ ثابت بالجنيه</option></select></div>
   <div class="fld"><label>قيمة الخصم</label><input id="cv" inputmode="decimal"></div>
   <div class="fld"><label>أقل قيمة منتجات لتفعيل الكود (جنيه، 0 = بدون)</label><input id="cm" inputmode="decimal" value="0"></div>
   <div class="fld"><label>أقصى خصم بالجنيه (للنسبة فقط، اتركه فارغاً = بدون)</label><input id="cx" inputmode="decimal"></div>
   <div class="fld"><label>عدد مرات الاستخدام الكلي (فارغ = بدون حد)</label><input id="cu" inputmode="numeric"></div>
   <div class="fld"><label>ينتهي يوم (DD/MM/YYYY، فارغ = بدون)</label>${dIn("ce","")}</div>
   <div class="fld"><label>اسم العرض / ملاحظة لنفسك (اختياري)</label><input id="cn" maxlength="120"></div>
   <div class="fld wide"><label class="lg-on"><input type="checkbox" id="ca" style="width:auto"> تفعيل الكود</label></div>
   <div class="fld wide"><label class="lg-on"><input type="checkbox" id="cauto" style="width:auto"> خصم تلقائي: يتطبق لوحده على أي طلب بيحقق الشروط من غير ما العميل يكتب الكود</label></div>
  </div>
  <div class="set-foot"><button id="cadd">إضافة الكود</button> <button id="ccancel" class="gray" type="button" style="display:none">إلغاء التعديل</button> <span id="cm2"></span></div></div>
 <div class="box"><h3>الأكواد (${data.length})</h3>${data.length?`<div class="scroll"><table class="wtbl wc"><tr><th>الكود</th><th>الخصم</th><th>الشروط</th><th>استُخدم</th><th>مفعّل</th><th></th></tr>${data.map(c=>`<tr><td dir="ltr"><b>${esc(c.code)}</b>${c.auto?" <small>(تلقائي)</small>":""}${c.note?`<br><small>${esc(c.note)}</small>`:""}</td><td>${esc(desc(c))}</td><td>${[c.min_subtotal>0?"من "+fmt(c.min_subtotal)+" جنيه":"",c.expires_at?"ينتهي "+dmy(c.expires_at):"",c.max_uses?"حد "+c.max_uses:""].filter(Boolean).join(" - ")||"-"}</td><td>${c.used_count}</td><td><input type="checkbox" class="ctog" data-c="${esc(c.code)}" ${c.active?"checked":""}></td><td><button class="sm gray cedit" data-c="${esc(c.code)}">تعديل</button> <button class="sm red cdel" data-c="${esc(c.code)}">حذف</button></td></tr>`).join("")}</table></div>`:`<p class="hint">لا توجد أكواد.</p>`}</div>`;
 let editing=null;
 const fillForm=c=>{editing=c?c.code:null;$("cc").value=c?c.code:"";$("cc").disabled=!!c;$("ck").value=c?c.kind:"percent";$("cv").value=c?num(c.value):"";$("cm").value=c?num(c.min_subtotal):"0";$("cx").value=c&&c.max_discount?num(c.max_discount):"";$("cu").value=c&&c.max_uses?c.max_uses:"";$("ce").value=c&&c.expires_at?dmy(c.expires_at):"";$("cn").value=c&&c.note?c.note:"";$("ca").checked=!!(c&&c.active);$("cauto").checked=!!(c&&c.auto);$("chead").textContent=c?"تعديل الكود "+c.code:"إضافة كود جديد";$("cadd").textContent=c?"حفظ التعديل":"إضافة الكود";$("ccancel").style.display=c?"":"none";flash("cm2","",true)};
 $("ccancel").onclick=()=>fillForm(null);
 document.querySelectorAll(".cedit").forEach(x=>x.onclick=()=>{fillForm(data.find(c=>c.code===x.dataset.c));$("cpn").scrollIntoView({behavior:"smooth"})});
 $("cadd").onclick=async()=>{
  const code=$("cc").value.trim().toUpperCase(),kind=$("ck").value,val=num($("cv").value);
  if(!editing&&!/^[A-Z0-9_-]{3,30}$/.test(code))return flash("cm2","الكود لازم 3 حروف أو أرقام إنجليزي على الأقل");
  if(!(val>0)||(kind==="percent"&&val>100))return flash("cm2","اكتب قيمة خصم صحيحة");
  let exp=null;if($("ce").value.trim()){const d=pdmy($("ce").value);if(!d)return flash("cm2","تاريخ الانتهاء غير صحيح");exp=new Date(d+"T23:59:59+02:00").toISOString()}
  const row={code,kind,value:val,min_subtotal:Math.max(0,num($("cm").value)),max_discount:kind==="percent"&&num($("cx").value)>0?num($("cx").value):null,max_uses:num($("cu").value)>0?Math.floor(num($("cu").value)):null,expires_at:exp,active:$("ca").checked,auto:$("cauto").checked,note:$("cn").value.trim()||null};
  flash("cm2","جاري الحفظ...",true);
  if(editing){const {code:_c,...upd}=row;const {error:e2}=await sb.from("coupons").update(upd).eq("code",editing);if(e2)return flash("cm2","خطأ: "+e2.message);return V.coupons()}
  const {error}=await sb.from("coupons").insert(row);
  if(error)return flash("cm2",/duplicate/.test(error.message)?"الكود موجود بالفعل":"خطأ: "+error.message);V.coupons()};
 document.querySelectorAll(".ctog").forEach(x=>x.onchange=async()=>{const {error}=await sb.from("coupons").update({active:x.checked}).eq("code",x.dataset.c);if(error){uiToast("خطأ: "+error.message)}V.coupons()});
 document.querySelectorAll(".cdel").forEach(x=>x.onclick=async()=>{if(!await uiConfirm("حذف الكود "+x.dataset.c+"؟"))return;const {error}=await sb.from("coupons").delete().eq("code",x.dataset.c);if(error)uiToast("خطأ: "+error.message);V.coupons()});
};

/* ---------- settings ---------- */
const stRow=s=>`<div class="row st-row" data-id="${esc(s.id)}" style="align-items:end"><div><label>الاسم</label><input class="sn" value="${esc(s.name)}"></div><div style="flex:0 0 70px;min-width:70px"><label>اللون</label><input class="sc" type="color" value="${esc(s.color)}"></div><div style="flex:0 0 80px;min-width:80px"><label>الترتيب</label><input class="so" type="number" value="${esc(s.sort_order)}"></div><div style="flex:0 0 130px;min-width:130px"><label><input class="sp" type="checkbox" ${s.counts_in_profit?"checked":""}>تُحسب في الأرباح</label></div><button class="sm red sdel" type="button">حذف</button></div>`;
let setG=null;
let subKey="";
const encK=s=>btoa(unescape(encodeURIComponent(String(s)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const decK=s=>{try{return decodeURIComponent(escape(atob(String(s).replace(/-/g,"+").replace(/_/g,"/"))))}catch(e){return ""}};
const SET_PHONE='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8.1 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.7 2z"/></svg>';
V.settings=()=>{
 const sec=(t,h,fields)=>`<div class="box set-card"><div class="set-h"><h3>${t}</h3>${h?`<p class="hint">${h}</p>`:""}</div><div class="set-grid">${F(fields)}</div></div>`;
 const FC=[["whatsapp","رقم الواتساب (دولي بدون +، مثال 201001234567)","ltr"],["contact_phone","رقم الهاتف (يظهر في الفوتر)","ltr"],["contact_email","الإيميل","ltr"],["contact_address","العنوان"],["facebook_url","رابط فيسبوك","ltr"],["instagram_url","رابط إنستجرام","ltr"],["tiktok_url","رابط تيك توك","ltr"],["youtube_url","رابط يوتيوب","ltr"],["x_url","رابط إكس (تويتر)","ltr"]];
 const FP=[["return_policy","سياسة الاسترجاع (اكتبها بنفسك، تظهر في المتجر)","area"],["seo_description","وصف المتجر لمحركات البحث","area"],["site_url","عنوان الموقع الرسمي (مثال https://matbakhi-store.pages.dev)","ltr"]];
 const FX=[["meta_pixel_id","Meta Pixel ID (أرقام فقط)","ltr"],["tiktok_pixel_id","TikTok Pixel ID","ltr"],["ga_id","Google Analytics ID (يبدأ بـ G-)","ltr"]];
 const pmN=pmList().length, stN=(D.statuses||[]).length;
 const G=[
  {k:"contact",ic:SET_PHONE,t:"التواصل والروابط",d:"واتساب، تليفون، إيميل، العنوان، وحسابات السوشيال ميديا",n:FC.length+" حقول"},
  {k:"policy",ic:IC.legal,t:"السياسات والسيو",d:"سياسة الاسترجاع، وصف المتجر لمحركات البحث، وعنوان الموقع",n:FP.length+" حقول"},
  {k:"pixel",ic:IC.analytics,t:"البكسل والتحليلات",d:"Meta Pixel · TikTok Pixel · Google Analytics",n:FX.length+" حقول"},
  {k:"pay",ic:IC.payments,t:"طرق الدفع",d:"الدفع عند الاستلام · InstaPay · المحافظ الإلكترونية",n:pmN+" طريقة"},
  {k:"status",ic:IC.orders,t:"حالات الطلبات",d:"حالات الطلب اللي بتتنقل بينها، وأيها تُحسب في الأرباح",n:stN+" حالة"}
 ];
 const card=g=>`<button class="setc" data-g="${g.k}"><span class="setc-ic">${g.ic}</span><span class="setc-b"><span class="setc-t">${g.t}</span><span class="setc-d">${g.d}</span></span><span class="setc-n">${g.n}</span><span class="setc-ch">›</span></button>`;
 if(!setG){
  $("view").innerHTML=`<div id="sb1" class="set-wrap"><div class="set-title"><h2>الإعدادات</h2><p class="hint">${G.length} أقسام. اختار القسم اللي عايز تعدله وهيفتح لوحده. الحفظ هنا بيمسّ الإعدادات بس ومش بيلمس أي طلب أو منتج.</p></div><div class="setgrid">${G.map(card).join("")}</div></div>`;
  document.querySelectorAll(".setc").forEach(b=>b.onclick=()=>{setG=b.dataset.g;V.settings();try{scrollTo(0,0)}catch(e){}});
  return;
 }
 const g=G.find(x=>x.k===setG)||G[0];
 const bar=(id,label)=>`<div class="savebar"><button id="${id}" class="primary">${label}</button><span id="sm"></span></div>`;
 let body="";
 if(g.k==="contact")body=sec("بيانات التواصل","الروابط بتظهر في الفوتر كأيقونات بشعار كل منصة. اترك الحقل فارغاً لإخفاء المنصة. الرابط لازم يبدأ بـ https://",FC)+bar("sset","حفظ بيانات التواصل");
 else if(g.k==="policy")body=sec("السياسات والسيو","سياسة الاسترجاع بتظهر في المتجر زي ما بتكتبها. وصف المتجر هو اللي محركات البحث بتقراه.",FP)+bar("sset","حفظ السياسات والسيو");
 else if(g.k==="pixel")body=sec("البكسل والتحليلات","اترك الحقل فارغاً لإيقاف التتبع.",FX)+bar("sset","حفظ البكسل والتحليلات");
 else if(g.k==="pay")body=` <div class="box set-card" id="pmbox"><div class="set-h"><h3>طرق الدفع</h3><p class="hint">أضف كل طريقة دفع (الدفع عند الاستلام، InstaPay، محفظة إلكترونية). الطريقة المتوقفة أو اللي مفيهاش رقم/عنوان ما بتظهرش للعميل. لو مفيش أي طريقة مفعّلة، المتجر بيشتغل بالدفع عند الاستلام فقط. الطلب اللي بيتدفع بتحويل بيتسجل "بانتظار تأكيد الدفع" لحد ما تأكده من صفحة الطلبات.</p></div><div id="pmlist">${pmList().map(pmRow).join("")}</div><div class="set-foot"><button class="sm gray" id="pmadd" type="button">+ طريقة دفع</button> <button id="pmsave" type="button">حفظ طرق الدفع</button> <span id="pmm"></span></div></div>`;
 else body=` <div class="box set-card" id="stbox"><div class="set-h"><h3>حالات الطلبات</h3><p class="hint">أول حالة في القائمة (حسب الترتيب) تُعطى للطلبات القادمة من الموقع. "تُحسب في الأرباح": ألغِ العلامة للحالات التي لا تدخل في المبيعات (مثل ملغي). لا يمكن حذف حالة مستخدمة في طلبات.</p></div><div id="stlist">${D.statuses.map(stRow).join("")}</div><div class="set-foot"><button class="sm gray" id="stadd">+ حالة جديدة</button> <button id="stsave">حفظ الحالات</button> <span id="stm"></span></div></div>`;
 $("view").innerHTML=`<div id="sb1" class="set-wrap"><div class="set-head"><div class="set-title"><h2>${g.t}</h2><p class="hint">${g.d}</p></div><button id="sback2" class="gray set-back">رجوع</button></div>${body}</div>`;
 $("sback2").onclick=()=>{setG=null;V.settings();try{scrollTo(0,0)}catch(e){}};
 if($("sset"))$("sset").onclick=()=>saveBlock($("sb1"),"sm");
 if($("pmadd")){$("pmadd").onclick=()=>{$("pmlist").insertAdjacentHTML("beforeend",pmRow({id:"",kind:"instapay",name:"InstaPay",detail:"",note:"",on:false}));wirePm()};$("pmsave").onclick=savePm;wirePm()}
 if($("stadd")){$("stadd").onclick=()=>{$("stlist").insertAdjacentHTML("beforeend",stRow({id:"",name:"",color:"#6b7280",sort_order:D.statuses.length+1,counts_in_profit:true}));wireSt()};$("stsave").onclick=saveStatuses;wireSt()}
};
const PM_KINDS=[["cod","الدفع عند الاستلام"],["instapay","InstaPay"],["wallet","محفظة إلكترونية"],["other","تحويل آخر"]];
function pmList(){try{const a=JSON.parse(setting("payment_methods","[]"));if(Array.isArray(a)&&a.length)return a}catch(e){}return [{id:"cod",kind:"cod",name:"الدفع عند الاستلام",detail:"",note:"",on:true}]}
const pmRow=m=>`<div class="box pm-row" data-id="${esc(m.id)}"><div class="row"><div><label>النوع</label><select class="pk">${PM_KINDS.map(k=>`<option value="${k[0]}" ${k[0]===m.kind?"selected":""}>${k[1]}</option>`).join("")}</select></div><div><label>الاسم اللي يظهر للعميل</label><input class="pn" maxlength="40" value="${esc(m.name)}"></div></div><label>رقم المحفظة / عنوان الدفع (IPA)</label><input class="pd" dir="ltr" maxlength="120" value="${esc(m.detail||"")}"><label>ملاحظة للعميل (اختياري)</label><input class="pt" maxlength="200" value="${esc(m.note||"")}"><label><input type="checkbox" class="po" style="width:auto" ${m.on?"checked":""}> مفعّلة</label> <button class="sm red pdel" type="button">حذف</button></div>`;
function wirePm(){document.querySelectorAll(".pdel").forEach(b=>b.onclick=()=>b.closest(".pm-row").remove())}
async function savePm(){
 try{const rows=[...document.querySelectorAll(".pm-row")].map(r=>({id:r.dataset.id||"m"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),kind:r.querySelector(".pk").value,name:r.querySelector(".pn").value.trim(),detail:r.querySelector(".pd").value.trim(),note:r.querySelector(".pt").value.trim(),on:r.querySelector(".po").checked}));
  for(const m of rows){if(!m.name)return flash("pmm","اكتب اسم لكل طريقة دفع");if(m.kind!=="cod"&&m.on&&!m.detail)return flash("pmm","اكتب الرقم أو العنوان لـ "+m.name+" قبل تفعيلها")}
  const value=JSON.stringify(rows);const {error}=await sb.from("settings").upsert({key:"payment_methods",value},{onConflict:"key"});if(error)throw error;D.settings.payment_methods=value;flash("pmm","تم الحفظ (التغيير بيظهر للعملاء خلال 5 دقايق)",true)
 }catch(e){flash("pmm","خطأ: "+e.message)}
}
function wireSt(){document.querySelectorAll(".sdel").forEach(b=>b.onclick=async()=>{const r=b.closest(".st-row"),id=r.dataset.id;if(id){if(!await uiConfirm("حذف هذه الحالة؟"))return;const {error}=await sb.from("order_statuses").delete().eq("id",id);if(error)return uiToast("لا يمكن الحذف (ربما مستخدمة في طلبات): "+error.message);D.statuses=D.statuses.filter(s=>s.id!==id)}r.remove()})}
async function saveStatuses(){
 try{const rows=[...document.querySelectorAll(".st-row")].map(r=>({id:r.dataset.id,name:r.querySelector(".sn").value.trim(),color:r.querySelector(".sc").value,sort_order:parseInt(r.querySelector(".so").value)||0,counts_in_profit:r.querySelector(".sp").checked})).filter(r=>r.name);
  for(const r of rows){const {id,...v}=r;const {error}=id?await sb.from("order_statuses").update(v).eq("id",id):await sb.from("order_statuses").insert(v);if(error)throw error}
  const {data,error}=await sb.from("order_statuses").select("*").order("sort_order");if(error)throw error;D.statuses=data;V.settings();flash("stm","تم الحفظ",true);drawNav()
 }catch(e){flash("stm","خطأ: "+e.message)}
}
/* ---- section rows: mkt / apps / devtool ---- */
const secTitle=el=>{const h=el.querySelector("h1,h2,h3,h4,h5,b,strong");let t=h?h.textContent.trim():"";if(!t){const c=el.firstElementChild||el;t=c.textContent.trim()}return t.replace(/\s+/g," ").slice(0,70)};
const secDesc=(el,t)=>{const c=el.cloneNode(true);c.querySelectorAll("button,input,select,textarea,label,img,svg").forEach(x=>x.remove());const h=c.querySelector("h1,h2,h3,h4,h5,b,strong");if(h)h.remove();return c.textContent.replace(/\s+/g," ").replace(/▾/g," ").replace(/(غير مثبت|مثبت|شغال|مقفول|موقوف|إدارة|تثبيت|إعدادات)/g," ").replace(/\s+/g," ").trim().replace(/^[.،,]+|[.،,]+$/g,"").slice(0,95)};
const secRender=(pg,heading,intro,items,idx)=>{
  const v=$("view");
  if(idx!==""&&items[Number(idx)]){
    const keep=items[Number(idx)].el;
    [...v.children].forEach(ch=>{if(ch!==keep&&!ch.contains(keep))ch.remove()});
    let p=keep.parentElement;
    while(p&&p!==v){[...p.children].forEach(ch=>{if(ch!==keep&&!ch.contains(keep))ch.remove()});p=p.parentElement}
    v.insertAdjacentHTML("afterbegin",`<div class="set-head"><div class="set-title"><h2>${esc(items[Number(idx)].t)}</h2><p class="hint">${esc(heading)}</p></div><button id="secb" class="gray set-back">رجوع</button></div>`);
    $("secb").onclick=()=>go(pg);
    return;
  }
  v.innerHTML=`<div class="box"><div class="phead"><div><h3>${esc(heading)}</h3>${intro?`<p class="ph-sub">${esc(intro)}</p>`:""}</div></div>`+
    items.map((it,i)=>`<div class="an-row" data-i="${i}" style="cursor:pointer"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><b style="font-size:15px">${esc(it.t)}</b><span style="color:#94A3B8;font-size:20px;line-height:1">‹</span></div>${it.d?`<div class="hint" style="margin-top:2px">${esc(it.d)}</div>`:""}</div>`).join("")+`</div>`;
  wire(v,".an-row",el=>el.onclick=()=>go(pg,String(el.dataset.i)));
};
const secWrap=(pg,fn)=>{const o=V[pg];V[pg]=async function(){await o.apply(this,arguments);try{fn($("view"),String(subKey||""),pg)}catch(e){console.warn("sec "+pg,e)}}};
secWrap("mkt",(v,sk,pg)=>{const cards=[...v.querySelectorAll(".app-card")];if(!cards.length)return;
 const items=cards.map(c=>{const t=secTitle(c);return{el:c,t,d:secDesc(c,t)}});
 secRender(pg,"أدوات التسويق","كل أداة بتشتغل فعلاً على المتجر. اختار أداة تفتحها لوحدها.",items,sk)});
secWrap("apps",(v,sk,pg)=>{const cards=[...v.querySelectorAll(".app-card")];
 const contact=[...v.children].find(b=>b.classList&&b.classList.contains("box")&&/زر التواصل/.test(b.textContent));
 const items=cards.map(c=>{const t=secTitle(c);return{el:c,t,d:secDesc(c,t)}});
 if(contact){const t=secTitle(contact);items.push({el:contact,t,d:secDesc(contact,t)})}
 if(!items.length)return;
 secRender(pg,"التطبيقات","كل أداة ليها ملف لوحدها. اختار أداة تفتحها وتظبط إعداداتها.",items,sk)});
secWrap("devtool",(v,sk,pg)=>{const boxes=[...v.children].filter(b=>b.classList&&b.classList.contains("box"));if(boxes.length<2)return;
 const FIX=[{t:"طلب جديد",d:"اكتب طلب تعديل أو إصلاح، وهيتسجل كتذكرة."},{t:"التذاكر",d:"كل التذاكر اللي اتقدمت وحالتها."},{t:"سجل العمليات",d:"كل عملية اتعملت على اللوحة بالتاريخ والتفاصيل."}];
 const items=boxes.map((b,i)=>{const f=FIX[i]||{t:secTitle(b),d:""};return{el:b,t:f.t,d:f.d}});
 secRender(pg,"المطور الذكي","اطلب تعديل أو إصلاح، وتابع التذاكر وسجل العمليات كل واحد لوحده.",items,sk)});

/* orders: whole row opens the order file on mobile */
document.addEventListener("click",e=>{if(innerWidth>=768)return;const tr=e.target.closest&&e.target.closest("table.otbl tbody tr");if(!tr)return;if(e.target.closest("[data-open]"))return;const b=tr.querySelector("[data-open]");if(b)b.click()});

/* ---- AI agents: marketing + research ---- */
const aiBox=(title,sub,inner)=>`<div class="box"><h3>${esc(title)}</h3>${sub?`<p class="ph-sub">${esc(sub)}</p>`:""}${inner}</div>`;
const aiCopy=(t)=>{try{navigator.clipboard.writeText(t);uiToast("اتنسخ")}catch(e){uiToast("النسخ مش متاح")}};
const aiDays=()=>`<label style="font-size:12px;color:#475569;margin:0 0 6px;display:block">الفترة</label><select class="aidays" style="width:auto;margin:0 0 10px"><option value="7">آخر ٧ أيام</option><option value="30" selected>آخر ٣٠ يوم</option><option value="90">آخر ٩٠ يوم</option></select>`;
const aiBusy=(el)=>{el.innerHTML='<div class="hint" style="padding:10px 0">بيفكر… ممكن ياخد ثواني</div>'};
const aiErr=(el,m)=>{el.innerHTML=`<div style="background:#fff7e0;border-radius:10px;padding:10px 12px;font-size:13px">${esc(m||"حصل خطأ")}</div>`};
const aiAnswer=(r)=>{
  const a=(r&&r.answer)||"مفيش رد.";
  let h=`<div style="background:#F8FAFC;border:1px solid #E8EDF3;border-radius:12px;padding:12px;margin:0 0 10px;font-size:13.5px;line-height:1.75;white-space:pre-wrap">${esc(a)}</div>`;
  (r&&r.copy||[]).forEach((c,i)=>{h+=`<div style="border:1px solid #E8EDF3;border-radius:12px;padding:12px;margin:0 0 10px"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 6px"><b style="font-size:13px">${esc(c.label||("نص "+(i+1)))}</b><button type="button" class="sm gray" data-cp="${i}">نسخ</button></div><div style="font-size:13.5px;line-height:1.8;white-space:pre-wrap">${esc(c.text||"")}</div></div>`});
  if(r&&r.period)h+=`<div class="hint">الفترة: ${esc(r.period.from||"")} ← ${esc(r.period.to||"")}</div>`;
  return h;
};
const aiItems=(r)=>{
  const TL={seo_name:"اسم سيو",seo_description:"وصف سيو",missing_product:"ناقص",competitor_price:"سعر منافس",note:"ملاحظة"};
  let h="";
  (r&&r.items||[]).forEach(it=>{h+=`<div style="border:1px solid #E8EDF3;border-radius:12px;padding:11px 12px;margin:0 0 10px"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><b style="font-size:13.5px">${esc(it.name||"")}</b><span class="pill" style="background:#EEF2F7;color:#475569;font-size:11px">${esc(TL[it.type]||it.type||"")}</span></div><div style="font-size:13px;line-height:1.75;margin-top:4px;white-space:pre-wrap">${esc(it.text||"")}</div><div class="hint" style="margin-top:6px">المصدر: ${esc(it.source||"")} · ${esc(it.date||"")}</div>${(it.type==="seo_name"||it.type==="seo_description")?`<button type="button" class="sm gray" data-cpt="${esc(it.text||"")}" style="margin-top:8px">نسخ</button>`:""}</div>`});
  if(r&&r.fetch)h+=`<div class="hint" style="margin-top:6px">${esc(r.fetch)}</div>`;
  return h||'<div class="hint">مفيش عناصر.</div>';
};
V.mktai=async()=>{
  const v=$("view");
  v.innerHTML=aiBox("كوبي إعلانات وبوستات","اكتب المنتج أو الفكرة، والوكيل يكتب كوبي جاهز للنسخ بالعامية. مفيش نشر تلقائي.",`${aiDays()}<label style="font-size:12px;color:#475569;margin:0 0 6px;display:block">المطلوب</label><textarea id="m1q" rows="2" placeholder="مثال: بوست فيسبوك قصير عن طقم السكاكين">بوست فيسبوك قصير عن الأكثر مبيعاً</textarea><button id="m1b" type="button" style="margin-top:10px">اكتب الكوبي</button><div id="m1o" style="margin-top:12px"></div>`)
   +aiBox("الزائر خرج ليه؟","تحليل من أرقام المتجر الحقيقية: الزيارات، القمع، السلات المتروكة، والمصادر.",`${aiDays()}<button id="m2b" type="button">حلّل خروج الزوار</button><div id="m2o" style="margin-top:12px"></div>`)
   +aiBox("اقتراحات تحسين","اقتراحات محددة مبنية على أرقام الفترة، مش كلام عام.",`${aiDays()}<button id="m3b" type="button">اقترح تحسينات</button><div id="m3o" style="margin-top:12px"></div>`);
  const per=(box)=>Number(((box||v).querySelector(".aidays")||{}).value||30);
  const run=async(q,out,b,days)=>{b.disabled=true;aiBusy($(out));try{const {data,error}=await sb.rpc("mkt_ask",{p_msg:q,p_hist:[],p_days:days});if(error){aiErr($(out),error.message);return}$(out).innerHTML=aiAnswer(data);$(out).querySelectorAll("[data-cp]").forEach(x=>x.onclick=()=>aiCopy(((data.copy||[])[+x.dataset.cp]||{}).text||""))}catch(e){aiErr($(out),e.message)}finally{b.disabled=false}};
  $("m1b").onclick=()=>run($("m1q").value.trim()||"اكتبلي بوست قصير",'m1o',$("m1b"),per($("m1b").closest(".box")));
  $("m2b").onclick=()=>run("حلّل ليه الزوار بيخرجوا من غير شراء في الفترة المختارة. استخدم أرقام القمع والزيارات والسلات المتروكة والمصادر، واذكر الأرقام والفترة.",'m2o',$("m2b"),per($("m2b").closest(".box")));
  $("m3b").onclick=()=>run("اقترح ٣ تحسينات محددة لزيادة التحويل في الفترة المختارة، كل اقتراح مربوط برقم من البيانات.",'m3o',$("m3b"),per($("m3b").closest(".box")));
  const items=[...v.children].map(b=>{const t=secTitle(b);return{el:b,t,d:secDesc(b,t)}});
  secRender("mktai","وكيل التسويق","بيقرا داتا المتجر الحقيقية بس. ممنوع ينشر أي حاجة لوحده.",items,String(subKey||""));
};
V.resai=async()=>{
  const v=$("view");
  v.innerHTML=aiBox("أسعار المنافسين (برابط)","حط رابط صفحة منافس، والوكيل يقراها ويطلع الأسعار مع المصدر والتاريخ. اللي مش مقروء بيقول مش متاح.",`<label style="font-size:12px;color:#475569;margin:0 0 6px;display:block">رابط الصفحة</label><input id="r1u" dir="ltr" placeholder="https://..." style="margin:0 0 10px"><label style="font-size:12px;color:#475569;margin:0 0 6px;display:block">مطلوب إيه بالظبط (اختياري)</label><input id="r1q" placeholder="مثال: أسعار أطقم السكاكين"><button id="r1b" type="button" style="margin-top:10px">اقرا الصفحة</button><div id="r1o" style="margin-top:12px"></div>`)
   +aiBox("نواقص الكاتالوج","اللي العملاء بيدوروا عليه ومش موجود، والمنتجات اللي مش بتتباع، والناقص في الوصف والصور.",`<button id="r2b" type="button">حلّل النواقص</button><div id="r2o" style="margin-top:12px"></div>`)
   +aiBox("أسماء ووصف للسيو","اقتراحات أسماء ووصف جاهزة للنسخ، مبنية على المنتجات الحقيقية.",`<label style="font-size:12px;color:#475569;margin:0 0 6px;display:block">منتج أو قسم معين (اختياري)</label><input id="r3q" placeholder="مثال: أطقم السكاكين"><button id="r3b" type="button" style="margin-top:10px">اقترح</button><div id="r3o" style="margin-top:12px"></div>`);
  const run=async(q,url,out,b)=>{b.disabled=true;aiBusy($(out));try{const {data,error}=await sb.rpc("res_ask",{p_msg:q,p_hist:[],p_url:url||null});if(error){aiErr($(out),error.message);return}$(out).innerHTML=aiAnswer(data)+aiItems(data);$(out).querySelectorAll("[data-cpt]").forEach(x=>x.onclick=()=>aiCopy(x.dataset.cpt||""))}catch(e){aiErr($(out),e.message)}finally{b.disabled=false}};
  $("r1b").onclick=()=>{const u=$("r1u").value.trim();if(!u){uiToast("حط رابط الأول");return}run($("r1q").value.trim()||"طلع أسعار المنتجات من الصفحة دي",u,'r1o',$("r1b"))};
  $("r2b").onclick=()=>run("حلّل نواقص الكاتالوج: إيه اللي العملاء بيدوروا عليه ومش موجود، وإيه المنتجات اللي مش بتتباع، وإيه الناقص في الأوصاف والصور. أرقام من البيانات بس.",null,'r2o',$("r2b"));
  $("r3b").onclick=()=>run("اقترح أسماء ووصف سيو"+(($("r3q").value.trim())?" لـ: "+$("r3q").value.trim():" لأهم ٣ منتجات"),null,'r3o',$("r3b"));
  const items=[...v.children].map(b=>{const t=secTitle(b);return{el:b,t,d:secDesc(b,t)}});
  secRender("resai","وكيل البحث","كل نتيجة معاها المصدر والتاريخ. ممنوع سعر أو مصدر مخترع.",items,String(subKey||""));
};

start();
window.addEventListener("hashchange",()=>{
 const raw=location.hash.slice(1)||"home";const i=raw.indexOf("/");
 const t=i<0?raw:raw.slice(0,i);let sk=i<0?"":raw.slice(i+1);
 try{sk=decodeURIComponent(sk)}catch(e){}
 if(!NAV.some(n=>n[0]===t))return;
 if(t===tab&&sk===subKey)return;
 go(t,sk);
});
