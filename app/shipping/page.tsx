import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
export const metadata: Metadata = { title: "Shipping Policy", description: "Gangche Gold shipping policy, all Pakistan delivery, Cash on Delivery, delivery charges WhatsApp par confirm.", alternates: { canonical: "/shipping" } };
export default function Page() {
  return (
    <InfoPage title="Shipping Policy" eyebrow="Policies">
      <p>Gangche Gold <strong>all Pakistan</strong> delivery karta hai, Cash on Delivery ke saath.</p>
      <h2>Delivery charges aur time</h2>
      <p>Delivery charges aur estimated time aap ke sheher aur courier par depend karte hain. Order place karne ke baad WhatsApp par confirmation ke waqt exact charges aur time bata diya jata hai. Jab tak aap confirm na karein, parcel dispatch nahi hota, is liye koi surprise charges nahi aate.</p>
      <h2>Order confirmation</h2>
      <p>Website par order place karne ke baad confirmation page se WhatsApp message bhejna zaroori hai. Us ke baghair order pending rehta hai.</p>
      <h2>Address ki durustgi</h2>
      <p>Poora address, sahi mobile number aur sheher lazmi likhein. Ghalat address ki wajah se parcel wapas aaye to dobara delivery ke charges customer ko dene par sakte hain.</p>
    </InfoPage>
  );
}
