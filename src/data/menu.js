export const MENU = {
  Coffee: [
    { id: 1, name: "Espresso", price: 25000, emoji: "☕", desc: "Single shot, bold & rich" },
    { id: 2, name: "Americano", price: 28000, emoji: "🥃", desc: "Espresso + hot water" },
    { id: 3, name: "Cappuccino", price: 35000, emoji: "🫧", desc: "Espresso + steamed milk foam" },
    { id: 4, name: "Latte", price: 38000, emoji: "🥛", desc: "Espresso + silky steamed milk" },
    { id: 5, name: "Flat White", price: 38000, emoji: "☕", desc: "Double ristretto + microfoam" },
    { id: 6, name: "Cold Brew", price: 42000, emoji: "🧊", desc: "12-hour steeped, smooth & strong" },
    { id: 7, name: "Macchiato", price: 30000, emoji: "🍶", desc: "Espresso with a dash of milk" },
    { id: 8, name: "Mocha", price: 40000, emoji: "🍫", desc: "Espresso + chocolate + steamed milk" },
  ],
  Matcha: [
    { id: 9, name: "Matcha Latte", price: 40000, emoji: "🍵", desc: "Ceremonial grade matcha" },
    { id: 10, name: "Iced Matcha", price: 42000, emoji: "🧊", desc: "Chilled matcha over ice" },
    { id: 11, name: "Matcha Affogato", price: 48000, emoji: "🍨", desc: "Matcha + vanilla ice cream" },
    { id: 12, name: "Matcha Frappe", price: 45000, emoji: "🥤", desc: "Blended matcha with milk & ice" },
  ],
  "Non-Coffee": [
    { id: 13, name: "Chocolate", price: 35000, emoji: "🍫", desc: "Rich hot/iced chocolate" },
    { id: 14, name: "Chai Latte", price: 36000, emoji: "🫖", desc: "Spiced chai with steamed milk" },
    { id: 15, name: "Strawberry Latte", price: 38000, emoji: "🍓", desc: "Fresh strawberry + milk" },
    { id: 16, name: "Taro Latte", price: 38000, emoji: "💜", desc: "Creamy taro with oat milk" },
  ],
  Food: [
    { id: 17, name: "Croissant", price: 32000, emoji: "🥐", desc: "Buttery, flaky, freshly baked" },
    { id: 18, name: "Avocado Toast", price: 55000, emoji: "🥑", desc: "Sourdough + smashed avo + egg" },
    { id: 19, name: "Banana Bread", price: 28000, emoji: "🍌", desc: "Moist, nutty, homemade" },
    { id: 20, name: "Granola Bowl", price: 48000, emoji: "🥣", desc: "Yogurt, granola, fresh berries" },
    { id: 21, name: "Club Sandwich", price: 65000, emoji: "🥪", desc: "Triple layer with chicken & veggies" },
    { id: 22, name: "Caesar Salad", price: 58000, emoji: "🥗", desc: "Romaine, croutons, parmesan" },
  ],
  Dessert: [
    { id: 23, name: "Tiramisu", price: 52000, emoji: "🍰", desc: "Espresso-soaked, velvety mascarpone" },
    { id: 24, name: "Choco Lava", price: 55000, emoji: "🍫", desc: "Warm molten chocolate cake" },
    { id: 25, name: "Cheesecake", price: 50000, emoji: "🎂", desc: "New York style, creamy" },
    { id: 26, name: "Panna Cotta", price: 45000, emoji: "🍮", desc: "Italian creamy dessert" },
  ],
};

export const PAYMENT_METHODS = ["Cash", "QRIS", "Debit Card", "Credit Card"];

export const TAX_RATE = 0.10;
