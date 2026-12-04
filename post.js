// صفحة الخبر: post.html?id=6 — بتقرأ الصورة (png/jpg) والمقال (txt/md) تلقائيًا
const box = $("#post");
const id = Number(new URLSearchParams(location.search).get("id"));
const p = posts.find(x => x.id === id);
buildAside($("#aside"), p ? p.category : "");
initChrome(p ? p.category : "");

if (!p) {
  document.title = "الخبر غير موجود | RASHADOOZ ZONE";
  box.innerHTML = `<div class="contact"><h2>الخبر غير موجود</h2><p>الرابط ده مش مظبوط أو الخبر اتحذف.</p>
    <p style="margin-top:14px"><a class="back" href="index.html#home">الرجوع للرئيسية</a></p></div>`;
} else {
  document.title = `${p.title} | RASHADOOZ ZONE`;
  const art = document.createElement("article");
  art.className = "art";
  art.innerHTML = `
    <div class="art-h">
      <span class="tag">${CATS[p.category].en}</span>
      <h1>${esc(p.title)}</h1>
      <div class="meta"><span>${formatDate(p.date)}</span><span class="rt"></span></div>
    </div>
    <img class="cover" alt="${esc(p.title)}" hidden>
    <div class="body">جاري التحميل...</div>
    <div class="art-f"></div>`;
  art.querySelector(".art-f").append(makeLikeButton(p));
  box.innerHTML = `<a class="back" href="index.html#${p.category}">→ رجوع للأخبار</a>`;
  box.append(art);

  const cover = $(".cover", art), body = $(".body", art);
  findImage(p).then(u => { if (u) { cover.src = u; cover.hidden = false; } });
  findText(p).then(r => {
    if (!r) { body.textContent = "تعذر تحميل المقال."; return; }
    body.innerHTML = renderArticle(r);
    const words = plainText(r).trim().split(/\s+/).length;
    $(".rt", art).textContent = `${Math.max(1, Math.round(words / 180))} دقيقة قراءة`;
    const d = $('meta[name="description"]');
    if (d) d.content = makeExcerpt(plainText(r), 150);
  });

  const rel = byDate.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  if (rel.length) {
    const h = document.createElement("h2"); h.className = "sec"; h.textContent = "أخبار مشابهة";
    const g = document.createElement("section"); g.className = "grid";
    rel.forEach(x => g.append(buildCard(x)));
    box.append(h, g);
  }
}
