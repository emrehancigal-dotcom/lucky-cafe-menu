/*
  LUCKY CAFE MENÜ VERİLERİ
  ------------------------------------------------------------
  Menüyü güncellemek için yalnızca bu dosyayı düzenleyin.
  - Fiyat değiştirmek: ilgili ürünün "price" değerini değiştirin.
  - Ürün eklemek: bir kategorinin "items" listesine yeni satır ekleyin:
      { tr: "Türkçe ad", en: "English name", ar: "الاسم بالعربية", price: 150 },
  - Ürünü geçici olarak gizlemek: satıra  hidden: true  ekleyin.
  - Kategori eklemek: "categories" listesine yeni bir blok ekleyin.
  - "note" isteğe bağlıdır (ör. "2 kişilik").
  - "desc" isteğe bağlıdır: ürünün içindekiler açıklaması (tr, en, ar).
*/
window.MENU = {
  currency: "TL",
  categories: [
    {
      id: "icecekler", tr: "Sıcak & Soğuk İçecekler", en: "Hot & Cold Drinks", ar: "المشروبات الساخنة والباردة", icon: "cup",
      items: [
        { tr: "Türk Kahvesi", en: "Turkish Coffee", ar: "قهوة تركية", price: 120 },
        { tr: "Espresso", en: "Espresso", ar: "إسبريسو", price: 120 },
        { tr: "Americano", en: "Americano", ar: "أمريكانو", price: 150 },
        { tr: "Latte", en: "Latte", ar: "لاتيه", price: 160 },
        { tr: "Cappuccino", en: "Cappuccino", ar: "كابتشينو", price: 160 },
        { tr: "Çay", en: "Turkish Tea", ar: "شاي تركي", price: 30 },
        { tr: "Iced Latte", en: "Iced Latte", ar: "لاتيه مثلج", price: 190 },
        { tr: "Iced Americano", en: "Iced Americano", ar: "أمريكانو مثلج", price: 160 },
        { tr: "Milkshake", en: "Milkshake", ar: "ميلك شيك", price: 190 },
        { tr: "Smoothie", en: "Smoothie", ar: "سموذي", price: 200 },
        { tr: "Affogato", en: "Affogato", ar: "أفوغاتو", price: 200 },
        { tr: "Salep", en: "Salep", ar: "سحلب", price: 150 },
        { tr: "Sıcak Çikolata", en: "Hot Chocolate", ar: "شوكولاتة ساخنة", price: 170 }
      ]
    },
    {
      id: "kahvalti", tr: "Kahvaltılar", en: "Breakfast", ar: "الفطور", icon: "egg",
      items: [
        { tr: "Serpme Kahvaltı", en: "Turkish Breakfast Spread", ar: "فطور تركي مشكّل", price: 700, note: { tr: "2 kişilik", en: "for 2", ar: "لشخصين" } },
        { tr: "Sahanda Yumurta", en: "Fried Eggs", ar: "بيض مقلي", price: 100 },
        { tr: "Menemen", en: "Menemen (eggs, tomato & pepper)", ar: "منمن (بيض بالطماطم والفلفل)", price: 200 },
        { tr: "Kahvaltı Tabağı", en: "Breakfast Plate", ar: "طبق الفطور", price: 300 },
        { tr: "Peynirli Omlet", en: "Cheese Omelette", ar: "أومليت بالجبن", price: 180 },
        { tr: "Karışık Omlet", en: "Mixed Omelette", ar: "أومليت مشكّل", price: 200 }
      ]
    },
    {
      id: "salatalar", tr: "Salatalar & Başlangıçlar", en: "Salads & Starters", ar: "السلطات والمقبلات", icon: "leaf",
      items: [
        { tr: "Combo Mix", en: "Combo Mix", ar: "كومبو ميكس", price: 380 },
        { tr: "Tavuklu Sezar", en: "Chicken Caesar Salad", ar: "سلطة سيزر بالدجاج", price: 470 },
        { tr: "Cajun Chicken Salad", en: "Cajun Chicken Salad", ar: "سلطة دجاج كاجون", price: 470 }
      ]
    },
    {
      id: "ana-yemekler", tr: "Ana Yemekler & Tavuklar", en: "Main Dishes & Chicken", ar: "الأطباق الرئيسية والدجاج", icon: "plate",
      items: [
        { tr: "London Chicken", en: "London Chicken", ar: "دجاج لندن", price: 260 },
        { tr: "Chicken Schnitzel", en: "Chicken Schnitzel", ar: "شنيتزل دجاج", price: 300 },
        { tr: "Köri Soslu Tavuk", en: "Curry Chicken", ar: "دجاج بصلصة الكاري", price: 350 },
        { tr: "Barbekü Soslu Tavuk", en: "Barbecue Chicken", ar: "دجاج بصلصة الباربكيو", price: 350 },
        { tr: "Tavuk Pirzola", en: "Chicken Chops", ar: "ريش دجاج", price: 300 },
        { tr: "Mushroom Chicken", en: "Mushroom Chicken", ar: "دجاج بالفطر", price: 350 },
        { tr: "Acılı Hot Chicken", en: "Spicy Hot Chicken", ar: "دجاج حار", price: 350 },
        { tr: "Tavuk Dürüm (Wrap)", en: "Chicken Wrap", ar: "راب دجاج", price: 350 },
        { tr: "Izgara Tavuk", en: "Grilled Chicken", ar: "دجاج مشوي", price: 280 },
        { tr: "Izgara Köfte", en: "Grilled Meatballs", ar: "كفتة مشوية", price: 450 },
        { tr: "Quesadilla Tavuklu", en: "Chicken Quesadilla", ar: "كيساديا بالدجاج", price: 450 }
      ]
    },
    {
      id: "burgerler", tr: "Burgerler", en: "Burgers", ar: "البرغر", icon: "burger",
      items: [
        { tr: "Hamburger", en: "Hamburger", ar: "هامبرغر", price: 400 },
        { tr: "Crispy Chicken Burger", en: "Crispy Chicken Burger", ar: "برغر دجاج مقرمش", price: 350 },
        { tr: "Cheeseburger", en: "Cheeseburger", ar: "تشيز برغر", price: 450 },
        { tr: "Lucky Burger", en: "Lucky Burger", ar: "لاكي برغر", price: 450 }
      ]
    },
    {
      id: "tostlar", tr: "Tostlar", en: "Toasts", ar: "التوست", icon: "toast",
      items: [
        { tr: "Karışık Tost", en: "Mixed Toast", ar: "توست مشكّل", price: 250 },
        { tr: "Kaşarlı Tost", en: "Cheese Toast", ar: "توست بالجبن", price: 200 }
      ]
    },
    {
      id: "makarnalar", tr: "Makarnalar & Mantı", en: "Pasta & Mantı", ar: "المعكرونة والمانتي", icon: "pasta",
      items: [
        { tr: "Spaghetti Bolognese", en: "Spaghetti Bolognese", ar: "سباغيتي بولونيز", price: 300 },
        { tr: "Fettuccine Alfredo", en: "Fettuccine Alfredo", ar: "فيتوتشيني ألفريدو", price: 330 },
        { tr: "Penne Arrabbiata", en: "Penne Arrabbiata", ar: "بيني أرابياتا", price: 250 },
        { tr: "Mantı", en: "Mantı (Turkish dumplings)", ar: "مانتي (زلابية تركية)", price: 400 },
        { tr: "Kızarmış Mantı", en: "Fried Mantı", ar: "مانتي مقلي", price: 400 }
      ]
    },
    {
      id: "pizzalar", tr: "Pizzalar", en: "Pizzas", ar: "البيتزا", icon: "pizza",
      items: [
        { tr: "Karışık Pizza", en: "Mixed Pizza", ar: "بيتزا مشكّلة", price: 380 },
        { tr: "3 Peynirli Pizza", en: "Three Cheese Pizza", ar: "بيتزا الأجبان الثلاثة", price: 380 },
        { tr: "Napoliten Pizza", en: "Neapolitan Pizza", ar: "بيتزا نابوليتانا", price: 380 }
      ]
    },
    {
      id: "nargile", tr: "Nargile", en: "Hookah", ar: "الأرجيلة", icon: "smoke",
      items: [
        { tr: "Bahreyn Nargile", en: "Bahreyn Hookah", ar: "أرجيلة بحرين", price: 450,
          note: { tr: "Türk yapımı klasik lezzet: çift elma, cappuccino ve nane", en: "A Turkish classic: double apple, cappuccino and mint", ar: "نكهة تركية كلاسيكية: تفاحتين، كابتشينو ونعناع" } },
        { tr: "Al Fakher Nargile", en: "Al Fakher Hookah", ar: "أرجيلة الفاخر", price: 450,
          note: { tr: "Efsane çift elma, nane, üzüm-nane ve karpuz", en: "The legendary double apple, mint, grape mint and watermelon", ar: "التفاحتين الشهيرة، نعناع، عنب بالنعناع وبطيخ" } },
        { tr: "Adalya Nargile", en: "Adalya Hookah", ar: "أرجيلة أداليا", price: 450,
          note: { tr: "Meyveli karışımlar: Love 66 (karpuz, kavun, çarkıfelek, nane), Lady Killer (mango, kavun, çilek, nane)", en: "Fruity blends: Love 66 (watermelon, melon, passion fruit, mint), Lady Killer (mango, melon, strawberry, mint)", ar: "خلطات فواكه: لوف 66 (بطيخ، شمام، فاكهة العاطفة، نعناع)، ليدي كيلر (مانجو، شمام، فراولة، نعناع)" } }
      ]
    }
  ]
};
