import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { FAQS } from "@/lib/faqs";
export const metadata: Metadata = { title: "FAQ", description: "Gangche Gold Shilajit aur Tumburuk ke prices, COD, delivery aur order ke baare mein aksar poochay janay walay sawal.", alternates: { canonical: "/faq" } };
export default function Page() {
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <InfoPage title="Aksar Poochay Janay Walay Sawal" eyebrow="FAQ">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="flex flex-col gap-3">
        {FAQS.map((f) => (
          <details key={f.q} className="faq"><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
      </div>
    </InfoPage>
  );
}
