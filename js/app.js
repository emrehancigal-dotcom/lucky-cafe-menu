{
  const M = window.MENU;
  const ICONS = {
    cup: '<path d="M5 9h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M9 3c-1 1.5 1 2.5 0 4M12 3c-1 1.5 1 2.5 0 4"/>',
    egg: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    leaf: '<path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z"/><path d="M5 19 14 10"/>',
    plate: '<path d="M4 16a8 8 0 0 1 16 0z"/><path d="M3 19h18M12 6v2"/>',
    burger: '<path d="M4 11a8 6 0 0 1 16 0z"/><path d="M3 14h18M5 17h14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/>',
    toast: '<path d="M6 20V11a4 4 0 0 1 0-6h12a4 4 0 0 1 0 6v9z"/>',
    pasta: '<path d="M3 13h18a9 9 0 0 1-18 0z"/><path d="M8 13c0-4 2-7 2-9M12 13c0-4 1-6 3-9"/>',
    pizza: '<path d="M12 21 3 6a15 15 0 0 1 18 0z"/><circle cx="10" cy="10" r="1.2"/><circle cx="14" cy="13" r="1.2"/>',
    smoke: '<path d="M10 21h4M12 21v-6M9 15h6l-1-4h-4z"/><path d="M12 11V8M11 3c-1.5 1.5 1.5 2.5 0 4M14 4c-1 1 1 2 0 3"/>'
  };
  const T = {
    tr: { slogan: "Güzel zamanlar Lucky Cafe'de…", enjoy: "Afiyet olsun…", empty: "Aradığınız ürün bulunamadı.",
          prices: "Fiyatlar Türk Lirası (TL) cinsindendir.", search: "Menüde ara…", back: "Kategoriler", count: "ürün" },
    en: { slogan: "Good times at Lucky Cafe…", enjoy: "Enjoy your meal…", empty: "No items match your search.",
          prices: "All prices are in Turkish Lira (TL).", search: "Search the menu…", back: "Categories", count: "items" },
    ar: { slogan: "أوقات جميلة في لاكي كافيه…", enjoy: "بالهناء والشفاء…", empty: "لم يتم العثور على المنتج.",
          prices: "جميع الأسعار بالليرة التركية (TL).", search: "ابحث في القائمة…", back: "الأقسام", count: "منتجات" }
  };
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fold = s => String(s).toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");
  const price = n => n.toLocaleString("tr-TR") + " " + M.currency;
  const icon = (c, cls) => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[c.icon] || ICONS.plate}</svg>`;
  const visible = c => c.items.filter(it => !it.hidden);

  let lang = "tr", fromHome = false;
  try { const s = localStorage.getItem("lc-lang"); if (T[s]) lang = s; } catch (e) {}
  const qs = (location.search.match(/[?&](tr|en|ar)\b/) || [])[1];
  if (qs) lang = qs;
  const subLang = () => (lang === "tr" ? "en" : "tr");

  const hl = (text, q) => {
    if (!q) return esc(text);
    const i = fold(text).indexOf(q);
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
  };

  const section = (c, items, q) => {
    const sub = c[subLang()] !== c[lang] ? `<p class="sub" lang="${subLang()}">${esc(c[subLang()])}</p>` : "";
    return `<section class="cat"><h2>${icon(c, "ico")}${esc(c[lang] || c.tr)}</h2>${sub}
      <ul class="items">${items.map(it => `<li class="item">
        <span class="n">${hl(it[lang] || it.tr, q)}${it.note ? `<span class="note">${esc(it.note[lang] || it.note.tr)}</span>` : ""}</span>
        <span class="dots"></span><span class="p">${price(it.price)}</span></li>`).join("")}</ul></section>`;
  };

  // Ana sayfa: kategori kartları ya da arama sonuçları
  function renderHome() {
    const q = fold($("q").value.trim());
    $("grid").hidden = !!q;
    $("grid").innerHTML = M.categories.filter(c => visible(c).length).map(c =>
      `<button class="tile" type="button" data-id="${esc(c.id)}">${icon(c, "ico")}<b>${esc(c[lang] || c.tr)}</b>
        <small>${visible(c).length} ${T[lang].count}</small></button>`).join("");
    let shown = 0;
    $("results").innerHTML = !q ? "" : M.categories.map(c => {
      const items = visible(c).filter(it => fold([it.tr, it.en, it.ar, c.tr, c.en, c.ar].join(" ")).includes(q));
      shown += items.length;
      return items.length ? section(c, items, q) : "";
    }).join("");
    $("empty").hidden = !q || shown > 0;
  }

  // Kategori sayfası
  function renderCat(id) {
    const c = M.categories.find(x => x.id === id);
    if (!c) return false;
    $("cat").innerHTML = section(c, visible(c), "");
    $("chips").innerHTML = M.categories.filter(x => visible(x).length)
      .map(x => `<a href="#${esc(x.id)}" class="${x.id === id ? "on" : ""}">${esc(x[lang] || x.tr)}</a>`).join("");
    const on = $("chips").querySelector(".on");
    if (on) on.scrollIntoView({ inline: "center", block: "nearest" });
    return true;
  }

  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    const isCat = !!id && renderCat(id);
    $("home").hidden = isCat;
    $("page").hidden = !isCat;
    if (!isCat) renderHome();
    window.scrollTo(0, 0);
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("#langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
    document.querySelectorAll("[data-i18n]").forEach(el => (el.textContent = T[lang][el.dataset.i18n]));
    $("q").placeholder = T[lang].search;
    $("q").setAttribute("aria-label", T[lang].search);
    const y = window.scrollY;
    route();
    window.scrollTo(0, y);
  }

  $("langs").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || b.dataset.l === lang) return;
    lang = b.dataset.l;
    try { localStorage.setItem("lc-lang", lang); } catch (e) {}
    applyLang();
  });
  $("q").addEventListener("input", renderHome);
  $("grid").addEventListener("click", e => {
    const t = e.target.closest(".tile");
    if (t) { fromHome = true; location.hash = t.dataset.id; }
  });
  $("back").addEventListener("click", () => {
    if (fromHome) { fromHome = false; history.back(); return; }
    history.replaceState(null, "", location.pathname + location.search);
    route();
  });
  addEventListener("hashchange", route);

  applyLang();
}
