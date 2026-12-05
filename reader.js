// ===== قارئ الملفات: صور (png / jpg / jpeg / webp) ومقالات (txt / md) =====
// بيدوّر تلقائيًا على photo/photo_numN.* و articles/subject_numN.* ، أو على الاسم اللي تكتبه في posts.js (img / file)
const IMG_EXT = ["png", "jpg", "jpeg", "webp", "PNG", "JPG", "JPEG"];
const TXT_EXT = ["md", "txt"]; // لو الاتنين موجودين، md هو اللي بيتقرأ
const IMG_DIR = "photo/", TXT_DIR = "articles/"; // فولدر الصور وفولدر المقالات
const inDir = (dir, f) => (f.includes("/") ? f : dir + f); // اسم من غير مسار = جوه الفولدر
const _img = {}, _txt = {};

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = u => !/^\s*(javascript|data|vbscript):/i.test(u);

function probeImage(u) {
  return new Promise(res => { const i = new Image(); i.onload = () => res(u); i.onerror = () => res(null); i.src = u; });
}
function findImage(p) {
  return _img[p.id] ||= (async () => {
    const list = p.img ? [inDir(IMG_DIR, p.img)] : IMG_EXT.map(e => `${IMG_DIR}photo_num${p.id}.${e}`);
    for (const u of list) if (await probeImage(u)) return u;
    return null;
  })();
}
function findText(p) {
  return _txt[p.id] ||= (async () => {
    const list = p.file ? [inDir(TXT_DIR, p.file)] : TXT_EXT.map(e => `${TXT_DIR}subject_num${p.id}.${e}`);
    for (const u of list) {
      try {
        const r = await fetch(u);
        if (r.ok) return { text: (await r.text()).replace(/^\uFEFF/, ""), kind: /\.md$/i.test(u) ? "md" : "txt" };
      } catch {}
    }
    return null;
  })();
}

// ----- Markdown (آمن: كل النص بيتعمله escape قبل التحويل) -----
function inlineMd(s) {
  const code = [];
  s = esc(s).replace(/`([^`]+)`/g, (_, c) => `\u0000${code.push(c) - 1}\u0000`);
  s = s
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, a, u) => safeUrl(u) ? `<img src="${u}" alt="${a}" loading="lazy">` : m)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => safeUrl(u) ? `<a href="${u}" target="_blank" rel="noopener">${t}</a>` : t)
    .replace(/\*\*([^*]+)\*\*|__([^_]+)__/g, (m, a, b) => `<strong>${a || b}</strong>`)
    .replace(/\*([^*\n]+)\*/g, "<em>$1</em>")
    .replace(/~~([^~]+)~~/g, "<del>$1</del>");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${code[i]}</code>`);
}

// قوايم متداخلة (مستوى داخل مستوى حسب المسافات البادئة)
const LIC = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
function mdList(L, st) {
  const m0 = L[st.i].match(LIC), ind = m0[1].length, tag = /\d/.test(m0[2]) ? "ol" : "ul";
  let h = "";
  while (st.i < L.length) {
    const m = L[st.i].match(LIC);
    if (!m || m[1].length !== ind) break;
    st.i++;
    let li = inlineMd(m[3]);
    const n = st.i < L.length && L[st.i].match(LIC);
    if (n && n[1].length > ind) li += mdList(L, st);
    h += `<li>${li}</li>`;
  }
  return `<${tag} dir="auto">${h}</${tag}>`;
}

function mdToHtml(src) {
  const L = src.replace(/\r/g, "").split("\n");
  const LI = /^\s*([-*+]|\d+[.)])\s+/;
  const blank = l => !l.trim();
  let h = "", i = 0, m;
  while (i < L.length) {
    const l = L[i];
    if (blank(l)) { i++; continue; }
    if (/^```/.test(l)) {
      const b = []; i++;
      while (i < L.length && !/^```/.test(L[i])) b.push(L[i++]);
      i++; h += `<pre dir="ltr"><code>${esc(b.join("\n"))}</code></pre>`; continue;
    }
    if ((m = l.match(/^(#{1,6})\s+(.*)$/))) {
      const n = Math.min(m[1].length + 1, 6);
      h += `<h${n} dir="auto">${inlineMd(m[2])}</h${n}>`; i++; continue;
    }
    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)) { h += "<hr>"; i++; continue; }
    if (/^>/.test(l)) {
      const b = [];
      while (i < L.length && /^>/.test(L[i])) b.push(L[i++].replace(/^>\s?/, ""));
      h += `<blockquote dir="auto">${mdToHtml(b.join("\n"))}</blockquote>`; continue;
    }
    if (LI.test(l)) { const st = { i }; h += mdList(L, st); i = st.i; continue; }
    if (l.includes("|") && /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(L[i + 1] || "")) {
      const cells = r => r.trim().replace(/^\||\|$/g, "").split("|").map(c => inlineMd(c.trim()));
      const head = cells(l), rows = []; i += 2;
      while (i < L.length && !blank(L[i]) && L[i].includes("|")) rows.push(cells(L[i++]));
      h += `<div class="tbl"><table><thead><tr>${head.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      continue;
    }
    const b = [L[i++]];
    while (i < L.length && !blank(L[i]) && !/^(```|#{1,6}\s|>)/.test(L[i]) && !LI.test(L[i])) b.push(L[i++]);
    h += `<p dir="auto">${b.map(inlineMd).join("<br>")}</p>`;
  }
  return h;
}

// ----- txt: فقرات + سطور + روابط (بنفس تنسيق الملف) -----
function txtToHtml(src) {
  return src.replace(/\r/g, "").trim().split(/\n{2,}/).map(par =>
    `<p dir="auto">${esc(par).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/\n/g, "<br>")}</p>`
  ).join("");
}

const renderArticle = r => (r.kind === "md" ? mdToHtml(r.text) : txtToHtml(r.text));

// نص عادي بدون رموز (للمقتطف والبحث)
function plainText(r) {
  let t = r.text;
  if (r.kind === "md") t = t
    .replace(/```[\s\S]*?```/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^\s*(#{1,6}|>|[-*+]|\d+[.)])\s+/gm, "")
    .replace(/^[-=:\s|]{3,}$/gm, "").replace(/[*_`~|]/g, "");
  return t;
}
