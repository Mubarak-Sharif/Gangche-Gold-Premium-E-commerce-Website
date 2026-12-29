export type Variant = { label: string; grams: number; price: number };
export type Product = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  longDescription: string[];
  image: string;
  imageAlt: string;
  gallery: string[];
  variants: Variant[];
  specs: { label: string; value: string }[];
  usage: string[];
  storage: string;
  seoTitle: string;
  seoDescription: string;
};

// Sirf 2 official products. Prices owner ki confirmed price list se hain.
// Price change karna ho to sirf yahan change karein, poori website update ho jayegi.
// Admin panel se ki gayi price changes browser mein save hoti hain (Phase 2 mein Supabase se hongi).
export const PRODUCTS: Product[] = [
  {
    slug: "himalayan-shilajit",
    name: "Gangche Gold Himalayan Shilajit",
    shortName: "Himalayan Shilajit",
    tagline: "The Fuel of Strength",
    description:
      "Gilgit Baltistan ke paharon se hasil karda premium Shilajit, black and gold pack mein. Roz marra ki routine ke liye ek traditional pahari tohfa.",
    longDescription: [
      "Gangche Gold Himalayan Shilajit Gilgit Baltistan ki buland pahari wadiyon ki pehchan hai. Har pack premium black and gold presentation mein aata hai taake aap tak product mehfooz aur saaf suthra pohanchay.",
      "Hum koi jhooti certification, lab report ya medical dawa nahi karte. Jo hai, wohi likha hai: paharon se aaya hua traditional product, saaf packing aur transparent price ke saath.",
    ],
    image: "/images/shilajit-premium.jpg",
    imageAlt: "Gangche Gold Himalayan Shilajit box aur jar paharon ke saamne",
    gallery: ["/images/shilajit-premium.jpg", "/images/shilajit-box-marble.jpg", "/images/shilajit-tins-box.jpg", "/images/shilajit-tins-marble.jpg", "/images/gangche-group.jpg"],
    variants: [
      { label: "10g", grams: 10, price: 1300 },
      { label: "20g", grams: 20, price: 2500 },
      { label: "30g", grams: 30, price: 3500 },
      { label: "40g", grams: 40, price: 4200 },
      { label: "50g", grams: 50, price: 4999 },
    ],
    specs: [
      { label: "Product", value: "Himalayan Shilajit" },
      { label: "Origin", value: "Gilgit Baltistan, Pakistan" },
      { label: "Packing", value: "Premium black and gold jar and box" },
      { label: "Sizes", value: "10g, 20g, 30g, 40g, 50g" },
      { label: "Delivery", value: "All Pakistan, Cash on Delivery available" },
    ],
    usage: [
      "Pack par di gayi hidayat ko follow karein.",
      "Aam tor par chhoti miqdar garam pani ya doodh mein ghol kar li jati hai.",
      "Kisi bhi medical condition ki surat mein istemal se pehle apne doctor se mashwara karein.",
    ],
    storage: "Thandi aur khushk jagah par rakhein, direct dhoop se bachayein aur dhakkan achi tarah band rakhein.",
    seoTitle: "Himalayan Shilajit Price in Pakistan | Gangche Gold",
    seoDescription:
      "Buy Gangche Gold Himalayan Shilajit online in Pakistan. 10g Rs 1,300 se 50g Rs 4,999 tak, Gilgit Baltistan se, Cash on Delivery all Pakistan.",
  },
  {
    slug: "tumburuk-herbal-sip",
    name: "Gangche Gold Tumburuk Herbal Sip",
    shortName: "Tumburuk Herbal Sip",
    tagline: "Gangche Herbal Sip",
    description:
      "Gilgit Baltistan ki traditional pahari jadi booti Tumburuk, garam herbal sip ke liye premium kraft pack mein.",
    longDescription: [
      "Tumburuk Gilgit Baltistan ke paharon mein payi janay wali traditional herbal booti hai, jise wahan ke log arsay se garam sip ke tor par istemal karte aaye hain.",
      "Gangche Gold Tumburuk premium kraft packing mein aata hai taake khushbu aur tazgi barqarar rahe. Koi artificial rang ya khushbu shamil nahi ki gayi.",
    ],
    image: "/images/tumburuk-premium.jpg",
    imageAlt: "Gangche Gold Tumburuk pouch aur bowl paharon ke saamne",
    gallery: ["/images/tumburuk-premium.jpg", "/images/tumburuk-pouch-marble.jpg", "/images/gangche-group.jpg"],
    variants: [
      { label: "10g", grams: 10, price: 1200 },
      { label: "20g", grams: 20, price: 2400 },
      { label: "30g", grams: 30, price: 3300 },
      { label: "40g", grams: 40, price: 4200 },
      { label: "50g", grams: 50, price: 4999 },
    ],
    specs: [
      { label: "Product", value: "Tumburuk Herbal Sip" },
      { label: "Origin", value: "Gilgit Baltistan, Pakistan" },
      { label: "Packing", value: "Premium kraft pouch" },
      { label: "Botanical name", value: "Thymus linearis (pack par likha hai)" },
      { label: "Best Before", value: "Sep 2028 (50g pack)" },
      { label: "Sizes", value: "10g, 20g, 30g, 40g, 50g" },
      { label: "Delivery", value: "All Pakistan, Cash on Delivery available" },
    ],
    usage: [
      "1 teaspoon dried Tumburuk garam pani mein dhak kar 2-5 minute bhigoyein.",
      "Chhan kar piyein, chahein to shehed ya lemon mila lein.",
      "Pregnant ya breast feeding ki surat mein peene se pehle doctor se mashwara karein, ye pack par bhi likha hai.",
    ],
    storage: "Thandi aur khushk jagah par rakhein, pack ko achi tarah seal karke rakhein taake khushbu barqarar rahe.",
    seoTitle: "Tumburuk Herbal Sip Price in Pakistan | Gangche Gold",
    seoDescription:
      "Buy Gangche Gold Tumburuk Herbal Sip online in Pakistan. 10g Rs 1,200 se 50g Rs 4,999 tak, Gilgit Baltistan ki traditional pahari booti, Cash on Delivery.",
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
