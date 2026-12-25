import type { ReactNode } from "react";

export default function InfoPage({ title, eyebrow, children }: { title: string; eyebrow?: string; children: ReactNode }) {
  return (
    <main className="wrap py-12" style={{ maxWidth: 860 }}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">{title}</h1>
      <div className="gold-line my-5" />
      <div className="prose">{children}</div>
    </main>
  );
}
