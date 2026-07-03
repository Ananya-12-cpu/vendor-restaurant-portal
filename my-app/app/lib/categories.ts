import type { Category } from "./types";

export const categories: Category[] = [
  { id: "cat-vegetables", parentId: null, name: "Vegetables", slug: "vegetables", sortOrder: 1, active: true, children: [] },
  { id: "cat-fruits", parentId: null, name: "Fruits", slug: "fruits", sortOrder: 2, active: true, children: [] },
  { id: "cat-meat-poultry", parentId: null, name: "Meat & Poultry", slug: "meat-poultry", sortOrder: 3, active: true, children: [] },
  { id: "cat-seafood", parentId: null, name: "Seafood", slug: "seafood", sortOrder: 4, active: true, children: [] },
  { id: "cat-dairy-eggs", parentId: null, name: "Dairy & Eggs", slug: "dairy-eggs", sortOrder: 5, active: true, children: [] },
  { id: "cat-grains-flours", parentId: null, name: "Grains & Flours", slug: "grains-flours", sortOrder: 6, active: true, children: [] },
  { id: "cat-spices-condiments", parentId: null, name: "Spices & Condiments", slug: "spices-condiments", sortOrder: 7, active: true, children: [] },
  { id: "cat-bakery-ingredients", parentId: null, name: "Bakery Ingredients", slug: "bakery-ingredients", sortOrder: 8, active: true, children: [] },
  { id: "cat-beverages", parentId: null, name: "Beverages", slug: "beverages", sortOrder: 9, active: true, children: [] },
  { id: "cat-oils-fats", parentId: null, name: "Oils & Fats", slug: "oils-fats", sortOrder: 10, active: true, children: [] },
  { id: "cat-packaging-supplies", parentId: null, name: "Packaging Supplies", slug: "packaging-supplies", sortOrder: 11, active: true, children: [] },
  { id: "cat-cleaning-hygiene", parentId: null, name: "Cleaning & Hygiene", slug: "cleaning-hygiene", sortOrder: 12, active: true, children: [] },
];

export const categoryDisplay: Record<string, { icon: string; desc: string; tone: string }> = {
  vegetables: { icon: "🥦", desc: "Leafy greens, roots & more", tone: "from-primary-400 to-primary-600" },
  fruits: { icon: "🍎", desc: "Seasonal & exotic picks", tone: "from-accent-400 to-accent-600" },
  "meat-poultry": { icon: "🍗", desc: "Fresh cuts, cold chain", tone: "from-rose-400 to-rose-600" },
  seafood: { icon: "🐟", desc: "Daily catch, sustainably sourced", tone: "from-sky-400 to-sky-600" },
  "dairy-eggs": { icon: "🥛", desc: "Milk, cheese, butter, eggs", tone: "from-amber-300 to-amber-500" },
  "grains-flours": { icon: "🌾", desc: "Rice, wheat, pulses", tone: "from-yellow-500 to-yellow-700" },
  "spices-condiments": { icon: "🌶️", desc: "Whole, ground & blends", tone: "from-orange-500 to-red-600" },
  "bakery-ingredients": { icon: "🍞", desc: "Yeast, flour, mixes", tone: "from-orange-300 to-amber-500" },
  beverages: { icon: "🧃", desc: "Juices, syrups & concentrates", tone: "from-fuchsia-400 to-purple-600" },
  "oils-fats": { icon: "🫒", desc: "Cooking oils, ghee, butter", tone: "from-lime-500 to-green-700" },
  "packaging-supplies": { icon: "📦", desc: "Containers, wraps, bags", tone: "from-stone-400 to-stone-600" },
  "cleaning-hygiene": { icon: "🧼", desc: "Kitchen-safe sanitation", tone: "from-cyan-400 to-teal-600" },
};

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
