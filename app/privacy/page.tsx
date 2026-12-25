import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
export const metadata: Metadata = { title: "Privacy Policy", description: "Gangche Gold privacy policy, customer data sirf order delivery ke liye istemal hota hai.", alternates: { canonical: "/privacy" } };
export default function Page() {
  return (
    <InfoPage title="Privacy Policy" eyebrow="Policies">
      <p>Aap ka data aap ki amanat hai. Gangche Gold sirf wohi maloomat leta hai jo order delivery ke liye zaroori hai: naam, mobile number, address aur sheher.</p>
      <h2>Data ka istemal</h2>
      <p>Ye maloomat sirf order confirm karne, parcel bhejne aur delivery ke baad rabte ke liye istemal hoti hai. Hum aap ka number ya address kisi third party ko marketing ke liye nahi bechte aur na dete hain. Courier company ko sirf delivery ke liye zaroori detail di jati hai.</p>
      <h2>WhatsApp rabta</h2>
      <p>Order ke baad hum WhatsApp par sirf order se mutaliq message bhejte hain. Promotional messages sirf aap ki ijazat se bheje jayenge.</p>
      <h2>Apna data delete karwana</h2>
      <p>Apni maloomat delete karwane ke liye WhatsApp 0340 5169129 par message karein, hum apne record se hata denge.</p>
    </InfoPage>
  );
}
