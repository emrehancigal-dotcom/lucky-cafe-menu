/*
  LUCKY CAFE MENÜ VERİLERİ
  ------------------------------------------------------------
  Menüyü güncellemek için yalnızca bu dosyayı düzenleyin.
  - Fiyat değiştirmek: ilgili ürünün "price" değerini değiştirin.
  - Ürün eklemek: bir kategorinin "items" listesine yeni satır ekleyin:
      { tr: "Türkçe ad", en: "English name", price: 150 },
  - Ürünü geçici olarak gizlemek: satıra  hidden: true  ekleyin.
  - Kategori eklemek: "categories" listesine yeni bir blok ekleyin.
  - "note" isteğe bağlıdır (ör. "2 kişilik").
*/
window.MENU = {
  currency: "TL",
  categories: [
    {
      id: "icecekler", tr: "Sıcak & Soğuk İçecekler", en: "Hot & Cold Drinks", icon: "cup",
      items: [
        { tr: "Türk Kahvesi", en: "Turkish Coffee", price: 120 },
        { tr: "Espresso", en: "Espresso", price: 120 },
        { tr: "Americano", en: "Americano", price: 150 },
        { tr: "Latte", en: "Latte", price: 160 },
        { tr: "Cappuccino", en: "Cappuccino", price: 160 },
        { tr: "Çay", en: "Turkish Tea", price: 30 },
        { tr: "Iced Latte", en: "Iced Latte", price: 190 },
        { tr: "Iced Americano", en: "Iced Americano", price: 160 },
        { tr: "Milkshake", en: "Milkshake", price: 190 },
        { tr: "Smoothie", en: "Smoothie", price: 200 },
        { tr: "Affogato", en: "Affogato", price: 200 },
        { tr: "Salep", en: "Salep", price: 150 },
        { tr: "Sıcak Çikolata", en: "Hot Chocolate", price: 170 }
      ]
    },
    {
      id: "kahvalti", tr: "Kahvaltılar", en: "Breakfast", icon: "egg",
      items: [
        { tr: "Serpme Kahvaltı", en: "Turkish Breakfast Spread", price: 700, note: { tr: "2 kişilik", en: "for 2" } },
        { tr: "Sahanda Yumurta", en: "Fried Eggs", price: 100 },
        { tr: "Menemen", en: "Menemen (eggs, tomato & pepper)", price: 200 },
        { tr: "Kahvaltı Tabağı", en: "Breakfast Plate", price: 300 },
        { tr: "Peynirli Omlet", en: "Cheese Omelette", price: 180 },
        { tr: "Karışık Omlet", en: "Mixed Omelette", price: 200 }
      ]
    },
    {
      id: "salatalar", tr: "Salatalar & Başlangıçlar", en: "Salads & Starters", icon: "leaf",
      items: [
        { tr: "Combo Mix", en: "Combo Mix", price: 380 },
        { tr: "Tavuklu Sezar", en: "Chicken Caesar Salad", price: 470 },
        { tr: "Cajun Chicken Salad", en: "Cajun Chicken Salad", price: 470 }
      ]
    },
    {
      id: "ana-yemekler", tr: "Ana Yemekler & Tavuklar", en: "Main Dishes & Chicken", icon: "plate",
      items: [
        { tr: "London Chicken", en: "London Chicken", price: 260 },
        { tr: "Chicken Schnitzel", en: "Chicken Schnitzel", price: 300 },
        { tr: "Köri Soslu Tavuk", en: "Curry Chicken", price: 350 },
        { tr: "Barbekü Soslu Tavuk", en: "Barbecue Chicken", price: 350 },
        { tr: "Tavuk Pirzola", en: "Chicken Chops", price: 300 },
        { tr: "Mushroom Chicken", en: "Mushroom Chicken", price: 350 },
        { tr: "Acılı Hot Chicken", en: "Spicy Hot Chicken", price: 350 },
        { tr: "Tavuk Dürüm (Wrap)", en: "Chicken Wrap", price: 350 },
        { tr: "Izgara Tavuk", en: "Grilled Chicken", price: 280 },
        { tr: "Izgara Köfte", en: "Grilled Meatballs", price: 450 },
        { tr: "Quesadilla Tavuklu", en: "Chicken Quesadilla", price: 450 }
      ]
    },
    {
      id: "burgerler", tr: "Burgerler", en: "Burgers", icon: "burger",
      items: [
        { tr: "Hamburger", en: "Hamburger", price: 400 },
        { tr: "Crispy Chicken Burger", en: "Crispy Chicken Burger", price: 350 },
        { tr: "Cheeseburger", en: "Cheeseburger", price: 450 },
        { tr: "Lucky Burger", en: "Lucky Burger", price: 450 }
      ]
    },
    {
      id: "tostlar", tr: "Tostlar", en: "Toasts", icon: "toast",
      items: [
        { tr: "Karışık Tost", en: "Mixed Toast", price: 250 },
        { tr: "Kaşarlı Tost", en: "Cheese Toast", price: 200 }
      ]
    },
    {
      id: "makarnalar", tr: "Makarnalar & Mantı", en: "Pasta & Mantı", icon: "pasta",
      items: [
        { tr: "Spaghetti Bolognese", en: "Spaghetti Bolognese", price: 300 },
        { tr: "Fettuccine Alfredo", en: "Fettuccine Alfredo", price: 330 },
        { tr: "Penne Arrabbiata", en: "Penne Arrabbiata", price: 250 },
        { tr: "Mantı", en: "Mantı (Turkish dumplings)", price: 400 },
        { tr: "Kızarmış Mantı", en: "Fried Mantı", price: 400 }
      ]
    },
    {
      id: "pizzalar", tr: "Pizzalar", en: "Pizzas", icon: "pizza",
      items: [
        { tr: "Karışık Pizza", en: "Mixed Pizza", price: 380 },
        { tr: "3 Peynirli Pizza", en: "Three Cheese Pizza", price: 380 },
        { tr: "Napoliten Pizza", en: "Neapolitan Pizza", price: 380 }
      ]
    },
    {
      id: "nargile", tr: "Nargile", en: "Hookah", icon: "smoke",
      items: [
        { tr: "Nargile Çeşitleri", en: "Hookah Selection", price: 450, note: { tr: "Meyve aromalı", en: "Fruit flavours" } }
      ]
    }
  ]
};
