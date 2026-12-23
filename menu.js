/* ------------------------------------------------------------------
   EDIT THE MENU HERE. This is the only file to touch for prices.

   name   what customers see
   ar     Arabic name
   price  in dollars, e.g. 5.5
   unit   optional small text, e.g. "1 kg"

   After the holidays, change christmas to false: Santa, the snow and
   the greeting disappear and the title becomes "Our Menu".
------------------------------------------------------------------- */
const SETTINGS = {
  christmas: true,
  whatsapp: "96170149288", // country code + number, digits only
};

const MENU = [
  {
    id: "pastries",
    title: "Pastries & Appetizers",
    tab: "Pastries",
    note: "Prices are for 12 pieces unless noted.",
    items: [
      { name: "Lahme b Aajin", ar: "لحمة بعجين", price: 5 },
      { name: "Jebne", ar: "جبنة", price: 5.5 },
      { name: "Zaatar", ar: "زعتر", price: 3.5 },
      { name: "R2a2at", ar: "رقاقات", price: 6.5 },
      { name: "Sambousik", ar: "سمبوسك", price: 5 },
      { name: "Kbekib Mehchi", ar: "كبيب محشي", price: 6.5 },
      { name: "Kbekib Seda", ar: "كبيب سادة", price: 5 },
      { name: "Pizza", ar: "بيتزا", price: 6 },
      { name: "Hot Dog", ar: "هوت دوغ", price: 6 },
      { name: "Ftayer Sbenigh", ar: "فطاير سبانخ", price: 4.5 },
      { name: "Shawarma Djej", ar: "شاورما دجاج", price: 6.5 },
      { name: "Mini Burger", ar: "ميني برغر", price: 12 },
      { name: "Shish Barak", ar: "شيش برك", price: 5, unit: "100 pieces" },
      { name: "Eres Lahme", ar: "قرص لحمة", price: 4.5, unit: "per piece" },
      { name: "Eres Dehne", ar: "قرص دهنة", price: 3, unit: "per piece" },
    ],
  },
  {
    id: "mains",
    title: "Main Dishes",
    tab: "Mains",
    items: [
      { name: "Wara2 Enab b Khodra", ar: "ورق عنب بخضرة", price: 25, unit: "1 kg, cooked" },
      { name: "Wara2 Enab b Lahme", ar: "ورق عنب بلحمة", price: 35, unit: "1 kg, cooked" },
      { name: "Mansaf Lahme", ar: "منسف لحمة", price: 180 },
      { name: "Mansaf Djej", ar: "منسف دجاج", price: 130 },
      { name: "Fettuccine", ar: "فيتوتشيني", price: 100 },
      { name: "Jat Samki 7arra Wasat", ar: "جاط سمكة حرّة وسط", price: 25 },
      { name: "Jat Samki 7arra Kbir", ar: "جاط سمكة حرّة كبير", price: 45 },
    ],
  },
  {
    id: "salads",
    title: "Salads",
    tab: "Salads",
    items: [
      { name: "Pasta & Crab Salad", ar: "سلطة باستا وكراب", price: 45 },
      { name: "Fattouch", ar: "فتوش", price: 25 },
      { name: "Chicken Caesar Salad", ar: "سلطة سيزر بالدجاج", price: 40 },
    ],
  },
];
