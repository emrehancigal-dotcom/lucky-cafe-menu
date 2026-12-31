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
  - "al": ürünün içerdiği alerjenler. Kullanılan ekmek, sos ve hazır ürünlerin paketine de bakın.
      al: ["gluten", "sut"]                içerdiği alerjenler
      al: ["gluten", "sut"], alSor: true   sos, ekmek gibi hazır ürünlerin paketi henüz kontrol edilmedi;
                                           menüde ayrıca "diğerleri için personelimize sorun" yazar
      al: []                               hiçbirini içermiyor (menüde "bulunmuyor" yazar)
      al yazılmazsa                        menüde "personelimize sorun" yazar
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
        { tr: "Bitki Çayı", en: "Herbal Tea", fr: "Tisane", ar: "شاي أعشاب", price: 160 },
        { tr: "Oralet", en: "Oralet (hot fruit drink)", fr: "Oralet (boisson chaude aux fruits)", ar: "أوراليت (مشروب فواكه ساخن)", price: 50 },
        { tr: "Salep", en: "Salep", fr: "Salep", ar: "سحلب", price: 170, al: ["sut"], alSor: true },
        { tr: "Sıcak Çikolata", en: "Hot Chocolate", fr: "Chocolat chaud", ar: "شوكولاتة ساخنة", price: 170, al: ["sut"], alSor: true },
        { tr: "Cafe Panna Cotta", en: "Cafe Panna Cotta", fr: "Cafe Panna Cotta", ar: "كافيه بانا كوتا", price: 275, al: ["sut"], alSor: true },
        { tr: "Cafe Mocha", en: "Cafe Mocha", fr: "Café moka", ar: "كافيه موكا", price: 275, al: ["sut"], alSor: true }
      ]
    },
    {
      id: "soguk-icecekler", tr: "Soğuk İçecekler", en: "Cold Drinks", fr: "Boissons froides", ar: "المشروبات الباردة", icon: "glass",
      items: [
        { tr: "Iced Latte", en: "Iced Latte", fr: "Latte glacé", ar: "لاتيه مثلج", price: 200, al: ["sut"] },
        { tr: "Iced Americano", en: "Iced Americano", fr: "Americano glacé", ar: "أمريكانو مثلج", price: 180, al: [] },
        { tr: "Lucky Cafe Coffee", en: "Lucky Cafe Coffee", fr: "Lucky Cafe Coffee", ar: "قهوة لاكي كافيه", price: 275 },
        { tr: "Milkshake", en: "Milkshake", fr: "Milkshake", ar: "ميلك شيك", price: 220, al: ["sut"], alSor: true },
        { tr: "Smoothie", en: "Smoothie", fr: "Smoothie", ar: "سموذي", price: 240 },
        { tr: "Affogato", en: "Affogato", fr: "Affogato", ar: "أفوغاتو", price: 230, al: ["sut"], alSor: true },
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
        { tr: "Serpme Kahvaltı", en: "Turkish Breakfast Spread", fr: "Petit-déjeuner turc à partager", ar: "فطور تركي مشكّل", price: 750, al: ["gluten", "sut", "yumurta", "kuruyemis"], alSor: true, note: { tr: "2 kişilik", en: "for 2", fr: "pour 2 personnes", ar: "لشخصين" },
          desc: { tr: "Yumurta, beyaz peynir, taze kaşar peyniri, eski kaşar peyniri, dil peyniri, lor peyniri, siyah zeytin, yeşil zeytin, domates, salatalık, sivri biber, roka, maydanoz, sosis, tereyağı, kaymak, süzme bal, vişne reçeli, çikolata kreması, ayçiçek yağı, kızartma yağı", en: "Egg, white cheese, fresh kashar cheese, aged kashar cheese, string cheese, curd cheese, black olives, green olives, tomato, cucumber, green pepper, rocket, parsley, sausage, butter, clotted cream, honey, sour cherry jam, chocolate spread, sunflower oil, frying oil", fr: "Œuf, fromage blanc turc, fromage kashar frais, fromage kashar affiné, fromage dil (à effilocher), fromage lor (caillé), olives noires, olives vertes, tomate, concombre, piment vert doux, roquette, persil, saucisse, beurre, crème kaymak, miel, confiture de griottes, pâte à tartiner au chocolat, huile de tournesol, huile de friture", ar: "بيض، جبن أبيض، جبن قشقوان طازج، جبن قشقوان معتّق، جبن خيوط، جبن قريش، زيتون أسود، زيتون أخضر، طماطم، خيار، فلفل أخضر، جرجير، بقدونس، نقانق، زبدة، قشطة، عسل، مربى الكرز الحامض، كريمة الشوكولاتة، زيت دوار الشمس، زيت قلي" } },
        { tr: "Sahanda Yumurta", en: "Fried Eggs", fr: "Œufs au plat", ar: "بيض مقلي", price: 150, al: ["yumurta"],
          desc: { tr: "Yumurta, ayçiçek yağı, tuz", en: "Egg, sunflower oil, salt", fr: "Œuf, huile de tournesol, sel", ar: "بيض، زيت دوار الشمس، ملح" } },
        { tr: "Menemen", en: "Menemen (eggs, tomato & pepper)", fr: "Menemen (œufs, tomate et poivron)", ar: "منمن (بيض بالطماطم والفلفل)", price: 250, al: ["yumurta"],
          desc: { tr: "Yumurta, domates, dolmalık biber, ayçiçek yağı, tuz", en: "Egg, tomato, bell pepper, sunflower oil, salt", fr: "Œuf, tomate, poivron, huile de tournesol, sel", ar: "بيض، طماطم، فلفل حلو، زيت دوار الشمس، ملح" } },
        { tr: "Kahvaltı Tabağı", en: "Breakfast Plate", fr: "Assiette petit-déjeuner", ar: "طبق الفطور", price: 350 },
        { tr: "Peynirli Omlet", en: "Cheese Omelette", fr: "Omelette au fromage", ar: "أومليت بالجبن", price: 230, al: ["sut", "yumurta"],
          desc: { tr: "Yumurta, taze kaşar peyniri, domates, roka, kıvırcık, ayçiçek yağı, tuz", en: "Egg, fresh kashar cheese, tomato, rocket, curly lettuce, sunflower oil, salt", fr: "Œuf, fromage kashar frais, tomate, roquette, laitue frisée, huile de tournesol, sel", ar: "بيض، جبن قشقوان طازج، طماطم، جرجير، خس مجعّد، زيت دوار الشمس، ملح" } },
        { tr: "Karışık Omlet", en: "Mixed Omelette", fr: "Omelette mixte", ar: "أومليت مشكّل", price: 250, al: ["sut", "yumurta"], alSor: true,
          desc: { tr: "Yumurta, taze kaşar peyniri, sosis, dana jambon, mantar, domates, roka, kıvırcık, ayçiçek yağı", en: "Egg, fresh kashar cheese, sausage, beef ham, mushrooms, tomato, rocket, curly lettuce, sunflower oil", fr: "Œuf, fromage kashar frais, saucisse, jambon de bœuf, champignons, tomate, roquette, laitue frisée, huile de tournesol", ar: "بيض، جبن قشقوان طازج، نقانق، جامبون بقري، فطر، طماطم، جرجير، خس مجعّد، زيت دوار الشمس" } }
      ]
    },
    {
      id: "salatalar", tr: "Salatalar & Başlangıçlar", en: "Salads & Starters", fr: "Salades et entrées", ar: "السلطات والمقبلات", icon: "leaf",
      items: [
        { tr: "Combo Mix", en: "Combo Mix", fr: "Combo Mix", ar: "كومبو ميكس", price: 395, al: ["gluten", "sut", "hardal"], alSor: true,
          desc: { tr: "Mozzarella stick, soğan halkası, hot shot, sosis, patates kızartması, ballı hardal sos", en: "Mozzarella sticks, onion rings, hot shots, sausage, French fries, honey mustard sauce", fr: "Bâtonnets de mozzarella, rondelles d'oignon, hot shots, saucisse, frites, sauce miel-moutarde", ar: "أصابع موزاريلا، حلقات بصل، هوت شوت، نقانق، بطاطس مقلية، صلصة الخردل بالعسل" } },
        { tr: "Tavuklu Sezar", en: "Chicken Caesar Salad", fr: "Salade César au poulet", ar: "سلطة سيزر بالدجاج", price: 470, al: ["gluten", "sut", "yumurta", "balik", "hardal"], alSor: true,
          desc: { tr: "Tavuk bonfile (200 gr), marul, parmesan peyniri, kruton, tortilla, Sezar sos, marinasyon sosu", en: "Chicken breast fillet (200 g), lettuce, parmesan, croutons, tortilla, Caesar dressing, marinade", fr: "Filet de poulet (200 g), laitue, parmesan, croûtons, tortilla, sauce César, marinade", ar: "فيليه دجاج (200 غ)، خس، جبن بارميزان، خبز محمص، تورتيلا، صلصة سيزر، تتبيلة" } },
        { tr: "Cajun Chicken Salad", en: "Cajun Chicken Salad", fr: "Salade de poulet cajun", ar: "سلطة دجاج كاجون", price: 470, al: ["gluten", "sut", "yumurta", "hardal"], alSor: true,
          desc: { tr: "Tavuk bonfile (170 gr), karışık yeşillik, domates, çeri domates, salatalık, mısır, kapya biber, dolmalık biber, taze kaşar peyniri, London pane sosu, ballı hardal sos, kızartma yağı", en: "Chicken breast fillet (170 g), mixed greens, tomato, cherry tomatoes, cucumber, sweetcorn, red pepper, bell pepper, fresh kashar cheese, London breading sauce, honey mustard sauce, frying oil", fr: "Filet de poulet (170 g), salade mélangée, tomate, tomates cerises, concombre, maïs, poivron rouge, poivron, fromage kashar frais, sauce de panure London, sauce miel-moutarde, huile de friture", ar: "فيليه دجاج (170 غ)، خضار ورقية مشكّلة، طماطم، طماطم كرزية، خيار، ذرة، فلفل أحمر، فلفل حلو، جبن قشقوان طازج، صلصة لندن للتغليف، صلصة الخردل بالعسل، زيت قلي" } },
        { tr: "Patates Tabağı", en: "French Fries Plate", fr: "Assiette de frites", ar: "طبق بطاطس مقلية", price: 250 },
        { tr: "Sigara Böreği", en: "Sigara Böreği (crispy cheese rolls)", fr: "Sigara böreği (rouleaux croustillants au fromage)", ar: "سيجارة بوريك (لفائف الجبن المقرمشة)", price: 250, al: ["gluten", "sut"], alSor: true },
        { tr: "Soğuk Sandwich", en: "Cold Sandwich", fr: "Sandwich froid", ar: "ساندويتش بارد", price: 300 },
        { tr: "Çerez", en: "Mixed Nuts", fr: "Assortiment de fruits secs", ar: "مكسرات مشكّلة", price: 150, al: ["kuruyemis", "yerfistigi"], alSor: true }
      ]
    },
    {
      id: "ana-yemekler", tr: "Ana Yemekler & Tavuklar", en: "Main Dishes & Chicken", fr: "Plats principaux et poulet", ar: "الأطباق الرئيسية والدجاج", icon: "plate",
      items: [
        { tr: "London Chicken", en: "London Chicken", fr: "London Chicken", ar: "دجاج لندن", price: 290, al: ["gluten"], alSor: true,
          desc: { tr: "Tavuk bonfile (170 gr), patates kızartması, London pane sosu, pane unu, kızartma yağı", en: "Chicken breast fillet (170 g), French fries, London breading sauce, breading flour, frying oil", fr: "Filet de poulet (170 g), frites, sauce de panure London, farine à paner, huile de friture", ar: "فيليه دجاج (170 غ)، بطاطس مقلية، صلصة لندن للتغليف، دقيق التغليف، زيت قلي" } },
        { tr: "Chicken Schnitzel", en: "Chicken Schnitzel", fr: "Escalope de poulet panée", ar: "شنيتزل دجاج", price: 340, al: ["gluten"], alSor: true,
          desc: { tr: "Tavuk bonfile (200 gr), panko ekmek kırıntısı, sos, limon, patates kızartması, kızartma yağı", en: "Chicken breast fillet (200 g), panko breadcrumbs, sauce, lemon, French fries, frying oil", fr: "Filet de poulet (200 g), chapelure panko, sauce, citron, frites, huile de friture", ar: "فيليه دجاج (200 غ)، فتات خبز بانكو، صلصة، ليمون، بطاطس مقلية، زيت قلي" } },
        { tr: "Köri Soslu Tavuk", en: "Curry Chicken", fr: "Poulet au curry", ar: "دجاج بصلصة الكاري", price: 390, al: ["sut"], alSor: true,
          desc: { tr: "Tavuk bonfile (200 gr), krema, köri, patates kızartması, patates baharatı, ayçiçek yağı, kızartma yağı", en: "Chicken breast fillet (200 g), cream, curry, French fries, fries seasoning, sunflower oil, frying oil", fr: "Filet de poulet (200 g), crème, curry, frites, épices pour frites, huile de tournesol, huile de friture", ar: "فيليه دجاج (200 غ)، كريمة، كاري، بطاطس مقلية، بهارات البطاطس، زيت دوار الشمس، زيت قلي" } },
        { tr: "Barbekü Soslu Tavuk", en: "Barbecue Chicken", fr: "Poulet sauce barbecue", ar: "دجاج بصلصة الباربكيو", price: 390,
          desc: { tr: "Tavuk bonfile (200 gr), barbekü sos, cajun baharatı, patates kızartması, patates baharatı", en: "Chicken breast fillet (200 g), barbecue sauce, Cajun spice, French fries, fries seasoning", fr: "Filet de poulet (200 g), sauce barbecue, épices cajun, frites, épices pour frites", ar: "فيليه دجاج (200 غ)، صلصة باربكيو، بهارات كاجون، بطاطس مقلية، بهارات البطاطس" } },
        { tr: "Tavuk Pirzola", en: "Chicken Chops", fr: "Côtelettes de poulet", ar: "ريش دجاج", price: 330,
          desc: { tr: "Tavuk pirzola (200 gr), marinasyon sosu, domates, biber, patates kızartması, kızartma yağı", en: "Chicken chops (200 g), marinade, tomato, pepper, French fries, frying oil", fr: "Côtelettes de poulet (200 g), marinade, tomate, poivron, frites, huile de friture", ar: "ريش دجاج (200 غ)، تتبيلة، طماطم، فلفل، بطاطس مقلية، زيت قلي" } },
        { tr: "Mushroom Chicken", en: "Mushroom Chicken", fr: "Poulet aux champignons", ar: "دجاج بالفطر", price: 380, al: ["sut"], alSor: true,
          desc: { tr: "Tavuk bonfile (200 gr), mantar, taze kaşar peyniri, marinasyon sosu, domates, biber, patates kızartması, kızartma yağı", en: "Chicken breast fillet (200 g), mushrooms, fresh kashar cheese, marinade, tomato, pepper, French fries, frying oil", fr: "Filet de poulet (200 g), champignons, fromage kashar frais, marinade, tomate, poivron, frites, huile de friture", ar: "فيليه دجاج (200 غ)، فطر، جبن قشقوان طازج، تتبيلة، طماطم، فلفل، بطاطس مقلية، زيت قلي" } },
        { tr: "Acılı Hot Chicken", en: "Spicy Hot Chicken", fr: "Poulet épicé", ar: "دجاج حار", price: 380,
          desc: { tr: "Tavuk but (200 gr), tatlı acı sos, biber, domates, marinasyon sosu, patates kızartması, patates baharatı, kızartma yağı", en: "Chicken thigh (200 g), sweet chilli sauce, pepper, tomato, marinade, French fries, fries seasoning, frying oil", fr: "Cuisse de poulet (200 g), sauce chili douce, poivron, tomate, marinade, frites, épices pour frites, huile de friture", ar: "فخذ دجاج (200 غ)، صلصة تشيلي حلوة، فلفل، طماطم، تتبيلة، بطاطس مقلية، بهارات البطاطس، زيت قلي" } },
        { tr: "Tavuk Dürüm (Wrap)", en: "Chicken Wrap", fr: "Wrap au poulet", ar: "راب دجاج", price: 380, al: ["gluten", "soya"], alSor: true,
          desc: { tr: "Tavuk bonfile (100 gr), tortilla, mantar, kapya biber, dolmalık biber, kuru soğan, domates, salatalık, garnitür yeşillik, patates kızartması, soya sosu, cajun baharatı, ayçiçek yağı, kızartma yağı", en: "Chicken breast fillet (100 g), tortilla, mushrooms, red pepper, bell pepper, onion, tomato, cucumber, garnish greens, French fries, soy sauce, Cajun spice, sunflower oil, frying oil", fr: "Filet de poulet (100 g), tortilla, champignons, poivron rouge, poivron, oignon, tomate, concombre, verdure de garniture, frites, sauce soja, épices cajun, huile de tournesol, huile de friture", ar: "فيليه دجاج (100 غ)، تورتيلا، فطر، فلفل أحمر، فلفل حلو، بصل، طماطم، خيار، خضار للتزيين، بطاطس مقلية، صلصة الصويا، بهارات كاجون، زيت دوار الشمس، زيت قلي" } },
        { tr: "Izgara Tavuk", en: "Grilled Chicken", fr: "Poulet grillé", ar: "دجاج مشوي", price: 295 },
        { tr: "Izgara Köfte", en: "Grilled Meatballs", fr: "Boulettes de viande grillées", ar: "كفتة مشوية", price: 480, al: ["gluten"], alSor: true,
          desc: { tr: "Izgara köfte (180 gr), napoliten sos, domates, sivri biber, patates kızartması, patates baharatı, kızartma yağı", en: "Grilled meatballs (180 g), Napoli sauce, tomato, green pepper, French fries, fries seasoning, frying oil", fr: "Boulettes de viande grillées (180 g), sauce napolitaine, tomate, piment vert doux, frites, épices pour frites, huile de friture", ar: "كفتة مشوية (180 غ)، صلصة نابوليتانا، طماطم، فلفل أخضر، بطاطس مقلية، بهارات البطاطس، زيت قلي" } },
        { tr: "Quesadilla Tavuklu", en: "Chicken Quesadilla", fr: "Quesadilla au poulet", ar: "كيساديا بالدجاج", price: 470, al: ["gluten", "sut"], alSor: true,
          desc: { tr: "Tavuk bonfile (100 gr), tortilla, taze kaşar peyniri, cheddar peyniri, küp biber, karamelize soğan, barbekü sos, marinasyon sosu, cajun baharatı", en: "Chicken breast fillet (100 g), tortilla, fresh kashar cheese, cheddar, diced peppers, caramelised onion, barbecue sauce, marinade, Cajun spice", fr: "Filet de poulet (100 g), tortilla, fromage kashar frais, cheddar, dés de poivrons, oignons caramélisés, sauce barbecue, marinade, épices cajun", ar: "فيليه دجاج (100 غ)، تورتيلا، جبن قشقوان طازج، جبن شيدر، مكعبات فلفل، بصل مكرمل، صلصة باربكيو، تتبيلة، بهارات كاجون" } }
      ]
    },
    {
      id: "burgerler", tr: "Burgerler", en: "Burgers", fr: "Burgers", ar: "البرغر", icon: "burger",
      items: [
        { tr: "Hamburger", en: "Hamburger", fr: "Hamburger", ar: "هامبرغر", price: 420, al: ["gluten", "yumurta", "hardal"], alSor: true,
          desc: { tr: "Burger köftesi (140 gr), hamburger ekmeği, karamelize soğan, burger sos, cajun baharatı, patates kızartması, kızartma yağı", en: "Burger patty (140 g), burger bun, caramelised onion, burger sauce, Cajun spice, French fries, frying oil", fr: "Steak à burger (140 g), pain à burger, oignons caramélisés, sauce burger, épices cajun, frites, huile de friture", ar: "قرص برغر (140 غ)، خبز برغر، بصل مكرمل، صلصة برغر، بهارات كاجون، بطاطس مقلية، زيت قلي" } },
        { tr: "Crispy Chicken Burger", en: "Crispy Chicken Burger", fr: "Burger au poulet croustillant", ar: "برغر دجاج مقرمش", price: 370, al: ["gluten", "sut"], alSor: true,
          desc: { tr: "Tavuk bonfile (200 gr), hamburger ekmeği, cheddar peyniri, karamelize soğan, pane sosu, pane unu, cajun baharatı, patates kızartması, kızartma yağı", en: "Chicken breast fillet (200 g), burger bun, cheddar, caramelised onion, breading sauce, breading flour, Cajun spice, French fries, frying oil", fr: "Filet de poulet (200 g), pain à burger, cheddar, oignons caramélisés, sauce de panure, farine à paner, épices cajun, frites, huile de friture", ar: "فيليه دجاج (200 غ)، خبز برغر، جبن شيدر، بصل مكرمل، صلصة التغليف، دقيق التغليف، بهارات كاجون، بطاطس مقلية، زيت قلي" } },
        { tr: "Cheeseburger", en: "Cheeseburger", fr: "Cheeseburger", ar: "تشيز برغر", price: 450, al: ["gluten", "sut"], alSor: true },
        { tr: "Double Cheeseburger", en: "Double Cheeseburger", fr: "Double cheeseburger", ar: "دبل تشيز برغر", price: 490, al: ["gluten", "sut", "yumurta"], alSor: true, img: "img/urunler/double-cheeseburger.jpg",
          desc: { tr: "140 gr dana burger köftesi, burger peyniri, kırmızı soğan, trüf mayonez sos, kornişon turşu, baharatlı patates tava", en: "140 g beef burger patty, burger cheese, red onion, truffle mayo, pickled gherkins, seasoned fries", fr: "Steak de bœuf de 140 g, fromage à burger, oignon rouge, mayonnaise à la truffe, cornichons, frites épicées", ar: "قرص برغر لحم بقري 140 غ، جبن برغر، بصل أحمر، مايونيز بالكمأة، مخلل خيار صغير، بطاطس مقلية متبّلة" } },
        { tr: "Trio Mini Burgers", en: "Trio Mini Burgers", fr: "Trio de mini-burgers", ar: "ثلاثة ميني برغر", price: 400, al: ["gluten", "sut", "yumurta", "hardal", "susam"], alSor: true, img: "img/urunler/trio-mini-burgers.jpg",
          desc: { tr: "3 adet 40 gr'lık dana burger köftesi, burger peyniri, karamelize soğan, kornişon turşu, Heinz Classic Burger sos, baharatlı patates tava", en: "Three 40 g beef burger patties, burger cheese, caramelised onion, pickled gherkins, Heinz Classic Burger sauce, seasoned fries", fr: "Trois steaks de bœuf de 40 g, fromage à burger, oignons caramélisés, cornichons, sauce Heinz Classic Burger, frites épicées", ar: "3 أقراص برغر لحم بقري 40 غ، جبن برغر، بصل مكرمل، مخلل خيار صغير، صلصة هاينز كلاسيك برغر، بطاطس مقلية متبّلة" } },
        { tr: "Lucky Burger", en: "Lucky Burger", fr: "Lucky Burger", ar: "لاكي برغر", price: 450, al: ["gluten", "sut", "yumurta", "hardal"], alSor: true,
          desc: { tr: "Burger köftesi (140 gr), hamburger ekmeği, cheddar peyniri, mantar sos, karamelize soğan, Akdeniz yeşilliği, ballı hardal sos, cajun baharatı, patates kızartması, kızartma yağı", en: "Burger patty (140 g), burger bun, cheddar, mushroom sauce, caramelised onion, Mediterranean greens, honey mustard sauce, Cajun spice, French fries, frying oil", fr: "Steak à burger (140 g), pain à burger, cheddar, sauce aux champignons, oignons caramélisés, salade méditerranéenne, sauce miel-moutarde, épices cajun, frites, huile de friture", ar: "قرص برغر (140 غ)، خبز برغر، جبن شيدر، صلصة الفطر، بصل مكرمل، خضار متوسطية، صلصة الخردل بالعسل، بهارات كاجون، بطاطس مقلية، زيت قلي" } }
      ]
    },
    {
      id: "tostlar", tr: "Tostlar", en: "Toasts", fr: "Croques", ar: "التوست", icon: "toast",
      items: [
        { tr: "Karışık Tost", en: "Mixed Toast", fr: "Croque mixte", ar: "توست مشكّل", price: 285, al: ["gluten", "sut"], alSor: true },
        { tr: "Kaşarlı Tost", en: "Cheese Toast", fr: "Croque au fromage", ar: "توست بالجبن", price: 250, al: ["gluten", "sut"], alSor: true }
      ]
    },
    {
      id: "makarnalar", tr: "Makarnalar & Mantı", en: "Pasta & Mantı", fr: "Pâtes et mantı", ar: "المعكرونة والمانتي", icon: "pasta",
      items: [
        { tr: "Spaghetti Bolognese", en: "Spaghetti Bolognese", fr: "Spaghetti bolognaise", ar: "سباغيتي بولونيز", price: 380, al: ["gluten", "sut", "kuruyemis"], alSor: true,
          desc: { tr: "Spagetti makarna, bolonez sos, parmesan peyniri, domates, pesto sos, taze fesleğen, sarımsaklı yağ, sebzeli çeşni, ayçiçek yağı, tuz", en: "Spaghetti, Bolognese sauce, parmesan, tomato, pesto sauce, fresh basil, garlic oil, vegetable seasoning, sunflower oil, salt", fr: "Spaghetti, sauce bolognaise, parmesan, tomate, sauce pesto, basilic frais, huile à l'ail, assaisonnement aux légumes, huile de tournesol, sel", ar: "سباغيتي، صلصة بولونيز، جبن بارميزان، طماطم، صلصة بيستو، ريحان طازج، زيت بالثوم، توابل بالخضار، زيت دوار الشمس، ملح" } },
        { tr: "Fettuccine Alfredo", en: "Fettuccine Alfredo", fr: "Fettuccine Alfredo", ar: "فيتوتشيني ألفريدو", price: 380, al: ["gluten", "sut", "yumurta", "kuruyemis"], alSor: true,
          desc: { tr: "Tavuk bonfile (100 gr), tagliatelle makarna, krema, mantar, parmesan peyniri, pesto sos, sarımsaklı yağ, sebzeli çeşni, ayçiçek yağı, tuz", en: "Chicken breast fillet (100 g), tagliatelle, cream, mushrooms, parmesan, pesto sauce, garlic oil, vegetable seasoning, sunflower oil, salt", fr: "Filet de poulet (100 g), tagliatelles, crème, champignons, parmesan, sauce pesto, huile à l'ail, assaisonnement aux légumes, huile de tournesol, sel", ar: "فيليه دجاج (100 غ)، تالياتيلي، كريمة، فطر، جبن بارميزان، صلصة بيستو، زيت بالثوم، توابل بالخضار، زيت دوار الشمس، ملح" } },
        { tr: "Penne Arrabbiata", en: "Penne Arrabbiata", fr: "Penne all'arrabbiata", ar: "بيني أرابياتا", price: 300, al: ["gluten", "sut", "kuruyemis"], alSor: true,
          desc: { tr: "Penne makarna, napoliten sos, siyah zeytin, domates, parmesan peyniri, sriracha sos, pesto sos, sarımsaklı yağ, sebzeli çeşni, ayçiçek yağı, tuz", en: "Penne, Napoli sauce, black olives, tomato, parmesan, sriracha sauce, pesto sauce, garlic oil, vegetable seasoning, sunflower oil, salt", fr: "Penne, sauce napolitaine, olives noires, tomate, parmesan, sauce sriracha, sauce pesto, huile à l'ail, assaisonnement aux légumes, huile de tournesol, sel", ar: "بيني، صلصة نابوليتانا، زيتون أسود، طماطم، جبن بارميزان، صلصة سريراتشا، صلصة بيستو، زيت بالثوم، توابل بالخضار، زيت دوار الشمس، ملح" } },
        { tr: "Mantı", en: "Mantı (Turkish dumplings)", fr: "Mantı (raviolis turcs)", ar: "مانتي (زلابية تركية)", price: 400, al: ["gluten", "sut", "yumurta"], alSor: true,
          desc: { tr: "Mantı, yoğurt, napoliten sos, tereyağı, taze nane, kuru nane, tatlı kırmızı toz biber, ayçiçek yağı, tuz", en: "Mantı dumplings, yogurt, Napoli sauce, butter, fresh mint, dried mint, sweet paprika, sunflower oil, salt", fr: "Raviolis mantı, yaourt, sauce napolitaine, beurre, menthe fraîche, menthe séchée, paprika doux, huile de tournesol, sel", ar: "مانتي، زبادي، صلصة نابوليتانا، زبدة، نعناع طازج، نعناع مجفف، بابريكا حلوة، زيت دوار الشمس، ملح" } },
        { tr: "Kızarmış Mantı", en: "Fried Mantı", fr: "Mantı frits", ar: "مانتي مقلي", price: 400, al: ["gluten", "sut", "yumurta"], alSor: true,
          desc: { tr: "Mantı, yoğurt, napoliten sos, tereyağı, taze nane, kuru nane, tatlı kırmızı toz biber, kızartma yağı, tuz", en: "Mantı dumplings, yogurt, Napoli sauce, butter, fresh mint, dried mint, sweet paprika, frying oil, salt", fr: "Raviolis mantı, yaourt, sauce napolitaine, beurre, menthe fraîche, menthe séchée, paprika doux, huile de friture, sel", ar: "مانتي، زبادي، صلصة نابوليتانا، زبدة، نعناع طازج، نعناع مجفف، بابريكا حلوة، زيت قلي، ملح" } }
      ]
    },
    {
      id: "pizzalar", tr: "Pizzalar", en: "Pizzas", fr: "Pizzas", ar: "البيتزا", icon: "pizza",
      items: [
        { tr: "Karışık Pizza", en: "Mixed Pizza", fr: "Pizza mixte", ar: "بيتزا مشكّلة", price: 390, al: ["gluten", "sut"], alSor: true },
        { tr: "3 Peynirli Pizza", en: "Three Cheese Pizza", fr: "Pizza trois fromages", ar: "بيتزا الأجبان الثلاثة", price: 390, al: ["gluten", "sut"], alSor: true },
        { tr: "Napoliten Pizza", en: "Neapolitan Pizza", fr: "Pizza napolitaine", ar: "بيتزا نابوليتانا", price: 390, al: ["gluten", "sut"], alSor: true,
          desc: { tr: "Pizza hamuru, pizza sosu, mozzarella peyniri, sucuk, domates, dolmalık biber, mısır unu", en: "Pizza dough, pizza sauce, mozzarella, sucuk (spicy sausage), tomato, bell pepper, cornmeal", fr: "Pâte à pizza, sauce à pizza, mozzarella, sucuk (saucisson épicé), tomate, poivron, farine de maïs", ar: "عجينة بيتزا، صلصة بيتزا، جبن موزاريلا، سجق، طماطم، فلفل حلو، دقيق ذرة" } }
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
    },
    {
      id: "muzik", tr: "Müzik", en: "Music", fr: "Musique", ar: "الموسيقى", icon: "music",
      items: [
        { tr: "Müzik Fix", en: "Music (fixed price)", fr: "Musique (prix fixe)", ar: "موسيقى (سعر ثابت)", price: 300, hidden: true }
      ]
    }
  ]
};
