import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
export const metadata: Metadata = { title: "About Us", description: "Gangche Gold ke baare mein, Gilgit Baltistan se Shilajit aur Tumburuk ka premium brand.", alternates: { canonical: "/about" } };
export default function Page() {
  return (
    <InfoPage title="About Us" eyebrow="Gangche Gold">
      <p>Gangche Gold ek Pakistani herbal brand hai jo Gilgit Baltistan ke paharon se do traditional products aap tak pohanchata hai: <strong>Himalayan Shilajit</strong> aur <strong>Tumburuk Herbal Sip</strong>.</p>
      <p>Hum ne jaan boojh kar sirf do products rakhe hain. Catalogue bara karne ke bajaye har pack ki packing, safai aur customer tak sahi salamat delivery par tawajjo dete hain.</p>
      <h2>Hamara usool</h2>
      <p>Transparent prices, koi hidden charges nahi, koi fake review nahi, koi jhooti certification ya medical dawa nahi. Jo product hai, wohi likha hai. Order Cash on Delivery par all Pakistan bheja jata hai aur har order WhatsApp par confirm hota hai taake customer ko delivery charges aur time pehle se maloom ho.</p>
      <h2>Rabta</h2>
      <p>WhatsApp: <strong>0340 5169129</strong>. Sawal, order ya mashwara, hum khud jawab dete hain.</p>
    </InfoPage>
  );
}
