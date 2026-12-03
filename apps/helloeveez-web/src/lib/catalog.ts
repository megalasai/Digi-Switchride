export type ProductCategory = "scooter" | "spare" | "accessory" | "charger" | "battery" | "helmet";

export type StoreProduct = {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  stock: number;
  image: string;
  specs: string[];
  description: string;
};

export const CATEGORY_LABEL: Record<ProductCategory, string> = {
  scooter: "Electric scooters",
  spare: "Spare parts",
  accessory: "Accessories",
  charger: "Chargers",
  battery: "Batteries",
  helmet: "Helmets",
};

export const PRODUCTS: StoreProduct[] = [
  {
    id: "ev-commuter",
    name: "helloeveez Commuter scooter",
    category: "scooter",
    price: 79999,
    stock: 12,
    image: "/images/scooter.png",
    specs: ["Range ~80 km", "Swap-ready battery", "Top speed 45 km/h", "Bengaluru service included"],
    description: "City commuter scooter sold and supported by helloeveez in Bengaluru. Photos, price and specification as listed.",
  },
  {
    id: "ev-delivery",
    name: "helloeveez Delivery scooter",
    category: "scooter",
    price: 89999,
    stock: 8,
    image: "/images/charging.png",
    specs: ["Range ~90 km", "Cargo-ready", "Swap-ready", "Fleet service pack"],
    description: "Built for Bengaluru delivery routes. Buy from helloeveez with after-sales at info@helloeveez.com.",
  },
  {
    id: "helmet-isi",
    name: "ISI helmet",
    category: "helmet",
    price: 1299,
    stock: 40,
    image: "/images/why-us.jpg",
    specs: ["ISI certified", "Sizes M / L / XL"],
    description: "Helmets for rental riders and retail customers in Bengaluru.",
  },
  {
    id: "charger-portable",
    name: "Portable EV charger",
    category: "charger",
    price: 3499,
    stock: 18,
    image: "/images/charging.png",
    specs: ["Home charging", "Compatible with helloeveez scooters"],
    description: "Charger for your own vehicle. Call helloeveez if you need a battery subscription instead.",
  },
  {
    id: "battery-pack",
    name: "Swap-ready battery pack",
    category: "battery",
    price: 24999,
    stock: 10,
    image: "/images/battery-swap1.png",
    specs: ["Swap compatible", "Health checked"],
    description: "Retail battery pack. For a subscription on your own vehicle, call +91 861 859 86 83.",
  },
  {
    id: "brake-kit",
    name: "Brake pad kit",
    category: "spare",
    price: 899,
    stock: 50,
    image: "/images/why-ev.jpg",
    specs: ["Front + rear", "Fits helloeveez commuter / delivery"],
    description: "Genuine spare parts supplied by helloeveez.",
  },
  {
    id: "mirror-set",
    name: "Mirror set",
    category: "spare",
    price: 499,
    stock: 35,
    image: "/images/about-company.jpg",
    specs: ["Left + right"],
    description: "Replacement mirrors for helloeveez two-wheelers.",
  },
  {
    id: "phone-mount",
    name: "Phone mount",
    category: "accessory",
    price: 399,
    stock: 60,
    image: "/images/why-us.jpg",
    specs: ["Handlebar clamp", "Delivery-ready"],
    description: "Accessories for Bengaluru delivery and commute riders.",
  },
];

export const COUPONS: Record<string, { percent: number; label: string }> = {
  HELLO10: { percent: 10, label: "10% off first store order" },
  SWAP5: { percent: 5, label: "5% off accessories and helmets" },
};

export const BATTERY_PLANS = [
  {
    id: "own-daily",
    name: "Own-vehicle daily swap",
    charges: 149,
    detail: "For riders who already own an EV and need helloeveez swap access in Bengaluru.",
  },
  {
    id: "own-monthly",
    name: "Own-vehicle monthly subscription",
    charges: 2499,
    detail: "Unlimited swaps at the helloeveez Bengaluru network during the month. Call to confirm vehicle compatibility.",
  },
  {
    id: "rental-included",
    name: "Included with helloeveez rental",
    charges: 0,
    detail: "Daily, weekly and monthly rental plans already include battery swapping.",
  },
];
