{
  const M = window.MENU;
  const ICONS = {
    cup: '<path d="M5 9h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M9 3c-1 1.5 1 2.5 0 4M12 3c-1 1.5 1 2.5 0 4"/>',
    glass: '<path d="M6 8h12l-1.5 13h-9z"/><path d="M7 13h10M12 8l2-6h3"/>',
    egg: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    leaf: '<path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z"/><path d="M5 19 14 10"/>',
    plate: '<path d="M4 16a8 8 0 0 1 16 0z"/><path d="M3 19h18M12 6v2"/>',
    burger: '<path d="M4 11a8 6 0 0 1 16 0z"/><path d="M3 14h18M5 17h14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/>',
    toast: '<path d="M6 20V11a4 4 0 0 1 0-6h12a4 4 0 0 1 0 6v9z"/>',
    pasta: '<path d="M3 13h18a9 9 0 0 1-18 0z"/><path d="M8 13c0-4 2-7 2-9M12 13c0-4 1-6 3-9"/>',
    cake: '<path d="M4 20V12l13-6a4 4 0 0 1 3 4v10z"/><path d="M4 12h16M4 16h16"/>',
    pizza: '<path d="M12 21 3 6a15 15 0 0 1 18 0z"/><circle cx="10" cy="10" r="1.2"/><circle cx="14" cy="13" r="1.2"/>',
    bike: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17h5l3-6h3l1 6M9 11h4M14 6h3"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    smoke: '<path d="M10 21h4M12 21v-6M9 15h6l-1-4h-4z"/><path d="M12 11V8M11 3c-1.5 1.5 1.5 2.5 0 4M14 4c-1 1 1 2 0 3"/>'
  };
  const T = {
    tr: { al: "Alerjen", alNone: "bulunmuyor", alAsk: "personelimize sorun", alMore: "diğerleri için personelimize sorun", alNote: "Alerjiniz varsa lütfen sipariş vermeden önce personelimize söyleyin. Alerjen bilgilerinin yazılı listesini personelimizden isteyebilirsiniz.",
          slogan: "Güzel zamanlar Lucky Cafe'de…", enjoy: "Afiyet olsun…", empty: "Aradığınız ürün bulunamadı.",
          hours: "Çalışma saatleri: 09:00 – 01:00", prices: "Fiyatlar Türk Lirası (TL) cinsindendir.", search: "Menüde ara…", back: "Kategoriler", count: "ürün", annTitle: "Duyurular", annGo: "Menüye geç", pin: "Sabit", close: "Kapat", next: "Sonraki duyuru" },
    en: { al: "Allergens", alNone: "none", alAsk: "please ask our staff", alMore: "for others, please ask our staff", alNote: "If you have an allergy, please tell our staff before ordering. A written list of allergens is available from our staff on request.",
          slogan: "Good times at Lucky Cafe…", enjoy: "Enjoy your meal…", empty: "No items match your search.",
          hours: "Opening hours: 09:00 – 01:00", prices: "All prices are in Turkish Lira (TL).", search: "Search the menu…", back: "Categories", count: "items", annTitle: "Announcements", annGo: "Go to menu", pin: "Pinned", close: "Close", next: "Next announcement" },
    ar: { al: "مسببات الحساسية", alNone: "لا يوجد", alAsk: "يرجى سؤال الموظفين", alMore: "للمسببات الأخرى يرجى سؤال الموظفين", alNote: "إذا كانت لديك حساسية، يرجى إبلاغ موظفينا قبل الطلب. يمكنك طلب قائمة مكتوبة بمسببات الحساسية من موظفينا.",
          slogan: "أوقات جميلة في لاكي كافيه…", enjoy: "بالهناء والشفاء…", empty: "لم يتم العثور على المنتج.",
          hours: "ساعات العمل: 09:00 – 01:00", prices: "جميع الأسعار بالليرة التركية (TL).", search: "ابحث في القائمة…", back: "الأقسام", count: "منتجات", annTitle: "الإعلانات", annGo: "انتقل إلى القائمة", pin: "مثبّت", close: "إغلاق", next: "الإعلان التالي" },
    fr: { al: "Allergènes", alNone: "aucun", alAsk: "demandez à notre personnel", alMore: "pour les autres, demandez à notre personnel", alNote: "Si vous avez une allergie, prévenez notre personnel avant de commander. La liste écrite des allergènes est disponible sur demande.",
          slogan: "De bons moments au Lucky Cafe…", enjoy: "Bon appétit…", empty: "Aucun produit ne correspond à votre recherche.",
          hours: "Horaires : 09h00 – 01h00", prices: "Tous les prix sont en livres turques (TL).", search: "Rechercher dans le menu…", back: "Catégories", count: "produits", annTitle: "Annonces", annGo: "Voir le menu", pin: "Épinglé", close: "Fermer", next: "Annonce suivante" }
  };
  // Türk Gıda Kodeksi Gıda Etiketleme ve Tüketicileri Bilgilendirme Yönetmeliği'ndeki 14 alerjen
  const ALLERGENS = {
    gluten: { tr: "Gluten", en: "Gluten", fr: "Gluten", ar: "الغلوتين" },
    kabuklu: { tr: "Kabuklu deniz ürünleri", en: "Crustaceans", fr: "Crustacés", ar: "القشريات" },
    yumurta: { tr: "Yumurta", en: "Egg", fr: "Œuf", ar: "البيض" },
    balik: { tr: "Balık", en: "Fish", fr: "Poisson", ar: "السمك" },
    yerfistigi: { tr: "Yer fıstığı", en: "Peanuts", fr: "Arachide", ar: "الفول السوداني" },
    soya: { tr: "Soya", en: "Soy", fr: "Soja", ar: "الصويا" },
    sut: { tr: "Süt (laktoz dahil)", en: "Milk (incl. lactose)", fr: "Lait (y compris lactose)", ar: "الحليب (بما في ذلك اللاكتوز)" },
    kuruyemis: { tr: "Sert kabuklu yemişler", en: "Tree nuts", fr: "Fruits à coque", ar: "المكسرات" },
    kereviz: { tr: "Kereviz", en: "Celery", fr: "Céleri", ar: "الكرفس" },
    hardal: { tr: "Hardal", en: "Mustard", fr: "Moutarde", ar: "الخردل" },
    susam: { tr: "Susam", en: "Sesame", fr: "Sésame", ar: "السمسم" },
    sulfit: { tr: "Kükürt dioksit ve sülfitler", en: "Sulphur dioxide and sulphites", fr: "Anhydride sulfureux et sulfites", ar: "ثاني أكسيد الكبريت والكبريتيت" },
    acibakla: { tr: "Acı bakla", en: "Lupin", fr: "Lupin", ar: "الترمس" },
    yumusakca: { tr: "Yumuşakçalar", en: "Molluscs", fr: "Mollusques", ar: "الرخويات" }
  };
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fold = s => String(s).toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");
  const price = n => n.toLocaleString("tr-TR") + " " + M.currency;
  const icon = (c, cls) => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[c.icon] || ICONS.plate}</svg>`;
  const visible = c => c.items.filter(it => !it.hidden);

  let lang = "tr", fromHome = false;
  try { const s = localStorage.getItem("lc-lang"); if (T[s]) lang = s; } catch (e) {}
  const qs = (location.search.match(/[?&](tr|en|ar|fr)\b/) || [])[1];
  if (qs) lang = qs;
  const subLang = () => (lang === "tr" ? "en" : "tr");

  const hl = (text, q) => {
    if (!q) return esc(text);
    const i = fold(text).indexOf(q);
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
  };

  // Alerjen satırı. Eksik ya da tanınmayan bilgi "yok" gibi görünmesin diye "personelimize sorun" yazılır.
  const allergens = (c, it) => {
    if (c.food === false) return "";
    const t = T[lang], known = Array.isArray(it.al) && it.al.every(k => Object.hasOwn(ALLERGENS, k));
    const text = !known || (it.alSor && !it.al.length) ? t.alAsk : it.al.length ? it.al.map(k => ALLERGENS[k][lang]).join(lang === "ar" ? "، " : ", ") : t.alNone;
    return `<span class="al${known && it.al.length ? " has" : ""}">${esc(t.al)}: <b>${esc(text)}</b>${known && it.al.length && it.alSor ? ` · ${esc(t.alMore)}` : ""}</span>`;
  };

  const section = (c, items, q) => {
    const sub = c[subLang()] !== c[lang] ? `<p class="sub" lang="${subLang()}">${esc(c[subLang()])}</p>` : "";
    return `<section class="cat"><h2>${icon(c, "ico")}${esc(c[lang] || c.tr)}</h2>${sub}
      <ul class="items">${items.map(it => `<li class="item">
        ${it.img ? `<img class="ph" src="${esc(it.img)}" alt="" width="1000" height="800" loading="lazy">` : ""}
        <div class="row"><span class="n">${hl(it[lang] || it.tr, q)}</span><span class="dots"></span><span class="p">${price(it.price)}</span></div>
        ${it.note ? `<span class="note">${esc(it.note[lang] || it.note.tr)}</span>` : ""}${it.desc ? `<span class="desc">${esc(it.desc[lang] || it.desc.tr)}</span>` : ""}${allergens(c, it)}</li>`).join("")}</ul>
      ${c.food === false ? "" : `<p class="al-note">${esc(T[lang].alNote)}</p>`}</section>`;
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
      const items = visible(c).filter(it => fold([it.tr, it.en, it.ar, it.fr, c.tr, c.en, c.ar, c.fr, it.desc && it.desc[lang]].join(" ")).includes(q));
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
    renderAnn();
    const y = window.scrollY;
    route();
    window.scrollTo(0, y);
  }

  // Duyurular
  const WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.6-.1 1.2z"/></svg>';
  const showSamples = !/github\.io$/.test(location.hostname);
  const now = Date.now();
  const anns = () => (window.ANNOUNCEMENTS || []).filter(n => !n.hidden && (showSamples || !n.sample) && !(n.until && now >= Date.parse(n.until)));
  const pick = (o, fb) => (o && (o[lang] || o.tr)) || fb || "";
  let annIdx = 0;
  function card(n, i) {
      const pts = pick(n.points, []);
      const prog = n.program || [], menu = n.menu || [];
      return `<article class="note-card${i === 0 ? " pin" : ""}${n.theme ? " " + esc(n.theme) : ""}">
        <header>${icon(n, "ico")}<div>${i === 0 ? `<span class="pin-tag">${T[lang].pin}</span>` : ""}${n.date ? `<span class="date-tag">${esc(pick(n.date))}</span>` : ""}<h3>${esc(pick(n.title))}</h3></div></header>
        ${n.video ? `<video class="ann-video" src="${esc(n.video.src)}" poster="${esc(n.video.poster || "")}" muted autoplay loop playsinline controls preload="metadata"></video>` : ""}
        ${n.performer ? `<div class="perf"><b>${esc(n.performer.name)}</b>${n.performer.instagram ? `<a href="https://www.instagram.com/${esc(n.performer.instagram)}/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>@${esc(n.performer.instagram)}</a>` : ""}</div>` : ""}
        ${n.text ? `<p>${esc(pick(n.text))}</p>` : ""}
        ${prog.length ? `<ol class="prog">${prog.map(p => `<li><time>${esc(p.time)}</time><span>${esc(pick(p.label))}</span></li>`).join("")}</ol>` : ""}
        ${menu.length ? `<details class="ev-menu"><summary>${esc(pick(n.menuTitle, "Menü"))}</summary>${menu.map(g => `<h4>${esc(pick(g.title))}</h4><p>${pick(g.items, []).map(esc).join(" · ")}</p>`).join("")}</details>` : ""}
        ${n.tagline ? `<p class="tagline">${esc(pick(n.tagline))}</p>` : ""}
        ${pts.length ? `<ul>${pts.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
        ${n.button ? `<a class="wa" href="${esc(n.button.href)}" target="_blank" rel="noopener">${/wa\.me|whatsapp/.test(n.button.href) ? WA : ""}${esc(pick(n.button.label))}${n.button.detail ? ` <small>${esc(n.button.detail)}</small>` : ""}</a>` : ""}
      </article>`;
  }
  function renderAnn() {
    const list = anns();
    if (annIdx >= list.length) annIdx = 0;
    $("ann-list").innerHTML = list.length ? card(list[annIdx], annIdx) : "";
    $("ann-dots").innerHTML = list.length > 1 ? list.map((_, i) => `<i class="${i === annIdx ? "on" : ""}"></i>`).join("") : "";
    const last = annIdx >= list.length - 1;
    $("ann-go").textContent = last ? T[lang].annGo : `${T[lang].next} (${annIdx + 2}/${list.length})`;
    $("ann-x").setAttribute("aria-label", last ? T[lang].close : T[lang].next);
    $("ann-open").setAttribute("aria-label", T[lang].annTitle);
    $("ann-open").hidden = !anns().length;
  }
  function playVids() { $("ann").querySelectorAll("video").forEach(v => { const p = v.play(); if (p) p.catch(() => {}); }); }
  function openAnn() {
    if (!anns().length) return;
    annIdx = 0; renderAnn();
    $("ann").hidden = false; document.body.classList.add("lock");
    playVids(); $("ann-x").focus();
  }
  // Çarpı / alt düğme: sıradaki duyuru ayrı pencerede açılır, sonuncudan sonra menü
  function nextAnn() {
    if (annIdx >= anns().length - 1) return closeAnn();
    $("ann").querySelectorAll("video").forEach(v => v.pause());
    annIdx++; renderAnn();
    const box = $("ann").querySelector(".ann-box");
    box.style.animation = "none"; void box.offsetWidth; box.style.animation = ""; box.scrollTop = 0;
    playVids();
  }
  function closeAnn() {
    $("ann").hidden = true; document.body.classList.remove("lock");
    $("ann").querySelectorAll("video").forEach(v => v.pause());
    try { sessionStorage.setItem("lc-ann", "1"); } catch (e) {}
  }
  $("ann-x").addEventListener("click", nextAnn);
  $("ann-go").addEventListener("click", nextAnn);
  $("ann").addEventListener("click", e => { if (e.target === $("ann")) nextAnn(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !$("ann").hidden) closeAnn(); });
  $("ann-open").addEventListener("click", openAnn);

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
  let seen = false;
  try { seen = sessionStorage.getItem("lc-ann") === "1"; } catch (e) {}
  if (!seen) openAnn();
}
