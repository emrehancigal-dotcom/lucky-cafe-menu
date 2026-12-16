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
  - "until": duyurunun otomatik kalkacağı an (Türkiye saati, +03:00).
    Bu saatten sonra duyuru kendiliğinden görünmez olur.
  - "program" ve "menu" isteğe bağlıdır (etkinlik akışı ve etkinlik menüsü).
  - "video" isteğe bağlıdır: media/ klasöründeki dikey video ve kapak görseli.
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
    id: "yilbasi-2027", icon: "sparkle", theme: "festive",
    until: "2027-01-01T00:00:00+03:00",
    date: { tr: "31 Aralık · 20.00", en: "December 31 · 8 pm", ar: "31 ديسمبر · 20:00" },
    title: { tr: "Yılbaşı Partisi Lucky Cafe'de!", en: "New Year's Eve Party at Lucky Cafe!", ar: "حفلة رأس السنة في لاكي كافيه!" },
    text: {
      tr: "Yeni yıla güzel müzik, lezzetli yemekler ve sıcak bir atmosferle merhaba diyoruz.",
      en: "Let's welcome the new year with great music, delicious food and a warm atmosphere.",
      ar: "نستقبل العام الجديد بموسيقى جميلة وطعام لذيذ وأجواء دافئة."
    },
    program: [
      { time: "20.00", label: { tr: "Kapı açılışı", en: "Doors open", ar: "فتح الأبواب" } },
      { time: "21.00", label: { tr: "Organizasyon başlangıcı", en: "Party begins", ar: "بداية الحفل" } },
      { time: "22.30", label: { tr: "Oryantal show", en: "Belly dance show", ar: "عرض رقص شرقي" } },
      { time: "23.00", label: { tr: "Sürpriz yılbaşı çekilişi", en: "Surprise New Year raffle", ar: "سحب مفاجئ لرأس السنة" } }
    ],
    menuTitle: { tr: "Yılbaşı menümüz", en: "Our New Year's menu", ar: "قائمة رأس السنة" },
    menu: [
      { title: { tr: "Başlangıçlar", en: "Starters", ar: "المقبلات" },
        items: { tr: ["Acılı ezme", "Babagannuş", "Havuç tarator", "Girit ezme", "Zeytinyağlı yaprak sarma"],
                 en: ["Spicy ezme", "Baba ghanoush", "Carrot tarator", "Cretan ezme", "Stuffed vine leaves in olive oil"],
                 ar: ["إزمة حارة", "بابا غنوج", "طراطور الجزر", "إزمة كريتية", "ورق عنب بزيت الزيتون"] } },
      { title: { tr: "Ara sıcak", en: "Hot starter", ar: "مقبلات ساخنة" },
        items: { tr: ["Paçanga"], en: ["Paçanga börek"], ar: ["بورك باتشانغا"] } },
      { title: { tr: "Ana yemek", en: "Main course", ar: "الطبق الرئيسي" },
        items: { tr: ["Izgara tavuk", "Köfte ızgara (püre eşliğinde)"],
                 en: ["Grilled chicken", "Grilled meatballs (with mashed potatoes)"],
                 ar: ["دجاج مشوي", "كفتة مشوية (مع البطاطا المهروسة)"] } },
      { title: { tr: "Tatlı", en: "Dessert", ar: "الحلوى" },
        items: { tr: ["Mevsim meyveleri"], en: ["Seasonal fruit"], ar: ["فواكه الموسم"] } }
    ],
    tagline: { tr: "Yeni yılın en güzel partisi Lucky Cafe'de!", en: "The best party of the new year is at Lucky Cafe!", ar: "أجمل حفلة في العام الجديد في لاكي كافيه!" },
    button: {
      href: "https://wa.me/905558821005?text=Merhaba%2C%20y%C4%B1lba%C5%9F%C4%B1%20partisi%20i%C3%A7in%20rezervasyon%20yapmak%20istiyorum.",
      label: { tr: "WhatsApp'tan rezervasyon yap", en: "Book on WhatsApp", ar: "احجز عبر واتساب" },
      detail: "0555 882 10 05"
    }
  },
  {
    id: "canli-muzik", icon: "music", theme: "live",
    date: { tr: "Her Cuma & Cumartesi · 20.00", en: "Every Friday & Saturday · 8 pm", ar: "كل جمعة وسبت · 20:00" },
    title: { tr: "Canlı Müzik", en: "Live Music", ar: "موسيقى حية" },
    video: { src: "media/canli-muzik.mp4?v=2", poster: "media/canli-muzik.jpg?v=2" },
    performer: { name: "Emrehan Çığal", instagram: "emrehancigal" },
    text: {
      tr: "Rezervasyon bilgilerini WhatsApp hattımızdan alabilirsiniz.",
      en: "For reservation details, contact us on WhatsApp.",
      ar: "يمكنكم الحصول على معلومات الحجز عبر خط واتساب."
    },
    button: {
      href: "https://wa.me/905558821005?text=Merhaba%2C%20canl%C4%B1%20m%C3%BCzik%20gecesi%20i%C3%A7in%20rezervasyon%20yapmak%20istiyorum.",
      label: { tr: "WhatsApp'tan rezervasyon yap", en: "Book on WhatsApp", ar: "احجز عبر واتساب" },
      detail: "0555 882 10 05"
    }
  }
];
