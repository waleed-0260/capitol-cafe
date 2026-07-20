export type MenuCategory =
  | "Popular"
  | "Breakfast & Toast"
  | "Rice & Noodles"
  | "Chicken & Mains"
  | "Sides"
  | "Drinks & Desserts";

export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<MenuCategory, "Popular">;
  image: string;
  popular?: boolean;
  vegan?: boolean;
};

// NOTE: capitolcafe.com.my/menu does not publish prices for most items.
// Prices below are placeholders in the RM 4-18 range (matching the
// RM 20-40 per-person average) — swap in real prices when available.
export const menu: Dish[] = [
  {
    id: "hainanese-chicken-chop",
    name: "Hainanese Chicken Chop",
    description: "Pan-fried chicken chop in the classic kopitiam brown sauce with peas and potatoes.",
    price: 16,
    category: "Chicken & Mains",
    image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80&auto=format",
    popular: true,
  },
  {
    id: "capitol-nasi-lemak",
    name: "Capitol Nasi Lemak",
    description: "Coconut rice with sambal, anchovies, peanuts, and half a boiled egg.",
    price: 9,
    category: "Rice & Noodles",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format",
    popular: true,
    vegan: true,
  },
  {
    id: "half-boiled-eggs",
    name: "Half Boiled (Eggs)",
    description: "Soft-set eggs with a dash of white pepper and dark soy, best with warm kaya toast.",
    price: 6,
    category: "Breakfast & Toast",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800&q=80&auto=format",
    popular: true,
  },
  {
    id: "char-kway-teow",
    name: "Char Kway Teow",
    description: "Wok-charred flat rice noodles with prawns, cockles, egg, and bean sprouts.",
    price: 12,
    category: "Rice & Noodles",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80&auto=format",
    popular: true,
  },
  {
    id: "cendol",
    name: "Cendol",
    description: "Shaved ice, coconut milk, palm sugar, and pandan jelly noodles.",
    price: 7,
    category: "Drinks & Desserts",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80&auto=format",
    popular: true,
    vegan: true,
  },
  {
    id: "teh-tarik",
    name: "Teh Tarik",
    description: "Hand-pulled frothy milk tea, the kopitiam signature brew.",
    price: 4,
    category: "Drinks & Desserts",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
    popular: true,
  },
  {
    id: "toast",
    name: "Toast (吐司)",
    description: "Charcoal-grilled toast with butter and kaya, sliced thick the old-school way.",
    price: 5,
    category: "Breakfast & Toast",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800&q=80&auto=format",
    popular: true,
    vegan: true,
  },
  {
    id: "roti-bun-stim",
    name: "Roti Bun Stim",
    description: "Steamed milk bun served warm with a pat of butter and kaya.",
    price: 6,
    category: "Breakfast & Toast",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80&auto=format",
    popular: true,
  },
  {
    id: "kaya-toast-set",
    name: "Kaya Toast Set",
    description: "Toast, kaya, and butter, paired with half boiled eggs and a coffee of your choice.",
    price: 12,
    category: "Breakfast & Toast",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800&q=80&auto=format",
  },
  {
    id: "steamed-otah-bun",
    name: "Steamed Otah Bun",
    description: "Fluffy steamed bun filled with spiced fish otah.",
    price: 7,
    category: "Breakfast & Toast",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80&auto=format",
  },
  {
    id: "chicken-rice-set",
    name: "Chicken Rice Set",
    description: "Fragrant rice with poached chicken, chilli sauce, and clear soup.",
    price: 14,
    category: "Rice & Noodles",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format",
  },
  {
    id: "kuey-teow-goreng",
    name: "Kuey Teow Goreng",
    description: "Fried flat rice noodles tossed in dark soy with egg and vegetables.",
    price: 12,
    category: "Rice & Noodles",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80&auto=format",
    vegan: true,
  },
  {
    id: "nasi-ayam-penyet",
    name: "Nasi Ayam Penyet",
    description: "Smashed fried chicken over rice with sambal and fresh cucumber.",
    price: 15,
    category: "Rice & Noodles",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format",
  },
  {
    id: "cucuk-udang",
    name: "Cucuk Udang (Prawn Fritters)",
    description: "Crisp bean sprout and prawn fritters, served with sweet chilli dip.",
    price: 8,
    category: "Chicken & Mains",
    image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80&auto=format",
  },
  {
    id: "curry-mee",
    name: "Curry Mee",
    description: "Noodles in coconut curry broth with tofu puffs, cockles, and sambal.",
    price: 12,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80&auto=format",
  },
  {
    id: "chee-cheong-fun",
    name: "Chee Cheong Fun",
    description: "Silky steamed rice rolls with sweet sauce, sesame, and fried shallots.",
    price: 9,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800&q=80&auto=format",
    vegan: true,
  },
  {
    id: "kopi-o",
    name: "Kopi-O",
    description: "Black kopitiam coffee sweetened with dark caramelised sugar.",
    price: 4,
    category: "Drinks & Desserts",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
    vegan: true,
  },
  {
    id: "iced-milo",
    name: "Iced Milo",
    description: "Chilled malt chocolate drink, a kopitiam classic for all ages.",
    price: 6,
    category: "Drinks & Desserts",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
  },
];

export const menuCategories: MenuCategory[] = [
  "Popular",
  "Breakfast & Toast",
  "Rice & Noodles",
  "Chicken & Mains",
  "Sides",
  "Drinks & Desserts",
];

export function getDishesByCategory(category: MenuCategory): Dish[] {
  if (category === "Popular") return menu.filter((d) => d.popular);
  return menu.filter((d) => d.category === category);
}

export function getDishById(id: string): Dish | undefined {
  return menu.find((d) => d.id === id);
}
