// ===== بيانات الأخبار + دوال مشتركة (بتستخدمها الصفحة الرئيسية وصفحة الخبر) =====
// date: تاريخ النشر بصيغة سنة-شهر-يوم (غيّره لتاريخ كل خبر الحقيقي)
// likes: العدد الأساسي للايكات (بيزيد عليه رقم عشوائي صغير مع كل زيارة)
// خبر جديد: ضيف سطر هنا + صورة photo_numX.png + مقال subject_numX.txt
const posts = [
  { id: 18, title: "Need for speed series",   category: "games", date: "2026-12-5", likes: 442 },
  { id: 17, title: "GTA 6 release أخيراً",   category: "games", date: "2026-12-3", likes: 711 },
  { id: 16, title: "RASHADOOZ OS BETA !!",   category: "programming", date: "2026-11-11", likes: 307 },
  { id: 15, title: "Playstation 5 انكسرت حمايته ؟",   category: "games", date: "2026-10-15", likes: 316 },
  { id: 14, title: "هل Linux هو المستقبل ؟",   category: "programming", date: "2026-10-14", likes: 143 },
  { id: 13, title: "معالجات إنتل تنبض بالضوء: ثورة Micro-LED",   category: "programming", date: "2026-10-12", likes: 157 },
  { id: 12, title: "هل تقتل روكستار روح السلسلة؟ الحقيقة الصادمة خلف مستقبل GTA 6",   category: "games",       date: "2026-10-10", likes: 190 },
  { id: 11, title: "تايبسكريبت تهدد عرش جافاسكريبت",            category: "programming", date: "2026-10-10", likes: 161 },
  { id: 10, title: "ابحر معنا في بحر الألعاب المقرصنة والمكركة", category: "games",    date: "2026-10-09", likes: 255 },
  { id: 9, title: "تاريخ سلسلة Call of Duty الشهيرة",       category: "games",       date: "2026-10-09", likes: 206 },
  { id: 8, title: "شرح Docker container",                       category: "programming", date: "2026-10-09", likes: 181 },
  { id: 7, title: "اختيار محرر الأكواد المناسب",            category: "programming", date: "2026-10-09", likes: 149 },
  { id: 6, title: "أزمة الرامات العالمية",                  category: "programming", date: "2026-10-09", likes: 96  },
  { id: 1, title: "البرمجة مع الـ AI",                    category: "programming", date: "2026-10-09", likes: 116 },
  { id: 2, title: "The New Version",                        category: "programming", date: "2026-10-09", likes: 81  },
  { id: 3, title: "بعد 14 عام.. ماين كرافت تضيف بُعد جديد", category: "games",       date: "2026-10-09", likes: 213 },
  { id: 4, title: "أفضل موقع لمودات ماين كرافت",            category: "games",       date: "2026-10-09", likes: 140 },
  { id: 5, title: "ألعاب PS2 أسطورية",                      category: "games",       date: "2026-10-09", likes: 91  }
];

const MONTHS = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];

// "منذ X أسبوع · شهر سنة"
function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  const weeks = Math.floor((Date.now() - d.getTime()) / (7 * 24 * 60 * 60 * 1000));
  let ago;
  if (weeks <= 0) ago = "هذا الأسبوع";
  else if (weeks === 1) ago = "منذ أسبوع";
  else if (weeks === 2) ago = "منذ أسبوعين";
  else if (weeks <= 10) ago = `منذ ${weeks} أسابيع`;
  else ago = `منذ ${weeks} أسبوعًا`;
  return `${ago} · ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

// مقتطف قصير من المقال للكارت
function makeExcerpt(text, max = 160) {
  const flat = text.replace(/\s+/g, " ").trim();
  if (flat.length <= max) return flat;
  return flat.slice(0, max).replace(/\s+\S*$/, "") + "…";
}

// هل الزائر ضغط لايك؟ (محفوظ في متصفحه عشان القلب يفضل أحمر)
function loadMine() {
  try { return JSON.parse(localStorage.getItem("rz_mine")) || {}; }
  catch { return {}; }
}
function saveMine(data) {
  try { localStorage.setItem("rz_mine", JSON.stringify(data)); } catch {}
}
const mine = loadMine(); // { "1": true }

// العدد الأساسي للخبر: ثابت طول الزيارة، ويتغير بين زيارة وزيارة
function getBase(p) {
  const key = "rz_base_" + p.id;
  try {
    let v = sessionStorage.getItem(key);
    if (v === null) {
      v = p.likes + Math.floor(Math.random() * 13);
      sessionStorage.setItem(key, v);
    }
    return Number(v);
  } catch {
    return p.likes + Math.floor(Math.random() * 13);
  }
}

// زرار اللايك (نفسه في الفيد وفي صفحة الخبر)
function makeLikeButton(p) {
  const base = getBase(p);
  const btn = document.createElement("button");
  btn.className = "like-btn";
  btn.setAttribute("aria-label", "لايك");
  btn.innerHTML = `<span class="heart"></span><span class="count"></span>`;

  function paint() {
    const liked = !!mine[p.id];
    btn.classList.toggle("liked", liked);
    btn.querySelector(".heart").textContent = liked ? "♥" : "♡";
    btn.querySelector(".count").textContent = base + (liked ? 1 : 0);
  }
  paint();

  btn.addEventListener("click", () => {
    mine[p.id] = !mine[p.id];
    saveMine(mine);
    paint();
  });
  return btn;
}

// ===== أدوات الواجهة المشتركة (الهيدر / الأسايد / الكروت) =====
// حقول اختيارية لأي خبر في القايمة فوق:  img: "اسم-الصورة.jpg"  و  file: "اسم-المقال.md"
const $ = (s, r = document) => r.querySelector(s);
const CATS = { programming: { en: "Programming", ar: "البرمجة" }, games: { en: "Games", ar: "الألعاب" } };
// الأحدث أولًا (لو التاريخ واحد يفضل ترتيب القايمة)
const byDate = [...posts].sort((a, b) => b.date.localeCompare(a.date) || posts.indexOf(a) - posts.indexOf(b));

function setImg(img, p, host = img.parentElement) {
  findImage(p).then(u => { if (u) img.src = u; else host.classList.add("noimg"); });
}

function initChrome(active) {
  const top = $(".top"), nav = $("#nav"), scrim = $("#scrim"), mb = $("#menuBtn"), sb = $("#searchBtn"), inp = $("#search");
  const setMenu = o => { nav.classList.toggle("open", o); scrim.hidden = !o; mb.setAttribute("aria-expanded", o); };
  mb.onclick = () => setMenu(!nav.classList.contains("open"));
  scrim.onclick = () => setMenu(false);
  nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  sb.onclick = () => { top.classList.toggle("searching"); if (top.classList.contains("searching")) inp.focus(); };
  $("#searchForm").onsubmit = e => {
    e.preventDefault();
    if (!$("#feed")) location.href = "index.html?q=" + encodeURIComponent(inp.value.trim());
  };
  const items = [["home", "كل الأخبار"], ...Object.entries(CATS).map(([k, v]) => [k, v.ar])];
  $("#chips").innerHTML = items.map(([k, t]) => `<a href="index.html#${k}" data-go="${k}" class="${k === active ? "on" : ""}">${t}</a>`).join("");
  nav.querySelectorAll("a").forEach(a => a.classList.toggle("on", a.dataset.go === active));
}

function buildAside(el, active) {
  const count = c => posts.filter(p => p.category === c).length;
  const top = [...posts].sort((a, b) => b.likes - a.likes).slice(0, 5);
  el.innerHTML = `
    <section class="box cats"><h3>التصنيفات</h3><ul>
      <li><a href="index.html#home" data-go="home" class="${active === "home" ? "on" : ""}">كل الأخبار <b>${posts.length}</b></a></li>
      ${Object.entries(CATS).map(([k, v]) => `<li><a href="index.html#${k}" data-go="${k}" class="${active === k ? "on" : ""}">${v.ar} <b>${count(k)}</b></a></li>`).join("")}
      <li><a href="index.html#contact" data-go="contact">تواصل معنا</a></li>
    </ul></section>
    <section class="box"><h3>الأكثر إعجابًا</h3><ul>
      ${top.map(p => `<li><a class="mini" href="post.html?id=${p.id}"><img alt=""><span>${esc(p.title)}</span></a></li>`).join("")}
    </ul></section>
    <section class="box"><h3>تابعنا</h3><div class="social">
      <a href="https://discord.gg/8DaZQyMmX" target="_blank" rel="noopener">Discord</a>
      <a href="https://www.instagram.com/rashadooz_zone" target="_blank" rel="noopener">Instagram</a>
      <a href="mailto:omarmrashad92@gmail.com">Email</a></div></section>
    <section class="box about"><h3>عن المنصة</h3><p>مركزك الأول لأخبار البرمجة والذكاء الاصطناعي والألعاب. أحدث الأخبار والمقالات في مكان واحد.</p></section>`;
  el.querySelectorAll(".mini").forEach((a, k) => setImg(a.querySelector("img"), top[k], a));
}

// كارت خبر (الفيد + الأخبار المشابهة). onText بتتنادى لما المقال يتحمل (للبحث)
function buildCard(p, onText) {
  const u = `post.html?id=${p.id}`, c = document.createElement("article");
  c.className = "card"; c.dataset.id = p.id; c.dataset.category = p.category;
  c.innerHTML = `
    <a class="thumb" href="${u}" tabindex="-1" aria-hidden="true"><img alt="" loading="lazy"></a>
    <div class="cb"><span class="tag">${CATS[p.category].en}</span>
      <h3><a href="${u}">${esc(p.title)}</a></h3><p class="ex"></p>
      <div class="foot"><small>${formatDate(p.date)}</small></div></div>`;
  c.querySelector(".foot").append(makeLikeButton(p));
  setImg(c.querySelector("img"), p);
  findText(p).then(r => {
    if (!r) return;
    c.querySelector(".ex").textContent = makeExcerpt(plainText(r), 150);
    if (onText) onText(r);
  });
  return c;
}
