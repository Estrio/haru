export type MenuCategory = "Mains" | "Small Plates" | "Desserts" | "Drinks";

export type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
};

const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Salmon Rice Bowl",
    description: "Grilled salmon served with rice and fresh vegetables.",
    price: 320,
    category: "Mains",
    image: photo("photo-1467003909585-2f8a72700288"),
  },
  {
    id: 2,
    name: "Chicken Teriyaki",
    description: "Tender chicken glazed with a savory teriyaki sauce.",
    price: 280,
    category: "Mains",
    image: photo("photo-1532550907401-a500c9a57435"),
  },
  {
    id: 4,
    name: "Tonkotsu Ramen",
    description: "Rich pork broth, chashu, soft egg, scallions and chili oil.",
    price: 360,
    category: "Mains",
    image: photo("photo-1623341214825-9f4f963727da"),
  },
  {
    id: 5,
    name: "Katsu Curry",
    description: "Crispy pork cutlet over rice with mild Japanese curry.",
    price: 340,
    category: "Mains",
    image: photo("photo-1569050467447-ce54b3bbc37d"),
  },
  {
    id: 6,
    name: "Pork Gyoza",
    description: "Six pan-fried dumplings with a soy and vinegar dip.",
    price: 180,
    category: "Small Plates",
    image: photo("photo-1738681336104-608b4e7dc3b0"),
  },
  {
    id: 7,
    name: "Chicken Karaage",
    description: "Crunchy fried chicken with lemon and a little salad.",
    price: 220,
    category: "Small Plates",
    image: photo("photo-1700325341795-4793ac3ddb59"),
  },
  {
    id: 8,
    name: "Mochi Trio",
    description: "Soft rice cakes in matcha, coconut and mango.",
    price: 160,
    category: "Desserts",
    image: photo("photo-1706350091276-ba994c35cd99"),
  },
  {
    id: 3,
    name: "Matcha Latte",
    description: "Smooth Japanese green tea blended with milk.",
    price: 150,
    category: "Drinks",
    image: photo("photo-1515823064-d6e0c04616a7"),
  },
  {
    id: 9,
    name: "Iced Sea Salt Latte",
    description: "Cold espresso and milk with a light sea salt cream.",
    price: 170,
    category: "Drinks",
    image: photo("photo-1461023058943-07fcbe16d735"),
  },
];
