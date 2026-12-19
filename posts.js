// ===== بيانات الأخبار + دوال مشتركة (بتستخدمها الصفحة الرئيسية وصفحة الخبر) =====
// date: تاريخ النشر بصيغة سنة-شهر-يوم (غيّره لتاريخ كل خبر الحقيقي)
// likes: العدد الأساسي للايكات (بيزيد عليه رقم عشوائي صغير مع كل زيارة)
// خبر جديد: ضيف سطر هنا + صورة photo_numX.png + مقال subject_numX.txt
const posts = [
  { id: 20, title: "CyberPunk 2077 : الأنطلاق الكارثي",   category: "games", date: "2026-12-19", likes: 609 },
  { id: 19, title: "offline models : الخصوصية التامة",   category: "programming", date: "2026-12-13", likes: 378 },
  { id: 18, title: "Need for speed series",   category: "games", date: "2026-12-10", likes: 442 },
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

// يقبل 2026-12-5 أو 2026-12-05 (من غير ما يهم الصفر)
function parseDate(str) {
  const [y, m, d] = String(str).trim().split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

// "اليوم" / "منذ X أيام" / "منذ X أسابيع" + شهر وسنة
function formatDate(dateStr) {
  const d = parseDate(dateStr);
  if (isNaN(d)) return "";
  const t = new Date(); t.setHours(0, 0, 0, 0);
  const days = Math.max(0, Math.round((t - d) / 86400000));
  const weeks = Math.floor(days / 7);
  let ago;
  if (days === 0) ago = "اليوم";
  else if (days === 1) ago = "أمس";
  else if (days === 2) ago = "منذ يومين";
  else if (days < 7) ago = `منذ ${days} أيام`;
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
const byDate = [...posts].sort((a, b) => parseDate(b.date) - parseDate(a.date) || posts.indexOf(a) - posts.indexOf(b));

function setImg(img, p, host = img.parentElement) {
  findImage(p).then(u => { if (u) img.src = u; else host.classList.add("noimg"); });
}

// ===== لعبة X O (أنت X والكمبيوتر O) — بتظهر في القايمة الجانبية على الموبايل =====
function initGame(host) {
  const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const LEVELS = [["easy", "عادي"], ["hard", "صعب"], ["imp", "مستحيل"]];
  const RND = { easy: .5, hard: .15 }; // احتمال إن الكمبيوتر يلعب حركة عشوائية (مستحيل = بيلعب بأفضل حركة دايمًا)
  const score = Object.fromEntries(LEVELS.map(([k]) => [k, { w: 0, l: 0, d: 0 }]));
  let b, over, gen = 0, level = "easy";
  host.classList.add("ttt");
  host.innerHTML = `<h3>استراحة: X O</h3><div class="ttt-lv" role="group" aria-label="مستوى الصعوبة"></div><div class="ttt-board"></div><p class="ttt-msg" aria-live="polite"></p>
    <div class="ttt-foot"><small></small><button type="button">لعبة جديدة</button></div>`;
  const lv = $(".ttt-lv", host), board = $(".ttt-board", host), msg = $(".ttt-msg", host), sc = $("small", host);
  for (let i = 0; i < 9; i++) {
    const c = document.createElement("button");
    c.type = "button"; c.setAttribute("aria-label", "خانة " + (i + 1)); c.onclick = () => play(i);
    board.append(c);
  }
  const cells = [...board.children];
  LEVELS.forEach(([k, t]) => {
    const c = document.createElement("button");
    c.type = "button"; c.textContent = t; c.dataset.k = k;
    c.onclick = () => { level = k; reset(); };
    lv.append(c);
  });
  const result = s => {
    for (const [x, y, z] of LINES) if (s[x] && s[x] === s[y] && s[x] === s[z]) return s[x];
    return s.includes(null) ? null : "draw";
  };
  const finish = p => { // أول خانة تكمّل خط للاعب p
    for (const l of LINES) { const v = l.map(i => b[i]); if (v.filter(q => q === p).length === 2 && v.includes(null)) return l[v.indexOf(null)]; }
    return -1;
  };
  function minimax(st, turn) { // O بيكبّر النتيجة و X بيصغّرها
    const r = result(st);
    if (r === "O") return 1;
    if (r === "X") return -1;
    if (r === "draw") return 0;
    const sc = [];
    st.forEach((v, i) => { if (!v) { st[i] = turn; sc.push(minimax(st, turn === "O" ? "X" : "O")); st[i] = null; } });
    return turn === "O" ? Math.max(...sc) : Math.min(...sc);
  }
  function best() {
    let bm = -1, bs = -2;
    b.forEach((v, i) => { if (!v) { b[i] = "O"; const sc = minimax(b, "X"); b[i] = null; if (sc > bs) { bs = sc; bm = i; } } });
    return bm;
  }
  function ai() {
    if (level === "imp") return best();
    const free = b.map((v, i) => (v ? -1 : i)).filter(i => i >= 0);
    if (Math.random() < RND[level]) return free[Math.random() * free.length | 0];
    let m = finish("O"); if (m < 0) m = finish("X");
    if (m < 0 && !b[4]) m = 4;
    if (m < 0) m = [0, 2, 6, 8, 1, 3, 5, 7].find(i => !b[i]);
    return m;
  }
  function paint() {
    cells.forEach((c, i) => { c.textContent = b[i] || ""; c.className = "cell" + (b[i] ? " " + b[i].toLowerCase() : ""); c.disabled = !!b[i] || over; });
    lv.querySelectorAll("button").forEach(c => c.setAttribute("aria-pressed", c.dataset.k === level));
    const t = score[level];
    sc.textContent = `فزت ${t.w} · خسرت ${t.l} · تعادل ${t.d}`;
  }
  function end(r) {
    over = true;
    if (r === "X") { score[level].w++; msg.textContent = "فزت! 🎉"; }
    else if (r === "O") { score[level].l++; msg.textContent = "الكمبيوتر فاز 😅"; }
    else { score[level].d++; msg.textContent = "تعادل 🤝"; }
  }
  function play(i) {
    if (over || b[i]) return;
    b[i] = "X";
    let r = result(b);
    if (r) { end(r); paint(); return; }
    over = true; msg.textContent = "الكمبيوتر بيفكر..."; paint();
    const g = gen;
    setTimeout(() => {
      if (g !== gen) return;
      b[ai()] = "O"; over = false; r = result(b);
      if (r) end(r); else msg.textContent = "دورك (X)";
      paint();
    }, 350);
  }
  function reset() { b = Array(9).fill(null); over = false; gen++; msg.textContent = "دورك (X)"; paint(); }
  $("button", $(".ttt-foot", host)).onclick = reset;
  reset();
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
  const g = document.createElement("div"); g.className = "ttt-nav"; nav.append(g); initGame(g);
}

// أيقونات وروابط التواصل (بتتستخدم في الأسايد وصفحة Contact Us)
const ICONS = {
  mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
  instagram: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg>',
  discord: '<svg viewBox="0 0 24 24"><path d="M7 6c3-1.3 7-1.3 10 0 2 1 3 4 3 8-1.5 1.5-3 2-4.5 2.2l-1-1.6M7 6C5 7 4 10 4 14c1.5 1.5 3 2 4.500 2.200l1-1.600"/><circle cx="9" cy="12" r="1.200"/><circle cx="15" cy="12" r="1.200"/></svg>'
};
const LINKS = [
  { k: "discord", t: "Discord", h: "https://discord.gg/8DaZQyMmX", s: "انضم لسيرفر RASHADOOZ", ext: 1 },
  { k: "instagram", t: "Instagram", h: "https://www.instagram.com/rashadooz_zone", s: "@rashadooz_zone", ext: 1 },
  { k: "mail", t: "Email", h: "mailto:omarmrashad92@gmail.com", s: "omarmrashad92@gmail.com" }
];
const linkAttr = l => (l.ext ? ' target="_blank" rel="noopener"' : "");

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
    <section class="box ttt-box"></section>
    <section class="box about">
      <div class="ab-top"><img class="ab-logo" src="photo/logo.png" alt=""><div><h3>عن RASHADOOZ ZONE</h3>
        <p>منصة عربية لأخبار البرمجة والذكاء الاصطناعي والألعاب، أخبار ومقالات بلغة مبسطة في مكان واحد.</p></div></div>
      <div class="stats"><span>آخر تحديث</span><b>${formatDate(byDate[0].date).split(" · ")[0]}</b></div>
      <div class="social">${LINKS.map(l => `<a href="${l.h}"${linkAttr(l)}>${ICONS[l.k]}${l.t}</a>`).join("")}</div>
    </section>`;
  el.querySelectorAll(".mini").forEach((a, k) => setImg(a.querySelector("img"), top[k], a));
  initGame($(".ttt-box", el)); // نسخة اللعبة اللي بتظهر في الأسايد على الكمبيوتر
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
