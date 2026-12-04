// الصفحة الرئيسية: السلايدر + الفيد + التنقل + البحث (الأدوات المشتركة في posts.js و reader.js)
const feed = $("#feed"), home = $("#home"), contact = $("#contact"), input = $("#search"), secTitle = $("#secTitle"), none = $("#none");
const texts = {};
const TITLES = { home: "آخر الأخبار", programming: "أخبار البرمجة", games: "أخبار الألعاب" };
const SECTIONS = ["home", "programming", "games", "contact"];
let cur = SECTIONS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";

function normalize(s) {
  return String(s || "").toLowerCase().replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
}

// ----- السلايدر: آخر 5 أخبار، بيتغير كل 3 ثواني -----
function buildSlider(list) {
  const box = $("#slider"), N = list.length, MS = 3000;
  box.innerHTML = `
    <div class="stage">
      ${list.map((p, k) => `<div class="slide" role="group" aria-label="${k + 1} / ${N}">
        <a href="post.html?id=${p.id}"><img alt="${esc(p.title)}">
          <div class="cap"><span class="tag">${CATS[p.category].en}</span><h2>${esc(p.title)}</h2><small>${formatDate(p.date)}</small></div></a></div>`).join("")}
      <button class="arrow prev" aria-label="السابق">›</button>
      <button class="arrow next" aria-label="التالي">‹</button>
      <button class="pp" aria-label="إيقاف مؤقت">❚❚</button>
    </div>
    <div class="tabs">${list.map(p => `<button class="tab"><span>${esc(p.title)}</span></button>`).join("")}</div>`;
  const slides = [...box.querySelectorAll(".slide")], tabs = [...box.querySelectorAll(".tab")], pp = $(".pp", box);
  slides.forEach((s, k) => setImg($("img", s), list[k], s));

  let i = 0, timer, started = 0, left = MS, user = false, hover = false;
  const paused = () => user || hover;
  function schedule() { clearTimeout(timer); if (paused()) return; started = Date.now(); timer = setTimeout(() => show(i + 1), left); }
  function show(n) {
    i = (n + N) % N; left = MS;
    slides.forEach((s, k) => s.classList.toggle("on", k === i));
    tabs.forEach((t, k) => { t.classList.remove("on"); if (k === i) { void t.offsetWidth; t.classList.add("on"); } t.setAttribute("aria-current", k === i); });
    schedule();
  }
  function sync() {
    box.classList.toggle("paused", paused());
    if (paused()) { if (started) { left = Math.max(0, left - (Date.now() - started)); started = 0; } clearTimeout(timer); }
    else schedule();
  }
  tabs.forEach((t, k) => t.onclick = () => show(k));
  $(".prev", box).onclick = () => show(i - 1);
  $(".next", box).onclick = () => show(i + 1);
  pp.onclick = () => { user = !user; pp.textContent = user ? "▶" : "❚❚"; pp.setAttribute("aria-label", user ? "تشغيل" : "إيقاف مؤقت"); sync(); };
  box.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hover = true; sync(); } });
  box.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { hover = false; sync(); } });
  box.addEventListener("focusin", () => { hover = true; sync(); });
  box.addEventListener("focusout", () => { hover = false; sync(); });
  let x0 = null;
  box.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
  });
  document.addEventListener("visibilitychange", () => { hover = document.hidden; sync(); });
  show(0);
}

// ----- الفيد -----
byDate.forEach(p => feed.append(buildCard(p, r => { texts[p.id] = normalize(r.text); if (input.value.trim()) render(); })));
buildSlider(byDate.slice(0, 5));
buildAside($("#aside"), cur);
initChrome(cur);


// ----- صفحة التواصل -----
$("#contact").innerHTML = `
  <h2>تواصل معنا</h2>
  <p class="ct-lead">عندك خبر، اقتراح، أو عايز نتعاون؟ اختار الطريقة اللي تناسبك.</p>
  <div class="ct-grid">${LINKS.map(l => `<a class="ct-card" href="${l.h}"${linkAttr(l)}>${ICONS[l.k]}<h3>${l.t}</h3><small>${l.s}</small></a>`).join("")}</div>
  <form class="ct-form" id="ctForm">
    <h3>ابعتلنا رسالة</h3>
    <div class="row">
      <input name="name" placeholder="اسمك" autocomplete="name" required aria-label="الاسم">
      <select name="topic" aria-label="الموضوع"><option>اقتراح خبر</option><option>الإبلاغ عن خطأ</option><option>تعاون وإعلان</option><option>أخرى</option></select>
    </div>
    <textarea name="msg" placeholder="اكتب رسالتك هنا..." required aria-label="الرسالة"></textarea>
    <button type="submit">إرسال عبر البريد</button>
    <small>هيفتح تطبيق البريد عندك والرسالة مكتوبة جاهزة للإرسال.</small>
  </form>`;
$("#ctForm").onsubmit = e => {
  e.preventDefault();
  const f = e.target;
  location.href = "mailto:omarmrashad92@gmail.com?subject=" + encodeURIComponent("[RASHADOOZ ZONE] " + f.topic.value) +
    "&body=" + encodeURIComponent(f.msg.value + "\n\n— " + f.name.value);
};

// ----- التنقل + البحث -----
function render() {
  const q = normalize(input.value), searching = !!q;
  document.querySelectorAll("[data-go]").forEach(a => a.classList.toggle("on", !searching && a.dataset.go === cur));
  home.hidden = searching || cur !== "home";
  contact.hidden = searching || cur !== "contact";
  const showFeed = searching || cur !== "contact";
  feed.hidden = secTitle.hidden = !showFeed;
  secTitle.textContent = searching ? "نتائج البحث" : TITLES[cur] || "";
  let found = 0;
  feed.querySelectorAll(".card").forEach(el => {
    const p = posts.find(x => x.id === Number(el.dataset.id));
    const ok = searching ? (normalize(p.title) + " " + (texts[p.id] || "")).includes(q) : cur === "home" || p.category === cur;
    el.hidden = !ok; if (ok) found++;
  });
  none.hidden = !showFeed || found > 0;
}
function go(f) {
  input.value = ""; cur = f; render();
  history.replaceState(null, "", "#" + f);
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.addEventListener("click", e => {
  const a = e.target.closest("[data-go]");
  if (a) { e.preventDefault(); go(a.dataset.go); }
});
input.addEventListener("input", render);

const q0 = new URLSearchParams(location.search).get("q");
if (q0) input.value = q0;
render();
