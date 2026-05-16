/* global window */

// Simple catalog: sections with 10+ items each.
// Prices are in INR (₹). You can edit names/prices freely.

window.MENU_SECTIONS = [
  {
    id: "tiffin",
    name: "Tiffin",
    items: [
      { id: "idli_set", name: "Idli (2 pcs)", price: 40 },
      { id: "vada", name: "Medu Vada (1 pc)", price: 35 },
      { id: "pongal", name: "Ven Pongal", price: 65 },
      { id: "upma", name: "Rava Upma", price: 55 },
      { id: "poori_masala", name: "Poori with Masala (2 pcs)", price: 70 },
      { id: "dosa_plain", name: "Plain Dosa", price: 55 },
      { id: "dosa_masala", name: "Masala Dosa", price: 75 },
      { id: "dosa_onion", name: "Onion Dosa", price: 70 },
      { id: "uthappam", name: "Uthappam", price: 75 },
      { id: "pongal_vada", name: "Pongal + Vada Combo", price: 95 },
      { id: "chapati_set", name: "Chapati (2 pcs) + Kurma", price: 80 }
    ]
  },
  {
    id: "lunch",
    name: "Lunch",
    items: [
      { id: "meals_veg", name: "South Indian Veg Meals", price: 140 },
      { id: "meals_mini", name: "Mini Meals", price: 110 },
      { id: "meals_nonveg", name: "Non-Veg Meals", price: 190 },
      { id: "curd_rice", name: "Curd Rice", price: 70 },
      { id: "lemon_rice", name: "Lemon Rice", price: 75 },
      { id: "tomato_rice", name: "Tomato Rice", price: 80 },
      { id: "veg_biryani", name: "Veg Biryani", price: 140 },
      { id: "chicken_biryani", name: "Chicken Biryani", price: 190 },
      { id: "mutton_biryani", name: "Mutton Biryani", price: 260 },
      { id: "sambar_rice", name: "Sambar Rice", price: 90 },
      { id: "veg_fried_rice", name: "Veg Fried Rice", price: 150 }
    ]
  },
  {
    id: "dinner",
    name: "Dinner",
    items: [
      { id: "parotta", name: "Parotta (2 pcs) + Salna", price: 90 },
      { id: "kothu_parotta", name: "Kothu Parotta", price: 140 },
      { id: "chapati_dinner", name: "Chapati (3 pcs) + Kurma", price: 110 },
      { id: "naan", name: "Butter Naan (2 pcs)", price: 120 },
      { id: "paneer_butter", name: "Paneer Butter Masala", price: 180 },
      { id: "chicken_gravy", name: "Chicken Gravy", price: 210 },
      { id: "fish_fry", name: "Fish Fry", price: 220 },
      { id: "egg_fried_rice", name: "Egg Fried Rice", price: 170 },
      { id: "chicken_noodles", name: "Chicken Noodles", price: 180 },
      { id: "veg_noodles", name: "Veg Noodles", price: 150 },
      { id: "gobi_manchurian", name: "Gobi Manchurian", price: 130 }
    ]
  },
  {
    id: "beverages",
    name: "Beverages",
    items: [
      { id: "filter_coffee", name: "Filter Coffee", price: 30 },
      { id: "tea", name: "Tea", price: 25 },
      { id: "ginger_tea", name: "Ginger Tea", price: 30 },
      { id: "masala_tea", name: "Masala Tea", price: 35 },
      { id: "badam_milk", name: "Badam Milk", price: 55 },
      { id: "rose_milk", name: "Rose Milk", price: 50 },
      { id: "fresh_lime", name: "Fresh Lime Soda", price: 45 },
      { id: "buttermilk", name: "Buttermilk", price: 25 },
      { id: "soft_drink", name: "Soft Drink", price: 45 },
      { id: "mineral_water", name: "Mineral Water", price: 20 },
      { id: "fresh_juice", name: "Fresh Fruit Juice", price: 80 }
    ]
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      { id: "gulab_jamun", name: "Gulab Jamun (2 pcs)", price: 60 },
      { id: "rasgulla", name: "Rasgulla (2 pcs)", price: 60 },
      { id: "ice_cream", name: "Ice Cream Scoop", price: 55 },
      { id: "ice_cream_sundae", name: "Ice Cream Sundae", price: 120 },
      { id: "payasam", name: "Payasam", price: 70 },
      { id: "brownie", name: "Chocolate Brownie", price: 110 },
      { id: "falooda", name: "Falooda", price: 140 },
      { id: "fruit_salad", name: "Fruit Salad", price: 90 },
      { id: "carrot_halwa", name: "Carrot Halwa", price: 85 },
      { id: "kesar_kulfi", name: "Kesar Kulfi", price: 80 },
      { id: "basundi", name: "Basundi", price: 95 }
    ]
  }
];

