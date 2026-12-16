/*
  LUCKY CAFE DUYURULARI
  ------------------------------------------------------------
  Menü açılınca çıkan duyuru penceresinin içeriği.
  - Listedeki İLK duyuru her zaman en üstte, "Sabit" etiketiyle görünür.
  - Her duyuru 3 dilde yazılır: tr, en, ar.
  - Bir duyuruyu gizlemek için:  hidden: true
  - "sample: true" olan duyurular yalnızca önizlemede görünür, canlı sitede görünmez.
    Gerçek içeriği yazınca bu satırı silin.
  - "button" isteğe bağlıdır (ör. WhatsApp sipariş bağlantısı).
*/
window.ANNOUNCEMENTS = [
  {
    id: "paket-servis",
    icon: "bike",
    title: {
      tr: "İnnovia 3 sakinlerine özel paket servis",
      en: "Delivery for Innovia 3 residents",
      ar: "خدمة توصيل خاصة لسكان إنوفيا 3"
    },
    text: {
      tr: "30 dakikada sıcacık yemeğin kapında! Kahvaltı, tost, ızgara, hamburger, pizza, pide ve daha fazlası.",
      en: "Hot food at your door in 30 minutes! Breakfast, toasts, grills, burgers, pizza, pide and much more.",
      ar: "طعامك ساخن عند بابك خلال 30 دقيقة! فطور، توست، مشاوي، برغر، بيتزا، بيدا والمزيد."
    },
    points: {
      tr: ["Uygulama komisyonu yok, bekleme yok", "WhatsApp'tan yazın, blok kapınıza sıcacık gelsin", "İlk WhatsApp siparişinize özel ikram"],
      en: ["No app fees, no waiting", "Message us on WhatsApp, delivered hot to your block", "A treat on us with your first WhatsApp order"],
      ar: ["بدون عمولة تطبيقات وبدون انتظار", "راسلنا عبر واتساب ويصلك الطلب ساخنًا إلى بنايتك", "ضيافة خاصة مع أول طلب عبر واتساب"]
    },
    button: {
      href: "https://wa.me/905558821005?text=Merhaba%2C%20sipari%C5%9F%20vermek%20istiyorum.",
      label: { tr: "WhatsApp'tan sipariş ver", en: "Order on WhatsApp", ar: "اطلب عبر واتساب" },
      detail: "0555 882 10 05"
    }
  },
  {
    id: "duyuru-2", icon: "star", sample: true,
    title: { tr: "Örnek duyuru: Günün kahvesi", en: "Sample: Coffee of the day", ar: "مثال: قهوة اليوم" },
    text: {
      tr: "Bu alana ikinci duyurunuz gelecek. Kampanya, yeni ürün veya etkinlik yazabilirsiniz.",
      en: "Your second announcement goes here: a promotion, a new item or an event.",
      ar: "سيظهر إعلانك الثاني هنا: عرض أو منتج جديد أو فعالية."
    }
  },
  {
    id: "duyuru-3", icon: "clock", sample: true,
    title: { tr: "Örnek duyuru: Çalışma saatleri", en: "Sample: Opening hours", ar: "مثال: ساعات العمل" },
    text: {
      tr: "Bu alana üçüncü duyurunuz gelecek.",
      en: "Your third announcement goes here.",
      ar: "سيظهر إعلانك الثالث هنا."
    }
  }
];
