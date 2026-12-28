/*
  GEÇİCİ: 30 Aralık 2026 Çarşamba 10:00'a (Türkiye saati) kadar geçerli eski fiyatlar.
  O saatten sonra bu dosya hiçbir şey yapmaz ve js/menu-data.js içindeki yeni fiyatlar görünür.
*/
if (Date.now() < Date.parse("2026-12-30T10:00:00+03:00")) {
  const OLD_PRICES = {
    "Türk Kahvesi": 120,
    "Espresso": 120,
    "Americano": 150,
    "Latte": 160,
    "Cappuccino": 160,
    "Çay": 30,
    "Salep": 150,
    "Iced Latte": 190,
    "Iced Americano": 160,
    "Milkshake": 190,
    "Smoothie": 200,
    "Affogato": 200,
    "Red Bull": 150,
    "Sıkma Nar Suyu": 220,
    "Serpme Kahvaltı": 700,
    "Sahanda Yumurta": 100,
    "Menemen": 200,
    "Kahvaltı Tabağı": 300,
    "Peynirli Omlet": 180,
    "Karışık Omlet": 200,
    "Combo Mix": 380,
    "London Chicken": 260,
    "Chicken Schnitzel": 300,
    "Köri Soslu Tavuk": 350,
    "Barbekü Soslu Tavuk": 350,
    "Tavuk Pirzola": 300,
    "Mushroom Chicken": 350,
    "Acılı Hot Chicken": 350,
    "Tavuk Dürüm (Wrap)": 350,
    "Izgara Tavuk": 280,
    "Izgara Köfte": 450,
    "Quesadilla Tavuklu": 450,
    "Hamburger": 400,
    "Crispy Chicken Burger": 350,
    "Karışık Tost": 250,
    "Kaşarlı Tost": 200,
    "Spaghetti Bolognese": 300,
    "Fettuccine Alfredo": 330,
    "Penne Arrabbiata": 250,
    "Karışık Pizza": 380,
    "3 Peynirli Pizza": 380,
    "Napoliten Pizza": 380,
    "Bahreyn Nargile": 450,
    "Al Fakher Nargile": 450,
    "Adalya Nargile": 450,
    "Cola": 120,
    "Fuse Tea": 120,
    "Ayran": 50,
    "Soda": 60,
    "Su": 30
  };
  for (const category of window.MENU.categories)
    for (const item of category.items)
      if (item.tr in OLD_PRICES) item.price = OLD_PRICES[item.tr];
}
