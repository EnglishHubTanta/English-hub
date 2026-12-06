(function () {
var URL_ = "https://gneeuubnapzjzdxqmemw.supabase.co";
var KEY = "sb_publishable_JB9cK3-h3U6B70b9hFwM4Q_u6mrvsWX";
function get(p) {
  return fetch(URL_ + "/rest/v1/" + p, { headers: { apikey: KEY } }).then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  });
}
function el(t, c, x) {
  var e = document.createElement(t);
  if (c) e.className = c;
  if (x !== undefined) e.textContent = x;
  return e;
}
function ok(u) { return /^https?:\/\//i.test(u || ""); }
function nextOf(id, sel) {
  var h = document.getElementById(id);
  var n = h && h.nextElementSibling;
  return n && n.matches(sel) ? n : null;
}
function matLink(m) {
  var d = el("div", "");
  d.style.marginTop = "8px";
  if (ok(m.file_url)) {
    var a = el("a", "", "📄 " + m.title);
    a.href = m.file_url; a.target = "_blank"; a.rel = "noopener";
    d.appendChild(a);
  } else { d.textContent = m.title; }
  return d;
}
Promise.all([
  get("courses?select=*&order=display_order.asc"),
  get("study_materials?select=*&is_published=eq.true&order=display_order.asc,created_at.asc"),
  get("announcements?select=*&is_published=eq.true&order=publish_at.desc")
]).then(function (res) {
  var courses = res[0], mats = res[1], anns = res[2];
  var grid = nextOf("subjects", ".grid");
  if (grid && courses.length) {
    grid.replaceChildren();
    courses.forEach(function (c) {
      var card = el("div", "card");
      card.appendChild(el("h3", "", c.name_ar));
      var mine = mats.filter(function (m) { return m.course_id === c.id; });
      if (!mine.length) card.appendChild(el("p", "", "لا يوجد محتوى بعد."));
      mine.forEach(function (m) { card.appendChild(matLink(m)); });
      grid.appendChild(card);
    });
  }
  var files = nextOf("files", ".card");
  if (files && mats.length) {
    files.replaceChildren(el("h3", "", "مكتبة الملفات"));
    mats.forEach(function (m) { files.appendChild(matLink(m)); });
  }
  var box = nextOf("announcements", ".card");
  var now = Date.now();
  var list = anns.filter(function (a) { return !a.publish_at || new Date(a.publish_at).getTime() <= now; });
  if (box && list.length) {
    box.replaceChildren(el("h3", "", "آخر الإعلانات"));
    list.forEach(function (a) {
      var d = el("div", "");
      d.style.marginTop = "10px";
      d.appendChild(el("strong", "", a.title));
      d.appendChild(el("p", "", a.content));
      box.appendChild(d);
    });
  }
}).catch(function () {});
})();
