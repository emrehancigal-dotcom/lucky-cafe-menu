/*
  LUCKY CAFE MENÜ VERİLERİ
  ------------------------------------------------------------
  Menüyü güncellemek için yalnızca bu dosyayı düzenleyin.
  - Fiyat değiştirmek: ilgili ürünün "price" değerini değiştirin.
  - Ürün eklemek: bir kategorinin "items" listesine yeni satır ekleyin:
      { tr: "Türkçe ad", en: "English name", fr: "Nom en français", ar: "الاسم بالعربية", price: 150, al: ["sut"] },
  - Ürünü geçici olarak gizlemek: satıra  hidden: true  ekleyin.
  - Kategori eklemek: "categories" listesine yeni bir blok ekleyin.
  - "note" isteğe bağlıdır (ör. "2 kişilik").
  - "desc" isteğe bağlıdır: ürünün içindekiler açıklaması (tr, en, ar).
  - "al": ürünün içerdiği alerjenler. Kullanılan ekmek, sos ve hazır ürünlerin paketine de bakın.
      al: ["gluten", "sut"]   içerdiği alerjenler
      al: []                  hiçbirini içermiyor (menüde "Alerjen: bulunmuyor" yazar)
      al yazılmazsa           menüde "Alerjen: personelimize sorun" yazar
    Kullanılabilecek kodlar: gluten, kabuklu, yumurta, balik, yerfistigi, soya, sut, kuruyemis,
    kereviz, hardal, susam, sulfit, acibakla, yumusakca
  - Kategoride  food: false  varsa (nargile) alerjen satırı gösterilmez.
*/
window.MENU = {
  currency: "TL",
  categories: [
    {
      id: "sicak-icecekler", tr: "Sıcak İçecekler", en: "Hot Drinks", fr: "Boissons chaudes", ar: "المشروبات الساخنة", icon: "cup",
      items: [
        { tr: "Türk Kahvesi", en: "Turkish Coffee", fr: "Café turc", ar: "قهوة تركية", price: 130, al: [] },
        { tr: "Espresso", en: "Espresso", fr: "Espresso", ar: "إسبريسو", price: 130, al: [] },
        { tr: "Duble Espresso", en: "Double Espresso", fr: "Double espresso", ar: "دبل إسبريسو", price: 200, al: [] },
        { tr: "Americano", en: "Americano", fr: "Americano", ar: "أمريكانو", price: 170, al: [] },
        { tr: "Latte", en: "Latte", fr: "Latte", ar: "لاتيه", price: 180, al: ["sut"] },
        { tr: "Cappuccino", en: "Cappuccino", fr: "Cappuccino", ar: "كابتشينو", price: 180, al: ["sut"] },
        { tr: "Çay", en: "Turkish Tea", fr: "Thé turc", ar: "شاي تركي", price: 35, al: [] },
        { tr: "Bitki Çayı", en: "Herbal Tea", fr: "Tisane", ar: "شاي أعشاب", price: 160, al: [] },
        { tr: "Oralet", en: "Oralet (hot fruit drink)", fr: "Oralet (boisson chaude aux fruits)", ar: "أوراليت (مشروب فواكه ساخن)", price: 50, al: [] },
        { tr: "Salep", en: "Salep", fr: "Salep", ar: "سحلب", price: 170, al: ["sut"] },
        { tr: "Sıcak Çikolata", en: "Hot Chocolate", fr: "Chocolat chaud", ar: "شوكولاتة ساخنة", price: 170, al: ["sut", "soya"] },
        { tr: "Cafe Panna Cotta", en: "Cafe Panna Cotta", fr: "Cafe Panna Cotta", ar: "كافيه بانا كوتا", price: 275, al: ["sut"] },
        { tr: "Cafe Mocha", en: "Cafe Mocha", fr: "Café moka", ar: "كافيه موكا", price: 275, al: ["sut", "soya"] }
      ]
    },
    {
      id: "soguk-icecekler", tr: "Soğuk İçecekler", en: "Cold Drinks", fr: "Boissons froides", ar: "المشروبات الباردة", icon: "glass",
      items: [
        { tr: "Iced Latte", en: "Iced Latte", fr: "Latte glacé", ar: "لاتيه مثلج", price: 200, al: ["sut"] },
        { tr: "Iced Americano", en: "Iced Americano", fr: "Americano glacé", ar: "أمريكانو مثلج", price: 180, al: [] },
        { tr: "Lucky Cafe Coffee", en: "Lucky Cafe Coffee", fr: "Lucky Cafe Coffee", ar: "قهوة لاكي كافيه", price: 275 },
        { tr: "Milkshake", en: "Milkshake", fr: "Milkshake", ar: "ميلك شيك", price: 220, al: ["sut"] },
        { tr: "Smoothie", en: "Smoothie", fr: "Smoothie", ar: "سموذي", price: 240 },
        { tr: "Affogato", en: "Affogato", fr: "Affogato", ar: "أفوغاتو", price: 230, al: ["sut"] },
        { tr: "Ayran", en: "Ayran (yogurt drink)", fr: "Ayran (boisson au yaourt)", ar: "عيران", price: 60, al: ["sut"] },
        { tr: "Churchill", en: "Churchill (soda, lemon & salt)", fr: "Churchill (eau gazeuse, citron et sel)", ar: "تشرشل (صودا بالليمون والملح)", price: 100, al: [] },
        { tr: "Cola", en: "Cola", fr: "Cola", ar: "كولا", price: 130, al: [] },
        { tr: "Fuse Tea", en: "Fuse Tea", fr: "Fuse Tea", ar: "فيوز تي", price: 130, al: [] },
        { tr: "Sıkma Nar Suyu", en: "Fresh Pomegranate Juice", fr: "Jus de grenade pressé", ar: "عصير رمان طازج", price: 230, al: [] },
        { tr: "Sıkma Portakal Suyu", en: "Fresh Orange Juice", fr: "Jus d'orange pressé", ar: "عصير برتقال طازج", price: 230, al: [] },
        { tr: "Red Bull", en: "Red Bull", fr: "Red Bull", ar: "ريد بول", price: 190, al: [] },
        { tr: "Soda", en: "Sparkling Mineral Water", fr: "Eau minérale gazeuse", ar: "مياه معدنية غازية", price: 70, al: [] },
        { tr: "Meyveli Soda", en: "Fruit-Flavoured Mineral Water", fr: "Eau gazeuse aromatisée aux fruits", ar: "مياه غازية بنكهة الفواكه", price: 90, al: [] },
        { tr: "Cappy Meyve Suyu", en: "Cappy Fruit Juice", fr: "Jus de fruits Cappy", ar: "عصير فواكه كابي", price: 130, al: [] },
        { tr: "Su", en: "Water", fr: "Eau", ar: "ماء", price: 35, al: [] }
      ]
    },
    {
      id: "detox", tr: "Detox & Taze", en: "Detox & Fresh", fr: "Détox et jus frais", ar: "ديتوكس وعصائر طازجة", icon: "leaf",
      items: [
        { tr: "Taze Meyve Suları", en: "Fresh Juices", fr: "Jus frais", ar: "عصائر طازجة", price: 230, al: [], note: { tr: "elma / havuç / portakal", en: "apple / carrot / orange", fr: "pomme / carotte / orange", ar: "تفاح / جزر / برتقال" } },
        { tr: "Adam's Apple", en: "Adam's Apple", fr: "Adam's Apple", ar: "آدمز آبل", price: 240, al: [], note: { tr: "yeşil elma, havuç, portakal", en: "green apple, carrot, orange", fr: "pomme verte, carotte, orange", ar: "تفاح أخضر، جزر، برتقال" } },
        { tr: "Fitom", en: "Fitom", fr: "Fitom", ar: "فيتوم", price: 240, al: [], note: { tr: "ananas, çilek, portakal", en: "pineapple, strawberry, orange", fr: "ananas, fraise, orange", ar: "أناناس، فراولة، برتقال" } },
        { tr: "Pine Mix", en: "Pine Mix", fr: "Pine Mix", ar: "باين ميكس", price: 240, al: [], note: { tr: "ananas, muz, yeşil elma, fesleğen", en: "pineapple, banana, green apple, basil", fr: "ananas, banane, pomme verte, basilic", ar: "أناناس، موز، تفاح أخضر، ريحان" } },
        { tr: "Dr. Juice", en: "Dr. Juice", fr: "Dr. Juice", ar: "دكتور جوس", price: 260, al: [], note: { tr: "portakal, limon, yeşil elma, zencefil", en: "orange, lemon, green apple, ginger", fr: "orange, citron, pomme verte, gingembre", ar: "برتقال، ليمون، تفاح أخضر، زنجبيل" } },
        { tr: "Detox Green", en: "Detox Green", fr: "Detox Green", ar: "ديتوكس جرين", price: 260, al: [], note: { tr: "salatalık, yeşil elma, maydanoz, nane, limon, dereotu", en: "cucumber, green apple, parsley, mint, lemon, dill", fr: "concombre, pomme verte, persil, menthe, citron, aneth", ar: "خيار، تفاح أخضر، بقدونس، نعناع، ليمون، شبت" } },
        { tr: "Detox Red", en: "Detox Red", fr: "Detox Red", ar: "ديتوكس ريد", price: 260, al: [], note: { tr: "kırmızı pancar, havuç, elma, limon", en: "beetroot, carrot, apple, lemon", fr: "betterave rouge, carotte, pomme, citron", ar: "شمندر أحمر، جزر، تفاح، ليمون" } }
      ]
    },
    {
      id: "kahvalti", tr: "Kahvaltılar", en: "Breakfast", fr: "Petit-déjeuner", ar: "الفطور", icon: "egg",
      items: [
        { tr: "Serpme Kahvaltı", en: "Turkish Breakfast Spread", fr: "Petit-déjeuner turc à partager", ar: "فطور تركي مشكّل", price: 750, al: ["gluten", "sut", "yumurta"], note: { tr: "2 kişilik", en: "for 2", fr: "pour 2 personnes", ar: "لشخصين" } },
        { tr: "Sahanda Yumurta", en: "Fried Eggs", fr: "Œufs au plat", ar: "بيض مقلي", price: 150, al: ["sut", "yumurta"] },
        { tr: "Menemen", en: "Menemen (eggs, tomato & pepper)", fr: "Menemen (œufs, tomate et poivron)", ar: "منمن (بيض بالطماطم والفلفل)", price: 250, al: ["sut", "yumurta"] },
        { tr: "Kahvaltı Tabağı", en: "Breakfast Plate", fr: "Assiette petit-déjeuner", ar: "طبق الفطور", price: 350, al: ["gluten", "sut", "yumurta"] },
        { tr: "Peynirli Omlet", en: "Cheese Omelette", fr: "Omelette au fromage", ar: "أومليت بالجبن", price: 230, al: ["sut", "yumurta"] },
        { tr: "Karışık Omlet", en: "Mixed Omelette", fr: "Omelette mixte", ar: "أومليت مشكّل", price: 250, al: ["sut", "yumurta"] }
      ]
    },
    {
      id: "salatalar", tr: "Salatalar & Başlangıçlar", en: "Salads & Starters", fr: "Salades et entrées", ar: "السلطات والمقبلات", icon: "leaf",
      items: [
        { tr: "Combo Mix", en: "Combo Mix", fr: "Combo Mix", ar: "كومبو ميكس", price: 395, al: ["gluten", "sut", "yumurta"] },
        { tr: "Tavuklu Sezar", en: "Chicken Caesar Salad", fr: "Salade César au poulet", ar: "سلطة سيزر بالدجاج", price: 470, al: ["gluten", "sut", "yumurta", "balik", "hardal"] },
        { tr: "Cajun Chicken Salad", en: "Cajun Chicken Salad", fr: "Salade de poulet cajun", ar: "سلطة دجاج كاجون", price: 470, al: ["sut", "yumurta", "hardal"] },
        { tr: "Patates Tabağı", en: "French Fries Plate", fr: "Assiette de frites", ar: "طبق بطاطس مقلية", price: 250, al: [] },
        { tr: "Sigara Böreği", en: "Sigara Böreği (crispy cheese rolls)", fr: "Sigara böreği (rouleaux croustillants au fromage)", ar: "سيجارة بوريك (لفائف الجبن المقرمشة)", price: 250, al: ["gluten", "sut"] },
        { tr: "Soğuk Sandwich", en: "Cold Sandwich", fr: "Sandwich froid", ar: "ساندويتش بارد", price: 300 },
        { tr: "Çerez", en: "Mixed Nuts", fr: "Assortiment de fruits secs", ar: "مكسرات مشكّلة", price: 150, al: ["kuruyemis", "yerfistigi"] }
      ]
    },
    {
      id: "ana-yemekler", tr: "Ana Yemekler & Tavuklar", en: "Main Dishes & Chicken", fr: "Plats principaux et poulet", ar: "الأطباق الرئيسية والدجاج", icon: "plate",
      items: [
        { tr: "London Chicken", en: "London Chicken", fr: "London Chicken", ar: "دجاج لندن", price: 290, al: ["gluten", "sut"] },
        { tr: "Chicken Schnitzel", en: "Chicken Schnitzel", fr: "Escalope de poulet panée", ar: "شنيتزل دجاج", price: 340, al: ["gluten", "yumurta"] },
        { tr: "Köri Soslu Tavuk", en: "Curry Chicken", fr: "Poulet au curry", ar: "دجاج بصلصة الكاري", price: 390, al: ["gluten", "sut", "hardal"] },
        { tr: "Barbekü Soslu Tavuk", en: "Barbecue Chicken", fr: "Poulet sauce barbecue", ar: "دجاج بصلصة الباربكيو", price: 390, al: ["gluten", "sut", "hardal"] },
        { tr: "Tavuk Pirzola", en: "Chicken Chops", fr: "Côtelettes de poulet", ar: "ريش دجاج", price: 330, al: ["gluten", "sut"] },
        { tr: "Mushroom Chicken", en: "Mushroom Chicken", fr: "Poulet aux champignons", ar: "دجاج بالفطر", price: 380, al: ["gluten", "sut"] },
        { tr: "Acılı Hot Chicken", en: "Spicy Hot Chicken", fr: "Poulet épicé", ar: "دجاج حار", price: 380, al: ["gluten", "yumurta"] },
        { tr: "Tavuk Dürüm (Wrap)", en: "Chicken Wrap", fr: "Wrap au poulet", ar: "راب دجاج", price: 380, al: ["gluten", "yumurta", "hardal"] },
        { tr: "Izgara Tavuk", en: "Grilled Chicken", fr: "Poulet grillé", ar: "دجاج مشوي", price: 295, al: ["gluten", "sut"] },
        { tr: "Izgara Köfte", en: "Grilled Meatballs", fr: "Boulettes de viande grillées", ar: "كفتة مشوية", price: 480, al: ["gluten", "sut", "yumurta"] },
        { tr: "Quesadilla Tavuklu", en: "Chicken Quesadilla", fr: "Quesadilla au poulet", ar: "كيساديا بالدجاج", price: 470, al: ["gluten", "sut"] }
      ]
    },
    {
      id: "burgerler", tr: "Burgerler", en: "Burgers", fr: "Burgers", ar: "البرغر", icon: "burger",
      items: [
        { tr: "Hamburger", en: "Hamburger", fr: "Hamburger", ar: "هامبرغر", price: 420, al: ["gluten", "yumurta", "hardal", "susam"] },
        { tr: "Crispy Chicken Burger", en: "Crispy Chicken Burger", fr: "Burger au poulet croustillant", ar: "برغر دجاج مقرمش", price: 370, al: ["gluten", "yumurta", "hardal", "susam"] },
        { tr: "Cheeseburger", en: "Cheeseburger", fr: "Cheeseburger", ar: "تشيز برغر", price: 450, al: ["gluten", "sut", "yumurta", "hardal", "susam"] },
        { tr: "Double Burger", en: "Double Burger", fr: "Double burger", ar: "دبل برغر", price: 490, al: ["gluten", "sut", "yumurta", "hardal", "susam"] },
        { tr: "Lucky Burger", en: "Lucky Burger", fr: "Lucky Burger", ar: "لاكي برغر", price: 450, al: ["gluten", "sut", "yumurta", "hardal", "susam"] }
      ]
    },
    {
      id: "tostlar", tr: "Tostlar", en: "Toasts", fr: "Croques", ar: "التوست", icon: "toast",
      items: [
        { tr: "Karışık Tost", en: "Mixed Toast", fr: "Croque mixte", ar: "توست مشكّل", price: 285, al: ["gluten", "sut"] },
        { tr: "Kaşarlı Tost", en: "Cheese Toast", fr: "Croque au fromage", ar: "توست بالجبن", price: 250, al: ["gluten", "sut"] }
      ]
    },
    {
      id: "makarnalar", tr: "Makarnalar & Mantı", en: "Pasta & Mantı", fr: "Pâtes et mantı", ar: "المعكرونة والمانتي", icon: "pasta",
      items: [
        { tr: "Spaghetti Bolognese", en: "Spaghetti Bolognese", fr: "Spaghetti bolognaise", ar: "سباغيتي بولونيز", price: 380, al: ["gluten", "sut"] },
        { tr: "Fettuccine Alfredo", en: "Fettuccine Alfredo", fr: "Fettuccine Alfredo", ar: "فيتوتشيني ألفريدو", price: 380, al: ["gluten", "sut", "yumurta"] },
        { tr: "Penne Arrabbiata", en: "Penne Arrabbiata", fr: "Penne all'arrabbiata", ar: "بيني أرابياتا", price: 300, al: ["gluten"] },
        { tr: "Mantı", en: "Mantı (Turkish dumplings)", fr: "Mantı (raviolis turcs)", ar: "مانتي (زلابية تركية)", price: 400, al: ["gluten", "sut", "yumurta"] },
        { tr: "Kızarmış Mantı", en: "Fried Mantı", fr: "Mantı frits", ar: "مانتي مقلي", price: 400, al: ["gluten", "sut", "yumurta"] }
      ]
    },
    {
      id: "pizzalar", tr: "Pizzalar", en: "Pizzas", fr: "Pizzas", ar: "البيتزا", icon: "pizza",
      items: [
        { tr: "Karışık Pizza", en: "Mixed Pizza", fr: "Pizza mixte", ar: "بيتزا مشكّلة", price: 390, al: ["gluten", "sut"] },
        { tr: "3 Peynirli Pizza", en: "Three Cheese Pizza", fr: "Pizza trois fromages", ar: "بيتزا الأجبان الثلاثة", price: 390, al: ["gluten", "sut"] },
        { tr: "Napoliten Pizza", en: "Neapolitan Pizza", fr: "Pizza napolitaine", ar: "بيتزا نابوليتانا", price: 390, al: ["gluten", "sut"] }
      ]
    },
    {
      id: "nargile", tr: "Nargile", en: "Hookah", fr: "Chicha", ar: "الأرجيلة", icon: "smoke", food: false,
      items: [
        { tr: "Bahreyn Nargile", en: "Bahreyn Hookah", fr: "Chicha Bahreyn", ar: "أرجيلة بحرين", price: 490,
          note: { tr: "Türk yapımı klasik lezzet: çift elma, cappuccino ve nane", en: "A Turkish classic: double apple, cappuccino and mint", fr: "Un classique turc : double pomme, cappuccino et menthe", ar: "نكهة تركية كلاسيكية: تفاحتين، كابتشينو ونعناع" } },
        { tr: "Al Fakher Nargile", en: "Al Fakher Hookah", fr: "Chicha Al Fakher", ar: "أرجيلة الفاخر", price: 490,
          note: { tr: "Efsane çift elma, nane, üzüm-nane ve karpuz", en: "The legendary double apple, mint, grape mint and watermelon", fr: "La légendaire double pomme, menthe, raisin-menthe et pastèque", ar: "التفاحتين الشهيرة، نعناع، عنب بالنعناع وبطيخ" } },
        { tr: "Adalya Nargile", en: "Adalya Hookah", fr: "Chicha Adalya", ar: "أرجيلة أداليا", price: 490,
          note: { tr: "Meyveli karışımlar: Love 66 (karpuz, kavun, çarkıfelek, nane), Lady Killer (mango, kavun, çilek, nane)", en: "Fruity blends: Love 66 (watermelon, melon, passion fruit, mint), Lady Killer (mango, melon, strawberry, mint)", fr: "Mélanges fruités : Love 66 (pastèque, melon, fruit de la passion, menthe), Lady Killer (mangue, melon, fraise, menthe)", ar: "خلطات فواكه: لوف 66 (بطيخ، شمام، فاكهة العاطفة، نعناع)، ليدي كيلر (مانجو، شمام، فراولة، نعناع)" } }
      ]
    }
  ]
};
