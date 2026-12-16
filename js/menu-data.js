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
        { tr: "Serpme Kahvaltı", en: "Turkish Breakfast Spread", ar: "فطور تركي مشكّل", price: 700, desc: { tr: "Beyaz peynir, kaşar, zeytin, domates, salatalık, bal, kaymak, reçel, tereyağı, sigara böreği, patates kızartması, sahanda yumurta, sınırsız çay", en: "White cheese, kashar cheese, olives, tomato, cucumber, honey, clotted cream, jam, butter, cheese rolls, fries, fried eggs, unlimited tea", ar: "جبنة بيضاء، جبنة قشقوان، زيتون، طماطم، خيار، عسل، قشطة، مربى، زبدة، سيجارة بورك، بطاطا مقلية، بيض مقلي، شاي غير محدود" }, note: { tr: "2 kişilik", en: "for 2", ar: "لشخصين" } },
        { tr: "Sahanda Yumurta", en: "Fried Eggs", ar: "بيض مقلي", price: 100, desc: { tr: "Tereyağında pişmiş 2 yumurta, tuz, karabiber", en: "2 eggs cooked in butter, salt, black pepper", ar: "بيضتان مطهوتان بالزبدة، ملح، فلفل أسود" } },
        { tr: "Menemen", en: "Menemen (eggs, tomato & pepper)", ar: "منمن (بيض بالطماطم والفلفل)", price: 200, desc: { tr: "Yumurta, domates, yeşil biber, tereyağı, pul biber", en: "Eggs, tomato, green pepper, butter, chili flakes", ar: "بيض، طماطم، فلفل أخضر، زبدة، فلفل مجروش" } },
        { tr: "Kahvaltı Tabağı", en: "Breakfast Plate", ar: "طبق الفطور", price: 300, desc: { tr: "Beyaz peynir, kaşar, zeytin, domates, salatalık, bal, tereyağı, reçel, haşlanmış yumurta, ekmek", en: "White cheese, kashar cheese, olives, tomato, cucumber, honey, butter, jam, boiled egg, bread", ar: "جبنة بيضاء، قشقوان، زيتون، طماطم، خيار، عسل، زبدة، مربى، بيضة مسلوقة، خبز" } },
        { tr: "Peynirli Omlet", en: "Cheese Omelette", ar: "أومليت بالجبن", price: 180, desc: { tr: "Yumurta, kaşar peyniri, tereyağı, yanında domates ve salatalık", en: "Eggs, kashar cheese, butter, served with tomato and cucumber", ar: "بيض، جبنة قشقوان، زبدة، يقدم مع الطماطم والخيار" } },
        { tr: "Karışık Omlet", en: "Mixed Omelette", ar: "أومليت مشكّل", price: 200, desc: { tr: "Yumurta, kaşar, sucuk, mantar, biber, domates", en: "Eggs, kashar cheese, Turkish sausage, mushroom, pepper, tomato", ar: "بيض، قشقوان، سجق تركي، فطر، فلفل، طماطم" } }
      ]
    },
    {
      id: "salatalar", tr: "Salatalar & Başlangıçlar", en: "Salads & Starters", ar: "السلطات والمقبلات", icon: "leaf",
      items: [
        { tr: "Combo Mix", en: "Combo Mix", ar: "كومبو ميكس", price: 380, desc: { tr: "Çıtır tavuk, sigara böreği, soğan halkası, patates kızartması, sos eşliğinde", en: "Crispy chicken, cheese rolls, onion rings, fries, with dips", ar: "دجاج مقرمش، سيجارة بورك، حلقات بصل، بطاطا مقلية، مع الصلصات" } },
        { tr: "Tavuklu Sezar", en: "Chicken Caesar Salad", ar: "سلطة سيزر بالدجاج", price: 470, desc: { tr: "Izgara tavuk, göbek marul, kruton, parmesan, sezar sos", en: "Grilled chicken, romaine lettuce, croutons, parmesan, Caesar dressing", ar: "دجاج مشوي، خس روماني، خبز محمص، بارميزان، صلصة سيزر" } },
        { tr: "Cajun Chicken Salad", en: "Cajun Chicken Salad", ar: "سلطة دجاج كاجون", price: 470, desc: { tr: "Cajun baharatlı tavuk, yeşillik, mısır, domates, kırmızı soğan, ranch sos", en: "Cajun-spiced chicken, greens, sweetcorn, tomato, red onion, ranch dressing", ar: "دجاج بتوابل الكاجون، خضار ورقية، ذرة، طماطم، بصل أحمر، صلصة رانش" } }
      ]
    },
    {
      id: "ana-yemekler", tr: "Ana Yemekler & Tavuklar", en: "Main Dishes & Chicken", ar: "الأطباق الرئيسية والدجاج", icon: "plate",
      items: [
        { tr: "London Chicken", en: "London Chicken", ar: "دجاج لندن", price: 260, desc: { tr: "Kremalı mantar soslu tavuk, patates kızartması ve pilav eşliğinde", en: "Chicken in creamy mushroom sauce, served with fries and rice", ar: "دجاج بصلصة الفطر والكريمة، مع بطاطا مقلية وأرز" } },
        { tr: "Chicken Schnitzel", en: "Chicken Schnitzel", ar: "شنيتزل دجاج", price: 300, desc: { tr: "Galeta unuyla kaplanmış çıtır tavuk göğsü, patates kızartması, salata", en: "Breaded crispy chicken breast, fries, salad", ar: "صدر دجاج مقرمش مغطى بالبقسماط، بطاطا مقلية، سلطة" } },
        { tr: "Köri Soslu Tavuk", en: "Curry Chicken", ar: "دجاج بصلصة الكاري", price: 350, desc: { tr: "Kremalı köri soslu tavuk, pilav eşliğinde", en: "Chicken in creamy curry sauce, served with rice", ar: "دجاج بصلصة الكاري والكريمة، مع أرز" } },
        { tr: "Barbekü Soslu Tavuk", en: "Barbecue Chicken", ar: "دجاج بصلصة الباربكيو", price: 350, desc: { tr: "Barbekü soslu tavuk, biber, mantar, pilav ve patates eşliğinde", en: "Chicken in barbecue sauce, peppers, mushrooms, with rice and fries", ar: "دجاج بصلصة الباربكيو، فلفل، فطر، مع أرز وبطاطا" } },
        { tr: "Tavuk Pirzola", en: "Chicken Chops", ar: "ريش دجاج", price: 300, desc: { tr: "Marine edilmiş ızgara tavuk pirzola, pilav, patates, salata", en: "Marinated grilled chicken chops, rice, fries, salad", ar: "ريش دجاج متبلة ومشوية، أرز، بطاطا، سلطة" } },
        { tr: "Mushroom Chicken", en: "Mushroom Chicken", ar: "دجاج بالفطر", price: 350, desc: { tr: "Sotelenmiş mantarlı ve kremalı soslu tavuk, pilav eşliğinde", en: "Chicken with sautéed mushrooms in cream sauce, with rice", ar: "دجاج مع فطر سوتيه بصلصة الكريمة، مع أرز" } },
        { tr: "Acılı Hot Chicken", en: "Spicy Hot Chicken", ar: "دجاج حار", price: 350, desc: { tr: "Acı soslu çıtır tavuk, patates kızartması, salata", en: "Crispy chicken in hot sauce, fries, salad", ar: "دجاج مقرمش بصلصة حارة، بطاطا مقلية، سلطة" } },
        { tr: "Tavuk Dürüm (Wrap)", en: "Chicken Wrap", ar: "راب دجاج", price: 350, desc: { tr: "Lavaşta tavuk, marul, domates, turşu, patates, sos", en: "Chicken in lavash with lettuce, tomato, pickles, fries, sauce", ar: "دجاج في خبز لافاش مع خس، طماطم، مخلل، بطاطا، صلصة" } },
        { tr: "Izgara Tavuk", en: "Grilled Chicken", ar: "دجاج مشوي", price: 280, desc: { tr: "Izgara tavuk göğsü, pilav, közlenmiş biber, salata", en: "Grilled chicken breast, rice, roasted pepper, salad", ar: "صدر دجاج مشوي، أرز، فلفل مشوي، سلطة" } },
        { tr: "Izgara Köfte", en: "Grilled Meatballs", ar: "كفتة مشوية", price: 450, desc: { tr: "Dana kıymadan ızgara köfte, pilav, patates, közlenmiş biber ve domates", en: "Grilled beef meatballs, rice, fries, roasted pepper and tomato", ar: "كفتة لحم بقري مشوية، أرز، بطاطا، فلفل وطماطم مشوية" } },
        { tr: "Quesadilla Tavuklu", en: "Chicken Quesadilla", ar: "كيساديا بالدجاج", price: 450, desc: { tr: "Tortilla, tavuk, kaşar, cheddar, biber, mısır, yanında salsa", en: "Tortilla, chicken, kashar and cheddar cheese, peppers, sweetcorn, salsa", ar: "تورتيلا، دجاج، جبنة قشقوان وشيدر، فلفل، ذرة، صلصة سالسا" } }
      ]
    },
    {
      id: "burgerler", tr: "Burgerler", en: "Burgers", ar: "البرغر", icon: "burger",
      items: [
        { tr: "Hamburger", en: "Hamburger", ar: "هامبرغر", price: 400, desc: { tr: "Dana burger köftesi, marul, domates, turşu, soğan, burger sos, patates kızartması", en: "Beef patty, lettuce, tomato, pickles, onion, burger sauce, fries", ar: "قطعة لحم بقري، خس، طماطم، مخلل، بصل، صلصة برغر، بطاطا مقلية" } },
        { tr: "Crispy Chicken Burger", en: "Crispy Chicken Burger", ar: "برغر دجاج مقرمش", price: 350, desc: { tr: "Çıtır tavuk göğsü, marul, turşu, mayonez, patates kızartması", en: "Crispy chicken breast, lettuce, pickles, mayo, fries", ar: "صدر دجاج مقرمش، خس، مخلل، مايونيز، بطاطا مقلية" } },
        { tr: "Cheeseburger", en: "Cheeseburger", ar: "تشيز برغر", price: 450, desc: { tr: "Dana burger köftesi, cheddar, marul, domates, turşu, burger sos, patates kızartması", en: "Beef patty, cheddar, lettuce, tomato, pickles, burger sauce, fries", ar: "قطعة لحم بقري، جبنة شيدر، خس، طماطم، مخلل، صلصة برغر، بطاطا مقلية" } },
        { tr: "Lucky Burger", en: "Lucky Burger", ar: "لاكي برغر", price: 450, desc: { tr: "Dana burger köftesi, cheddar, karamelize soğan, mantar, marul, domates, özel sos, patates kızartması", en: "Beef patty, cheddar, caramelised onion, mushroom, lettuce, tomato, special sauce, fries", ar: "قطعة لحم بقري، شيدر، بصل مكرمل، فطر، خس، طماطم، صلصة خاصة، بطاطا مقلية" } }
      ]
    },
    {
      id: "tostlar", tr: "Tostlar", en: "Toasts", ar: "التوست", icon: "toast",
      items: [
        { tr: "Karışık Tost", en: "Mixed Toast", ar: "توست مشكّل", price: 250, desc: { tr: "Kaşar peyniri ve sucuk, yanında domates ve salatalık", en: "Kashar cheese and Turkish sausage, with tomato and cucumber", ar: "جبنة قشقوان وسجق تركي، مع طماطم وخيار" } },
        { tr: "Kaşarlı Tost", en: "Cheese Toast", ar: "توست بالجبن", price: 200, desc: { tr: "Bol kaşar peyniri, yanında domates ve salatalık", en: "Plenty of kashar cheese, with tomato and cucumber", ar: "جبنة قشقوان وفيرة، مع طماطم وخيار" } }
      ]
    },
    {
      id: "makarnalar", tr: "Makarnalar & Mantı", en: "Pasta & Mantı", ar: "المعكرونة والمانتي", icon: "pasta",
      items: [
        { tr: "Spaghetti Bolognese", en: "Spaghetti Bolognese", ar: "سباغيتي بولونيز", price: 300, desc: { tr: "Spagetti, dana kıymalı domates sos, parmesan", en: "Spaghetti, beef mince tomato sauce, parmesan", ar: "سباغيتي، صلصة طماطم باللحم المفروم، بارميزان" } },
        { tr: "Fettuccine Alfredo", en: "Fettuccine Alfredo", ar: "فيتوتشيني ألفريدو", price: 330, desc: { tr: "Fettuccine, tavuk, mantar, krema, parmesan", en: "Fettuccine, chicken, mushroom, cream, parmesan", ar: "فيتوتشيني، دجاج، فطر، كريمة، بارميزان" } },
        { tr: "Penne Arrabbiata", en: "Penne Arrabbiata", ar: "بيني أرابياتا", price: 250, desc: { tr: "Penne, acılı domates sos, sarımsak, fesleğen", en: "Penne, spicy tomato sauce, garlic, basil", ar: "بيني، صلصة طماطم حارة، ثوم، ريحان" } },
        { tr: "Mantı", en: "Mantı (Turkish dumplings)", ar: "مانتي (زلابية تركية)", price: 400, desc: { tr: "Kıymalı mantı, sarımsaklı yoğurt, tereyağlı pul biber sos", en: "Beef dumplings, garlic yoghurt, butter and chili sauce", ar: "زلابية باللحم المفروم، لبن بالثوم، صلصة الزبدة والفلفل" } },
        { tr: "Kızarmış Mantı", en: "Fried Mantı", ar: "مانتي مقلي", price: 400, desc: { tr: "Çıtır kızarmış mantı, sarımsaklı yoğurt, tereyağlı pul biber sos", en: "Crispy fried dumplings, garlic yoghurt, butter and chili sauce", ar: "زلابية مقلية مقرمشة، لبن بالثوم، صلصة الزبدة والفلفل" } }
      ]
    },
    {
      id: "pizzalar", tr: "Pizzalar", en: "Pizzas", ar: "البيتزا", icon: "pizza",
      items: [
        { tr: "Karışık Pizza", en: "Mixed Pizza", ar: "بيتزا مشكّلة", price: 380, desc: { tr: "Domates sos, mozzarella, sucuk, salam, mantar, biber, mısır, zeytin", en: "Tomato sauce, mozzarella, Turkish sausage, salami, mushroom, pepper, sweetcorn, olives", ar: "صلصة طماطم، موزاريلا، سجق تركي، سلامي، فطر، فلفل، ذرة، زيتون" } },
        { tr: "3 Peynirli Pizza", en: "Three Cheese Pizza", ar: "بيتزا الأجبان الثلاثة", price: 380, desc: { tr: "Domates sos, mozzarella, kaşar, cheddar", en: "Tomato sauce, mozzarella, kashar, cheddar", ar: "صلصة طماطم، موزاريلا، قشقوان، شيدر" } },
        { tr: "Napoliten Pizza", en: "Neapolitan Pizza", ar: "بيتزا نابوليتانا", price: 380, desc: { tr: "Domates sos, mozzarella, domates, fesleğen, zeytinyağı", en: "Tomato sauce, mozzarella, tomato, basil, olive oil", ar: "صلصة طماطم، موزاريلا، طماطم، ريحان، زيت زيتون" } }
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
