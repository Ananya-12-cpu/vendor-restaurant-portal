import type { Product, Sku } from "./types";

const TIMESTAMP = "2026-06-15T09:30:00.000Z";

let skuSeq = 1;
let productSeq = 1;

function sku(
  name: string,
  uom: string,
  packSize: number,
  listPrice: number,
  mrp: number,
  isAvailable = true
): Sku {
  return {
    id: `sku-${skuSeq++}`,
    name,
    uom,
    packSize,
    barcode: null,
    imageUrl: null,
    status: "ACTIVE",
    isAvailable,
    listPrice,
    mrp,
  };
}

function product(
  name: string,
  brandName: string,
  categoryId: string,
  description: string,
  vegFlag: boolean,
  skus: Sku[]
): Product {
  return {
    id: `prod-${productSeq++}`,
    name,
    brandId: `brand-${brandName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    brandName,
    categoryId,
    description,
    vegFlag,
    hsnCode: "0700",
    status: "ACTIVE",
    createdAt: TIMESTAMP,
    updatedAt: TIMESTAMP,
    skus,
  };
}

export const products: Product[] = [
  // Vegetables
  product("Fresh Tomatoes", "GreenHarvest", "cat-vegetables", "Farm-picked, vine-ripened red tomatoes.", true, [
    sku("Tomato 5kg Crate", "KG", 5, 180, 220),
    sku("Tomato 10kg Crate", "KG", 10, 340, 420),
  ]),
  product("Onions", "GreenHarvest", "cat-vegetables", "Premium quality red onions, medium size.", true, [
    sku("Onion 10kg Bag", "KG", 10, 260, 300),
  ]),
  product("Potatoes", "FarmFresh Co.", "cat-vegetables", "Grade-A potatoes, ideal for bulk kitchen use.", true, [
    sku("Potato 25kg Sack", "KG", 25, 520, 600),
  ]),
  product("Spinach Bunch", "GreenHarvest", "cat-vegetables", "Freshly harvested leafy spinach bunches.", true, [
    sku("Spinach 1kg Bunch", "KG", 1, 40, 50, false),
  ]),

  // Fruits
  product("Bananas", "TropicFresh", "cat-fruits", "Naturally ripened Cavendish bananas.", true, [
    sku("Banana 12kg Box", "KG", 12, 360, 420),
  ]),
  product("Apples", "TropicFresh", "cat-fruits", "Crisp Shimla apples, hand-sorted.", true, [
    sku("Apple 10kg Box", "KG", 10, 900, 1050),
  ]),
  product("Mangoes", "TropicFresh", "cat-fruits", "Seasonal Alphonso mangoes.", true, [
    sku("Mango 5kg Box", "KG", 5, 550, 650, false),
  ]),

  // Meat & Poultry
  product("Chicken Breast", "MeatCraft", "cat-meat-poultry", "Boneless, skinless chicken breast fillets.", false, [
    sku("Chicken Breast 2kg Pack", "KG", 2, 480, 540),
    sku("Chicken Breast 5kg Pack", "KG", 5, 1150, 1300),
  ]),
  product("Mutton Curry Cut", "MeatCraft", "cat-meat-poultry", "Fresh mutton, curry-cut with bone.", false, [
    sku("Mutton 2kg Pack", "KG", 2, 1400, 1550),
  ]),
  product("Whole Chicken", "MeatCraft", "cat-meat-poultry", "Farm-raised whole chicken, dressed.", false, [
    sku("Whole Chicken 1.2kg", "KG", 1.2, 260, 300),
  ]),

  // Seafood
  product("Rohu Fish", "OceanCatch", "cat-seafood", "Fresh river-caught rohu, cleaned and cut.", false, [
    sku("Rohu 1kg Pack", "KG", 1, 260, 300),
  ]),
  product("Prawns", "OceanCatch", "cat-seafood", "Deveined medium-size prawns, IQF.", false, [
    sku("Prawns 1kg Pack", "KG", 1, 620, 700),
  ]),
  product("Pomfret", "OceanCatch", "cat-seafood", "Whole silver pomfret, ocean fresh.", false, [
    sku("Pomfret 1kg Pack", "KG", 1, 720, 800, false),
  ]),

  // Dairy & Eggs
  product("Toned Milk", "PureDairy", "cat-dairy-eggs", "Standardized toned milk, chilled delivery.", true, [
    sku("Milk 1L Pouch", "LTR", 1, 58, 62),
    sku("Milk 500ml Pouch", "LTR", 0.5, 30, 32),
  ]),
  product("Paneer", "PureDairy", "cat-dairy-eggs", "Soft, fresh cottage cheese blocks.", true, [
    sku("Paneer 1kg Block", "KG", 1, 340, 380),
  ]),
  product("Farm Eggs", "PureDairy", "cat-dairy-eggs", "Grade-A brown eggs, tray packed.", false, [
    sku("Eggs 30pc Tray", "PCS", 30, 210, 240),
  ]),
  product("Butter", "PureDairy", "cat-dairy-eggs", "Salted table butter, restaurant grade.", true, [
    sku("Butter 500g Block", "KG", 0.5, 260, 290),
  ]),

  // Grains & Flours
  product("Basmati Rice", "GrainWorks", "cat-grains-flours", "Long-grain aged basmati rice.", true, [
    sku("Basmati Rice 25kg Bag", "KG", 25, 2600, 2900),
  ]),
  product("Wheat Flour (Atta)", "GrainWorks", "cat-grains-flours", "Stone-ground whole wheat flour.", true, [
    sku("Atta 25kg Bag", "KG", 25, 1050, 1150),
  ]),
  product("Toor Dal", "GrainWorks", "cat-grains-flours", "Unpolished split pigeon peas.", true, [
    sku("Toor Dal 10kg Bag", "KG", 10, 1150, 1300),
  ]),

  // Spices & Condiments
  product("Turmeric Powder", "SpiceRoute", "cat-spices-condiments", "Pure ground turmeric, high curcumin.", true, [
    sku("Turmeric 1kg Pouch", "KG", 1, 180, 210),
  ]),
  product("Red Chilli Powder", "SpiceRoute", "cat-spices-condiments", "Medium-hot ground red chilli.", true, [
    sku("Chilli Powder 1kg Pouch", "KG", 1, 220, 250),
  ]),
  product("Garam Masala", "SpiceRoute", "cat-spices-condiments", "House blend of roasted whole spices.", true, [
    sku("Garam Masala 500g Pouch", "KG", 0.5, 190, 220, false),
  ]),

  // Bakery Ingredients
  product("Instant Yeast", "BakeWell", "cat-bakery-ingredients", "Active dry yeast for bread & pizza dough.", true, [
    sku("Yeast 500g Pack", "KG", 0.5, 240, 270),
  ]),
  product("Refined Flour (Maida)", "BakeWell", "cat-bakery-ingredients", "Fine refined flour for baking.", true, [
    sku("Maida 25kg Bag", "KG", 25, 980, 1080),
  ]),
  product("Baking Powder", "BakeWell", "cat-bakery-ingredients", "Double-acting baking powder.", true, [
    sku("Baking Powder 1kg Tin", "KG", 1, 210, 240),
  ]),

  // Beverages
  product("Orange Juice Concentrate", "PureDrop", "cat-beverages", "Concentrated juice base for beverages.", true, [
    sku("Orange Concentrate 1L", "LTR", 1, 320, 360),
  ]),
  product("Cola Syrup", "PureDrop", "cat-beverages", "Soft drink syrup for post-mix dispensers.", true, [
    sku("Cola Syrup 2L Bottle", "LTR", 2, 480, 540),
  ]),
  product("Mineral Water", "PureDrop", "cat-beverages", "Packaged drinking water, bulk cartons.", true, [
    sku("Water 1L x 12 Carton", "PCS", 12, 144, 168),
  ]),

  // Oils & Fats
  product("Sunflower Oil", "OilWorks", "cat-oils-fats", "Refined sunflower cooking oil.", true, [
    sku("Sunflower Oil 15L Tin", "LTR", 15, 2250, 2500),
  ]),
  product("Ghee", "OilWorks", "cat-oils-fats", "Pure cow ghee, slow-churned.", true, [
    sku("Ghee 5kg Tin", "KG", 5, 3200, 3500),
  ]),
  product("Mustard Oil", "OilWorks", "cat-oils-fats", "Cold-pressed mustard oil.", true, [
    sku("Mustard Oil 15L Tin", "LTR", 15, 2400, 2650, false),
  ]),

  // Packaging Supplies
  product("Food Containers", "PackRight", "cat-packaging-supplies", "Microwave-safe takeaway containers.", true, [
    sku("Container 500ml x 100pc", "PCS", 100, 450, 500),
  ]),
  product("Aluminium Foil", "PackRight", "cat-packaging-supplies", "Food-grade aluminium foil rolls.", true, [
    sku("Foil Roll 300m", "PCS", 1, 620, 700),
  ]),
  product("Paper Bags", "PackRight", "cat-packaging-supplies", "Kraft paper carry bags, various sizes.", true, [
    sku("Paper Bag x 200pc", "PCS", 200, 380, 420),
  ]),

  // Cleaning & Hygiene
  product("Dishwash Liquid", "CleanPro", "cat-cleaning-hygiene", "Heavy-duty grease-cutting dishwash liquid.", true, [
    sku("Dishwash 5L Can", "LTR", 5, 420, 480),
  ]),
  product("Hand Sanitizer", "CleanPro", "cat-cleaning-hygiene", "Alcohol-based hand sanitizer for kitchen staff.", true, [
    sku("Sanitizer 5L Can", "LTR", 5, 650, 720),
  ]),
  product("Kitchen Sanitizer Spray", "CleanPro", "cat-cleaning-hygiene", "Surface sanitizer for food prep areas.", true, [
    sku("Sanitizer Spray 1L", "LTR", 1, 180, 210, false),
  ]),
];

export function getProductsByCategoryId(categoryId: string): Product[] {
  return products.filter((p) => p.categoryId === categoryId);
}
