import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
export const metadata: Metadata = { title: "Return Policy", description: "Gangche Gold return aur refund policy, kharab ya ghalat product ki surat mein replacement.", alternates: { canonical: "/returns" } };
export default function Page() {
  return (
    <InfoPage title="Return Policy" eyebrow="Policies">
      <p>Hum chahte hain ke aap ko product bilkul sahi salamat milay. Agar aisa na ho to policy saaf hai:</p>
      <h2>Kharab ya ghalat product</h2>
      <p>Delivery ke <strong>48 ghanton</strong> ke andar WhatsApp 0340 5169129 par parcel ki photo ke saath rabta karein. Packing damage, toota hua jar ya ghalat product/size bheja gaya ho to replacement bheja jayega ya payment wapas ki jayegi, jo aap ke liye asaan ho.</p>
      <h2>Khula hua product</h2>
      <p>Herbal products ki nature ki wajah se khula aur istemal shuda pack wapas nahi liya ja sakta, siwaye is ke ke product mein asal kharabi ho. Aisi surat mein bhi pehle WhatsApp par baat karein, hum masla hal karne ki poori koshish karenge.</p>
      <h2>Refund ka tareeqa</h2>
      <p>Approved refund bank transfer ya mobile wallet ke zariye bheja jata hai. COD orders mein product wapas milne ke baad refund process hota hai.</p>
    </InfoPage>
  );
}
