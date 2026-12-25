import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
export const metadata: Metadata = { title: "Our Origin", description: "Gangche Gold ki kahani, Gilgit Baltistan ke paharon se Shilajit aur Tumburuk.", alternates: { canonical: "/origin" } };
export default function Page() {
  return (
    <InfoPage title="Our Origin" eyebrow="From the Mountains">
      <p>Gilgit Baltistan ki buland wadiyan, barf se dhakay pahar aur saaf hawa, yehi Gangche Gold ki asal pehchan hai. Tagline bhi yehi hai: <strong>From the Mountains of Gilgit Baltistan</strong>.</p>
      <p><strong>Shilajit</strong> in paharon ki chatano se hasil honay wala traditional product hai jise wahan ke log arsay se istemal karte aaye hain. <strong>Tumburuk</strong> wahan ki pahari jadi booti hai jo garam herbal sip ke tor par pi jati hai, khaas tor par sardiyon ki shaamon mein.</p>
      <p>Hamara kaam sirf itna hai ke ye dono products saaf packing, durust wazan aur munasib price ke saath Pakistan bhar ke gharon tak pohanchain. Is se zyada daway hum nahi karte, aur yehi hamari saakh hai.</p>
    </InfoPage>
  );
}
