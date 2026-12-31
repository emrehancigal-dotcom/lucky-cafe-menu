/*
  LUCKY CAFE MENÜ VERİLERİ
  ------------------------------------------------------------
  Menüyü güncellemek için yalnızca bu dosyayı düzenleyin.
  - Fiyat değiştirmek: ilgili ürünün "price" değerini değiştirin.
  - Ürün eklemek: bir kategorinin "items" listesine yeni satır ekleyin:
      { tr: "Türkçe ad", en: "English name", fr: "Nom en français", ar: "الاسم بالعربية", price: 150 },
  - Ürünü geçici olarak gizlemek: satıra  hidden: true  ekleyin.
  - Kategori eklemek: "categories" listesine yeni bir blok ekleyin.
  - "note" isteğe bağlıdır (ör. "2 kişilik").
  - "desc" isteğe bağlıdır: ürünün içindekiler açıklaması (tr, en, fr, ar).
  - "img" isteğe bağlıdır: ürün fotoğrafı, ör.  img: "img/urunler/ad.jpg"
*/
window.MENU = {
  currency: "TL",
  categories: [
    {
      id: "sicak-icecekler", tr: "Sıcak İçecekler", en: "Hot Drinks", fr: "Boissons chaudes", ar: "المشروبات الساخنة", icon: "cup",
      items: [
        { tr: "Türk Kahvesi", en: "Turkish Coffee", fr: "Café turc", ar: "قهوة تركية", price: 130 },
        { tr: "Espresso", en: "Espresso", fr: "Espresso", ar: "إسبريسو", price: 130 },
        { tr: "Duble Espresso", en: "Double Espresso", fr: "Double espresso", ar: "دبل إسبريسو", price: 200 },
        { tr: "Americano", en: "Americano", fr: "Americano", ar: "أمريكانو", price: 170 },
        { tr: "Latte", en: "Latte", fr: "Latte", ar: "لاتيه", price: 180 },
        { tr: "Cappuccino", en: "Cappuccino", fr: "Cappuccino", ar: "كابتشينو", price: 180 },
        { tr: "Çay", en: "Turkish Tea", fr: "Thé turc", ar: "شاي تركي", price: 35 },
        { tr: "Bitki Çayı", en: "Herbal Tea", fr: "Tisane", ar: "شاي أعشاب", price: 160 },
        { tr: "Oralet", en: "Oralet (hot fruit drink)", fr: "Oralet (boisson chaude aux fruits)", ar: "أوراليت (مشروب فواكه ساخن)", price: 50 },
        { tr: "Salep", en: "Salep", fr: "Salep", ar: "سحلب", price: 170 },
        { tr: "Sıcak Çikolata", en: "Hot Chocolate", fr: "Chocolat chaud", ar: "شوكولاتة ساخنة", price: 170 },
        { tr: "Cafe Panna Cotta", en: "Cafe Panna Cotta", fr: "Cafe Panna Cotta", ar: "كافيه بانا كوتا", price: 275 },
        { tr: "Cafe Mocha", en: "Cafe Mocha", fr: "Café moka", ar: "كافيه موكا", price: 275 }
      ]
    },
    {
      id: "soguk-icecekler", tr: "Soğuk İçecekler", en: "Cold Drinks", fr: "Boissons froides", ar: "المشروبات الباردة", icon: "glass",
      items: [
        { tr: "Iced Latte", en: "Iced Latte", fr: "Latte glacé", ar: "لاتيه مثلج", price: 200 },
        { tr: "Iced Americano", en: "Iced Americano", fr: "Americano glacé", ar: "أمريكانو مثلج", price: 180 },
        { tr: "Lucky Cafe Coffee", en: "Lucky Cafe Coffee", fr: "Lucky Cafe Coffee", ar: "قهوة لاكي كافيه", price: 275 },
        { tr: "Milkshake", en: "Milkshake", fr: "Milkshake", ar: "ميلك شيك", price: 220 },
        { tr: "Smoothie", en: "Smoothie", fr: "Smoothie", ar: "سموذي", price: 240 },
        { tr: "Affogato", en: "Affogato", fr: "Affogato", ar: "أفوغاتو", price: 230 },
        { tr: "Ayran", en: "Ayran (yogurt drink)", fr: "Ayran (boisson au yaourt)", ar: "عيران", price: 60 },
        { tr: "Churchill", en: "Churchill (soda, lemon & salt)", fr: "Churchill (eau gazeuse, citron et sel)", ar: "تشرشل (صودا بالليمون والملح)", price: 100 },
        { tr: "Cola", en: "Cola", fr: "Cola", ar: "كولا", price: 130 },
        { tr: "Fuse Tea", en: "Fuse Tea", fr: "Fuse Tea", ar: "فيوز تي", price: 130 },
        { tr: "Sıkma Nar Suyu", en: "Fresh Pomegranate Juice", fr: "Jus de grenade pressé", ar: "عصير رمان طازج", price: 230 },
        { tr: "Sıkma Portakal Suyu", en: "Fresh Orange Juice", fr: "Jus d'orange pressé", ar: "عصير برتقال طازج", price: 230 },
        { tr: "Red Bull", en: "Red Bull", fr: "Red Bull", ar: "ريد بول", price: 190 },
        { tr: "Soda", en: "Sparkling Mineral Water", fr: "Eau minérale gazeuse", ar: "مياه معدنية غازية", price: 70 },
        { tr: "Meyveli Soda", en: "Fruit-Flavoured Mineral Water", fr: "Eau gazeuse aromatisée aux fruits", ar: "مياه غازية بنكهة الفواكه", price: 90 },
        { tr: "Cappy Meyve Suyu", en: "Cappy Fruit Juice", fr: "Jus de fruits Cappy", ar: "عصير فواكه كابي", price: 130 },
        { tr: "Su", en: "Water", fr: "Eau", ar: "ماء", price: 35 }
      ]
    },
    {
      id: "detox", tr: "Detox & Taze", en: "Detox & Fresh", fr: "Détox et jus frais", ar: "ديتوكس وعصائر طازجة", icon: "leaf",
      items: [
        { tr: "Taze Meyve Suları", en: "Fresh Juices", fr: "Jus frais", ar: "عصائر طازجة", price: 230, note: { tr: "elma / havuç / portakal", en: "apple / carrot / orange", fr: "pomme / carotte / orange", ar: "تفاح / جزر / برتقال" } },
        { tr: "Adam's Apple", en: "Adam's Apple", fr: "Adam's Apple", ar: "آدمز آبل", price: 240, note: { tr: "yeşil elma, havuç, portakal", en: "green apple, carrot, orange", fr: "pomme verte, carotte, orange", ar: "تفاح أخضر، جزر، برتقال" } },
        { tr: "Fitom", en: "Fitom", fr: "Fitom", ar: "فيتوم", price: 240, note: { tr: "ananas, çilek, portakal", en: "pineapple, strawberry, orange", fr: "ananas, fraise, orange", ar: "أناناس، فراولة، برتقال" } },
        { tr: "Pine Mix", en: "Pine Mix", fr: "Pine Mix", ar: "باين ميكس", price: 240, note: { tr: "ananas, muz, yeşil elma, fesleğen", en: "pineapple, banana, green apple, basil", fr: "ananas, banane, pomme verte, basilic", ar: "أناناس، موز، تفاح أخضر، ريحان" } },
        { tr: "Dr. Juice", en: "Dr. Juice", fr: "Dr. Juice", ar: "دكتور جوس", price: 260, note: { tr: "portakal, limon, yeşil elma, zencefil", en: "orange, lemon, green apple, ginger", fr: "orange, citron, pomme verte, gingembre", ar: "برتقال، ليمون، تفاح أخضر، زنجبيل" } },
        { tr: "Detox Green", en: "Detox Green", fr: "Detox Green", ar: "ديتوكس جرين", price: 260, note: { tr: "salatalık, yeşil elma, maydanoz, nane, limon, dereotu", en: "cucumber, green apple, parsley, mint, lemon, dill", fr: "concombre, pomme verte, persil, menthe, citron, aneth", ar: "خيار، تفاح أخضر، بقدونس، نعناع، ليمون، شبت" } },
        { tr: "Detox Red", en: "Detox Red", fr: "Detox Red", ar: "ديتوكس ريد", price: 260, note: { tr: "kırmızı pancar, havuç, elma, limon", en: "beetroot, carrot, apple, lemon", fr: "betterave rouge, carotte, pomme, citron", ar: "شمندر أحمر، جزر، تفاح، ليمون" } }
      ]
    },
    {
      id: "kahvalti", tr: "Kahvaltılar", en: "Breakfast", fr: "Petit-déjeuner", ar: "الفطور", icon: "egg",
      items: [
        { tr: "Serpme Kahvaltı", en: "Turkish Breakfast Spread", fr: "Petit-déjeuner turc à partager", ar: "فطور تركي مشكّل", price: 750, note: { tr: "2 kişilik", en: "for 2", fr: "pour 2 personnes", ar: "لشخصين" } },
        { tr: "Sahanda Yumurta", en: "Fried Eggs", fr: "Œufs au plat", ar: "بيض مقلي", price: 150 },
        { tr: "Menemen", en: "Menemen (eggs, tomato & pepper)", fr: "Menemen (œufs, tomate et poivron)", ar: "منمن (بيض بالطماطم والفلفل)", price: 250 },
        { tr: "Kahvaltı Tabağı", en: "Breakfast Plate", fr: "Assiette petit-déjeuner", ar: "طبق الفطور", price: 350 },
        { tr: "Peynirli Omlet", en: "Cheese Omelette", fr: "Omelette au fromage", ar: "أومليت بالجبن", price: 230 },
        { tr: "Karışık Omlet", en: "Mixed Omelette", fr: "Omelette mixte", ar: "أومليت مشكّل", price: 250 }
      ]
    },
    {
      id: "salatalar", tr: "Salatalar & Başlangıçlar", en: "Salads & Starters", fr: "Salades et entrées", ar: "السلطات والمقبلات", icon: "leaf",
      items: [
        { tr: "Combo Mix", en: "Combo Mix", fr: "Combo Mix", ar: "كومبو ميكس", price: 395 },
        { tr: "Tavuklu Sezar", en: "Chicken Caesar Salad", fr: "Salade César au poulet", ar: "سلطة سيزر بالدجاج", price: 470 },
        { tr: "Cajun Chicken Salad", en: "Cajun Chicken Salad", fr: "Salade de poulet cajun", ar: "سلطة دجاج كاجون", price: 470 },
        { tr: "Patates Tabağı", en: "French Fries Plate", fr: "Assiette de frites", ar: "طبق بطاطس مقلية", price: 250 },
        { tr: "Sigara Böreği", en: "Sigara Böreği (crispy cheese rolls)", fr: "Sigara böreği (rouleaux croustillants au fromage)", ar: "سيجارة بوريك (لفائف الجبن المقرمشة)", price: 250 },
        { tr: "Soğuk Sandwich", en: "Cold Sandwich", fr: "Sandwich froid", ar: "ساندويتش بارد", price: 300 },
        { tr: "Çerez", en: "Mixed Nuts", fr: "Assortiment de fruits secs", ar: "مكسرات مشكّلة", price: 150 }
      ]
    },
    {
      id: "ana-yemekler", tr: "Ana Yemekler & Tavuklar", en: "Main Dishes & Chicken", fr: "Plats principaux et poulet", ar: "الأطباق الرئيسية والدجاج", icon: "plate",
      items: [
        { tr: "London Chicken", en: "London Chicken", fr: "London Chicken", ar: "دجاج لندن", price: 290 },
        { tr: "Chicken Schnitzel", en: "Chicken Schnitzel", fr: "Escalope de poulet panée", ar: "شنيتزل دجاج", price: 340 },
        { tr: "Köri Soslu Tavuk", en: "Curry Chicken", fr: "Poulet au curry", ar: "دجاج بصلصة الكاري", price: 390 },
        { tr: "Barbekü Soslu Tavuk", en: "Barbecue Chicken", fr: "Poulet sauce barbecue", ar: "دجاج بصلصة الباربكيو", price: 390 },
        { tr: "Tavuk Pirzola", en: "Chicken Chops", fr: "Côtelettes de poulet", ar: "ريش دجاج", price: 330 },
        { tr: "Mushroom Chicken", en: "Mushroom Chicken", fr: "Poulet aux champignons", ar: "دجاج بالفطر", price: 380 },
        { tr: "Acılı Hot Chicken", en: "Spicy Hot Chicken", fr: "Poulet épicé", ar: "دجاج حار", price: 380 },
        { tr: "Tavuk Dürüm (Wrap)", en: "Chicken Wrap", fr: "Wrap au poulet", ar: "راب دجاج", price: 380 },
        { tr: "Izgara Tavuk", en: "Grilled Chicken", fr: "Poulet grillé", ar: "دجاج مشوي", price: 295 },
        { tr: "Izgara Köfte", en: "Grilled Meatballs", fr: "Boulettes de viande grillées", ar: "كفتة مشوية", price: 480 },
        { tr: "Quesadilla Tavuklu", en: "Chicken Quesadilla", fr: "Quesadilla au poulet", ar: "كيساديا بالدجاج", price: 470 }
      ]
    },
    {
      id: "burgerler", tr: "Burgerler", en: "Burgers", fr: "Burgers", ar: "البرغر", icon: "burger",
      items: [
        { tr: "Hamburger", en: "Hamburger", fr: "Hamburger", ar: "هامبرغر", price: 420 },
        { tr: "Crispy Chicken Burger", en: "Crispy Chicken Burger", fr: "Burger au poulet croustillant", ar: "برغر دجاج مقرمش", price: 370 },
        { tr: "Cheeseburger", en: "Cheeseburger", fr: "Cheeseburger", ar: "تشيز برغر", price: 450 },
        { tr: "Double Cheeseburger", en: "Double Cheeseburger", fr: "Double cheeseburger", ar: "دبل تشيز برغر", price: 490, img: "img/urunler/double-cheeseburger.jpg",
          desc: { tr: "140 gr dana burger köftesi, burger peyniri, kırmızı soğan, trüf mayonez sos, kornişon turşu, baharatlı patates tava", en: "140 g beef burger patty, burger cheese, red onion, truffle mayo, pickled gherkins, seasoned fries", fr: "Steak de bœuf de 140 g, fromage à burger, oignon rouge, mayonnaise à la truffe, cornichons, frites épicées", ar: "قرص برغر لحم بقري 140 غ، جبن برغر، بصل أحمر، مايونيز بالكمأة، مخلل خيار صغير، بطاطس مقلية متبّلة" } },
        { tr: "Trio Mini Burgers", en: "Trio Mini Burgers", fr: "Trio de mini-burgers", ar: "ثلاثة ميني برغر", price: 400, img: "img/urunler/trio-mini-burgers.jpg",
          desc: { tr: "3 adet 40 gr'lık dana burger köftesi, burger peyniri, karamelize soğan, kornişon turşu, Heinz Classic Burger sos, baharatlı patates tava", en: "Three 40 g beef burger patties, burger cheese, caramelised onion, pickled gherkins, Heinz Classic Burger sauce, seasoned fries", fr: "Trois steaks de bœuf de 40 g, fromage à burger, oignons caramélisés, cornichons, sauce Heinz Classic Burger, frites épicées", ar: "3 أقراص برغر لحم بقري 40 غ، جبن برغر، بصل مكرمل، مخلل خيار صغير، صلصة هاينز كلاسيك برغر، بطاطس مقلية متبّلة" } },
        { tr: "Lucky Burger", en: "Lucky Burger", fr: "Lucky Burger", ar: "لاكي برغر", price: 450 }
      ]
    },
    {
      id: "tostlar", tr: "Tostlar", en: "Toasts", fr: "Croques", ar: "التوست", icon: "toast",
      items: [
        { tr: "Karışık Tost", en: "Mixed Toast", fr: "Croque mixte", ar: "توست مشكّل", price: 285 },
        { tr: "Kaşarlı Tost", en: "Cheese Toast", fr: "Croque au fromage", ar: "توست بالجبن", price: 250 }
      ]
    },
    {
      id: "makarnalar", tr: "Makarnalar & Mantı", en: "Pasta & Mantı", fr: "Pâtes et mantı", ar: "المعكرونة والمانتي", icon: "pasta",
      items: [
        { tr: "Spaghetti Bolognese", en: "Spaghetti Bolognese", fr: "Spaghetti bolognaise", ar: "سباغيتي بولونيز", price: 380 },
        { tr: "Fettuccine Alfredo", en: "Fettuccine Alfredo", fr: "Fettuccine Alfredo", ar: "فيتوتشيني ألفريدو", price: 380 },
        { tr: "Penne Arrabbiata", en: "Penne Arrabbiata", fr: "Penne all'arrabbiata", ar: "بيني أرابياتا", price: 300 },
        { tr: "Mantı", en: "Mantı (Turkish dumplings)", fr: "Mantı (raviolis turcs)", ar: "مانتي (زلابية تركية)", price: 400 },
        { tr: "Kızarmış Mantı", en: "Fried Mantı", fr: "Mantı frits", ar: "مانتي مقلي", price: 400 }
      ]
    },
    {
      id: "pizzalar", tr: "Pizzalar", en: "Pizzas", fr: "Pizzas", ar: "البيتزا", icon: "pizza",
      items: [
        { tr: "Karışık Pizza", en: "Mixed Pizza", fr: "Pizza mixte", ar: "بيتزا مشكّلة", price: 390 },
        { tr: "3 Peynirli Pizza", en: "Three Cheese Pizza", fr: "Pizza trois fromages", ar: "بيتزا الأجبان الثلاثة", price: 390 },
        { tr: "Napoliten Pizza", en: "Neapolitan Pizza", fr: "Pizza napolitaine", ar: "بيتزا نابوليتانا", price: 390 }
      ]
    },
    {
      id: "nargile", tr: "Nargile", en: "Hookah", fr: "Chicha", ar: "الأرجيلة", icon: "smoke",
      items: [
        { tr: "Bahreyn Nargile", en: "Bahreyn Hookah", fr: "Chicha Bahreyn", ar: "أرجيلة بحرين", price: 490,
          note: { tr: "Türk yapımı klasik lezzet: çift elma, cappuccino ve nane", en: "A Turkish classic: double apple, cappuccino and mint", fr: "Un classique turc : double pomme, cappuccino et menthe", ar: "نكهة تركية كلاسيكية: تفاحتين، كابتشينو ونعناع" } },
        { tr: "Al Fakher Nargile", en: "Al Fakher Hookah", fr: "Chicha Al Fakher", ar: "أرجيلة الفاخر", price: 490,
          note: { tr: "Efsane çift elma, nane, üzüm-nane ve karpuz", en: "The legendary double apple, mint, grape mint and watermelon", fr: "La légendaire double pomme, menthe, raisin-menthe et pastèque", ar: "التفاحتين الشهيرة، نعناع، عنب بالنعناع وبطيخ" } },
        { tr: "Adalya Nargile", en: "Adalya Hookah", fr: "Chicha Adalya", ar: "أرجيلة أداليا", price: 490,
          note: { tr: "Meyveli karışımlar: Love 66 (karpuz, kavun, çarkıfelek, nane), Lady Killer (mango, kavun, çilek, nane)", en: "Fruity blends: Love 66 (watermelon, melon, passion fruit, mint), Lady Killer (mango, melon, strawberry, mint)", fr: "Mélanges fruités : Love 66 (pastèque, melon, fruit de la passion, menthe), Lady Killer (mangue, melon, fraise, menthe)", ar: "خلطات فواكه: لوف 66 (بطيخ، شمام، فاكهة العاطفة، نعناع)، ليدي كيلر (مانجو، شمام، فراولة، نعناع)" } }
      ]
    },
    {
      id: "muzik", tr: "Müzik", en: "Music", fr: "Musique", ar: "الموسيقى", icon: "music",
      items: [
        { tr: "Müzik Fix", en: "Music (fixed price)", fr: "Musique (prix fixe)", ar: "موسيقى (سعر ثابت)", price: 300, hidden: true }
      ]
    }
  ]
};
