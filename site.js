/* 全站共用：中英文切換、手機選單。
   英文直接寫在 HTML；中文寫在各頁的 window.PAGE_ZH，共用部分在下面的 COMMON_ZH。
   網址加 ?lang=zh 或 ?lang=en 可直接指定語言。 */
(function () {
  "use strict";

  var COMMON_ZH = {
    "nav.research": "研究",
    "nav.projects": "研究計畫",
    "nav.publications": "著作",
    "nav.teaching": "教學",
    "nav.community": "社區實踐",
    "nav.network": "研究網絡",
    "nav.contact": "聯絡",
    "brand": "陳怡君",
    "skip": "跳到主要內容",
    "menu": "選單",
    "link.email": "電子郵件",
    "back.projects": "所有研究計畫",
    "ft.h": "聯絡",
    "ft.lead": "歡迎社區照護、防災整備、高齡政策、人道服務及氣候調適領域的夥伴，探索合作研究與社區參與行動的可能。有意申請的研究生也歡迎來信。",
    "ft.legal": "© 2026 陳怡君 I-Chun Isabelle Chen．氣候照護實驗室 Climate Care Lab"
  };

  var zh = Object.assign({}, COMMON_ZH, window.PAGE_ZH || {});
  var root = document.documentElement;
  var nodes = [].slice.call(document.querySelectorAll("[data-i18n]"));
  var alts = [].slice.call(document.querySelectorAll("[data-i18n-alt]"));
  var btn = document.getElementById("langToggle");
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("mainNav");
  var enTitle = document.title;
  var lang = "en";

  /* 先記住 HTML 裡的英文，切回英文時還原 */
  nodes.forEach(function (n) { n._en = n.innerHTML; });
  alts.forEach(function (n) { n._en = n.alt; });

  function valid(l) { return l === "en" || l === "zh"; }

  function apply(l) {
    lang = l;
    nodes.forEach(function (n) {
      var t = zh[n.getAttribute("data-i18n")];
      n.innerHTML = l === "zh" && t != null ? t : n._en;
    });
    alts.forEach(function (n) {
      var t = zh[n.getAttribute("data-i18n-alt")];
      n.alt = l === "zh" && t != null ? t : n._en;
    });
    /* 連到照護路徑時帶上目前語言 */
    document.querySelectorAll("a[data-lang-link]").forEach(function (a) {
      a.href = a.getAttribute("href").split("?")[0] + "?lang=" + l;
    });
    if (!root.hasAttribute("data-own-lang")) {
      root.setAttribute("data-lang", l);
      root.lang = l === "zh" ? "zh-Hant" : "en";
      document.title = l === "zh" && zh["doc.title"] ? zh["doc.title"] : enTitle;
    }
    if (btn) {
      btn.textContent = l === "zh" ? "English" : "中文";
      btn.lang = l === "zh" ? "en" : "zh-Hant";
      btn.setAttribute("aria-label", l === "zh" ? "Switch to English" : "切換為中文");
    }
  }

  function save(l) { try { localStorage.setItem("icc-lang", l); } catch (e) {} }

  function initial() {
    var q = new URLSearchParams(location.search).get("lang");
    if (valid(q)) { save(q); return q; }
    var s = null;
    /* "lang" 是舊版內頁用的鍵名 */
    try { s = localStorage.getItem("icc-lang") || localStorage.getItem("lang"); } catch (e) {}
    return valid(s) ? s : "en";
  }

  window.SiteLang = { apply: apply, saved: initial };
  apply(initial());

  if (btn) btn.addEventListener("click", function () {
    apply(lang === "zh" ? "en" : "zh");
    save(lang);
    var u = new URL(location.href);
    if (u.searchParams.has("lang")) { u.searchParams.set("lang", lang); history.replaceState(null, "", u); }
  });

  if (menuBtn && nav) {
    var setOpen = function (o) { nav.classList.toggle("open", o); menuBtn.setAttribute("aria-expanded", o); };
    menuBtn.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); menuBtn.focus(); }
    });
  }
})();
