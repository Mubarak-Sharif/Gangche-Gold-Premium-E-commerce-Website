import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
export const metadata: Metadata = { title: "Terms and Conditions", description: "Gangche Gold terms and conditions, prices, COD, product istemal ki hidayat.", alternates: { canonical: "/terms" } };
export default function Page() {
  return (
    <InfoPage title="Terms and Conditions" eyebrow="Policies">
      <p>Is website se order karne ka matlab hai ke aap ne ye terms parh li hain.</p>
      <h2>Prices</h2>
      <p>Website par di gayi prices Pakistani Rupees mein hain. Delivery charges sheher ke hisab se alag hain aur order confirmation par WhatsApp par bataye jate hain. Price tabdeeli ki surat mein wohi price lagegi jo order confirm karte waqt tay hui.</p>
      <h2>Payment</h2>
      <p>Cash on Delivery all Pakistan available hai. Online payment jab active hoga to sirf official payment gateway ke zariye hoga, kisi personal account mein payment bhejne ka hum kabhi nahi kehte.</p>
      <h2>Product istemal</h2>
      <p>Shilajit aur Tumburuk traditional herbal products hain, dawa nahi hain. Pack par di gayi hidayat follow karein. Kisi medical condition, pregnancy ya dawa ke istemal ki surat mein pehle apne doctor se mashwara karein.</p>
      <h2>Order cancel</h2>
      <p>Parcel dispatch honay se pehle WhatsApp par message karke order baghair kisi charges ke cancel kiya ja sakta hai.</p>
    </InfoPage>
  );
}
