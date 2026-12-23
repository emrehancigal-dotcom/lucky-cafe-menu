// Masa servisi: masadaki QR (…/?masa=KOD) ile açıldığında "Garson çağır" ve "Hesap iste" düğmelerini gösterir.
// İstek, Lucky Cafe kasasına gider; kasa masayı koddan tanır ve garsonun telefonunda sesli bildirim çalar.
{
  const API = "https://kasa.luckycafeinnovia3.com";
  const match = location.search.match(/[?&]masa=([A-Za-z0-9_-]{32})(?:&|$)/);
  let token = match ? match[1] : null;
  try {
    if (token) sessionStorage.setItem("lc-masa", token);
    else token = sessionStorage.getItem("lc-masa");
  } catch (e) {}
  if (token && /^[A-Za-z0-9_-]{32}$/.test(token)) start(token);

  function start(token) {
    const T = {
      tr: { table: "Masa", waiter: "Garson çağır", bill: "Hesap iste", sending: "Gönderiliyor…",
            waiterOk: "Garsona haber verildi, birazdan yanınızda.", billOk: "Hesap isteğiniz iletildi.",
            wait: "Az önce istek gönderildi. Lütfen biraz bekleyin.", noBill: "Bu masa için açık hesap görünmüyor. Garsonu çağırabilirsiniz.",
            fail: "Şu an iletilemedi. Lütfen garsona el ile işaret edin.", unknown: "Bu QR kodu geçersiz. Lütfen garsona haber verin." },
      en: { table: "Table", waiter: "Call waiter", bill: "Request bill", sending: "Sending…",
            waiterOk: "A waiter is on the way.", billOk: "Your bill request has been sent.",
            wait: "A request was just sent. Please wait a moment.", noBill: "There is no open bill for this table. You can call a waiter.",
            fail: "Could not send right now. Please wave to a waiter.", unknown: "This QR code is not valid. Please tell a waiter." },
      fr: { table: "Table", waiter: "Appeler le serveur", bill: "Demander l'addition", sending: "Envoi…",
            waiterOk: "Un serveur arrive.", billOk: "Votre demande d'addition a été envoyée.",
            wait: "Une demande vient d'être envoyée. Merci de patienter.", noBill: "Aucune addition ouverte pour cette table. Vous pouvez appeler un serveur.",
            fail: "Envoi impossible pour le moment. Faites signe à un serveur.", unknown: "Ce QR code n'est pas valide. Prévenez un serveur." },
      ar: { table: "الطاولة", waiter: "استدعاء النادل", bill: "طلب الحساب", sending: "جارٍ الإرسال…",
            waiterOk: "النادل في الطريق إليك.", billOk: "تم إرسال طلب الحساب.",
            wait: "تم إرسال طلب للتو. يرجى الانتظار قليلاً.", noBill: "لا يوجد حساب مفتوح لهذه الطاولة. يمكنك استدعاء النادل.",
            fail: "تعذر الإرسال الآن. يرجى الإشارة إلى النادل.", unknown: "رمز QR هذا غير صالح. يرجى إبلاغ النادل." }
    };
    const t = () => T[document.documentElement.lang] || T.tr;
    const BELL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>';
    const RECEIPT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>';

    const bar = document.createElement("div");
    bar.className = "masa";
    bar.setAttribute("role", "region");
    bar.innerHTML = `<p class="masa-ad"><b id="masa-ad"></b></p>
      <div class="masa-btns">
        <button type="button" class="masa-btn" data-kind="waiter">${BELL}<span data-t="waiter"></span></button>
        <button type="button" class="masa-btn alt" data-kind="bill">${RECEIPT}<span data-t="bill"></span></button>
      </div>
      <p class="masa-durum" role="status" aria-live="polite"></p>`;
    document.body.appendChild(bar);
    document.body.classList.add("has-masa");
    const status = bar.querySelector(".masa-durum");
    let statusKey = null;

    function label() {
      bar.querySelectorAll("[data-t]").forEach(el => (el.textContent = t()[el.dataset.t]));
      bar.setAttribute("aria-label", t().waiter);
      if (statusKey) status.textContent = t()[statusKey];
    }
    function say(key) {
      statusKey = key;
      status.textContent = key ? t()[key] : "";
    }
    label();
    new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

    fetch(API + "/api/public/menu?table=" + encodeURIComponent(token), { credentials: "omit", cache: "no-store" })
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(menu => { document.getElementById("masa-ad").textContent = String(menu.table || ""); })
      .catch(code => { if (code === 404) say("unknown"); });

    bar.querySelectorAll(".masa-btn").forEach(button => {
      button.addEventListener("click", async () => {
        const kind = button.dataset.kind;
        bar.querySelectorAll(".masa-btn").forEach(b => (b.disabled = true));
        say("sending");
        try {
          const r = await fetch(API + "/api/public/menu/request", {
            method: "POST", credentials: "omit", cache: "no-store",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ table: token, kind })
          });
          if (r.ok) say(kind === "bill" ? "billOk" : "waiterOk");
          else if (r.status === 429) say("wait");
          else if (r.status === 409 && kind === "bill") say("noBill");
          else if (r.status === 404) say("unknown");
          else say("fail");
        } catch (e) {
          say("fail");
        }
        // Art arda basılmasın diye kısa bir bekleme
        setTimeout(() => bar.querySelectorAll(".masa-btn").forEach(b => (b.disabled = false)), 20000);
      });
    });
  }
}
