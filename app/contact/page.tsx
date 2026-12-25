import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { SITE, waLink } from "@/lib/config";
export const metadata: Metadata = { title: "Contact Us", description: "Gangche Gold se rabta karein, WhatsApp 0340 5169129, order aur maloomat ke liye.", alternates: { canonical: "/contact" } };
export default function Page() {
  return (
    <InfoPage title="Contact Us" eyebrow="Rabta Karein">
      <p>Sawal ho, order karna ho ya product ke baare mein maloomat chahiye hon, sab se tez tareeqa WhatsApp hai. Hum khud jawab dete hain.</p>
      <p><strong>WhatsApp:</strong> {SITE.whatsappDisplay}</p>
      <p><strong>Delivery:</strong> All Pakistan, Cash on Delivery</p>
      <p><strong>Origin:</strong> Gilgit Baltistan, Pakistan</p>
      <p style={{ marginTop: 24 }}>
        <a className="btn btn-wa" target="_blank" rel="noreferrer" href={waLink("Assalam-o-Alaikum! Gangche Gold products ki maloomat chahiye.")}>WhatsApp par Message Karein</a>
      </p>
    </InfoPage>
  );
}
