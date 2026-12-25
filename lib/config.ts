export const SITE = {
  name: "Gangche Gold",
  tagline: "From the Mountains of Gilgit Baltistan",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://gangche-gold.netlify.app",
  whatsappDisplay: "0340 5169129",
  whatsappIntl: "923405169129",
  // Delivery charges abhi confirm nahi hain, is liye null rakha hai.
  // Admin panel se shipping fee set karne par checkout mein add ho jayegi.
  // Jab tak null hai, website par "delivery charges WhatsApp par confirm honge" likha aayega.
  shippingFeePkr: null as number | null,
  adminPasscode: process.env.NEXT_PUBLIC_ADMIN_PASSCODE || "gangche-admin",
};

export function waLink(message: string) {
  return `https://wa.me/${SITE.whatsappIntl}?text=${encodeURIComponent(message)}`;
}

export function formatPkr(n: number) {
  return `Rs ${n.toLocaleString("en-PK")}`;
}
