import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";
import { FAQS } from "@/lib/faqs";
import { waLink } from "@/lib/config";

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section style={{ background: "#101010", color: "#f7f3e9" }}>
        <div className="wrap grid lg:grid-cols-2 gap-10 items-center py-14">
          <div>
            <p className="eyebrow" style={{ color: "#d5a735" }}>Gangche Gold · Gilgit Baltistan</p>
            <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mt-3">
              Nature&apos;s Heritage.<br />
              <span style={{ color: "#d5a735" }}>Mountain&apos;s Finest.</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: "#d8d0b8" }}>
              Discover the traditional herbal treasures of Gilgit-Baltistan with Gangche Gold. Sirf do products,
              Himalayan Shilajit aur Tumburuk Herbal Sip, transparent prices aur premium packing ke saath.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Link href="/shop" className="btn btn-gold">Explore Products</Link>
              <Link href="/origin" className="btn btn-outline">Discover Our Story</Link>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-7 text-sm font-semibold" style={{ color: "#cfc7ae" }}>
              <span>✓ Cash on Delivery</span>
              <span>✓ All Pakistan Delivery</span>
              <span>✓ WhatsApp Order</span>
            </div>
          </div>
          <div className="relative overflow-hidden" style={{ borderRadius: 24, border: "1px solid #3a3220", aspectRatio: "3/2" }}>
            <Image src="/images/gangche-hero.jpg" alt="Gangche Gold Shilajit box, jar aur Tumburuk pouch paharon ke saamne" fill priority sizes="(max-width:1024px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="wrap py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Paharon se seedha", "Dono products Gilgit Baltistan se, koi darmiyani kahani nahi."],
            ["Transparent prices", "Har size ki price website par saaf likhi hai, hidden charges nahi."],
            ["Cash on Delivery", "Pehle product haath mein, phir payment. All Pakistan."],
            ["Koi jhoota dawa nahi", "Na fake reviews, na jhooti certification, na medical daway."],
          ].map(([t, d]) => (
            <div key={t} className="card p-5">
              <p className="text-2xl" style={{ color: "#d5a735" }} aria-hidden>▲</p>
              <h2 className="text-xl font-bold mt-1">{t}</h2>
              <p className="text-sm mt-1 leading-relaxed" style={{ color: "#55503f" }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="wrap py-6">
        <p className="eyebrow text-center">Our Products</p>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-center mt-2">Sirf Do Products, Poori Tawajjo</h2>
        <div className="gold-line mx-auto my-5" />
        <div className="grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* Story */}
      <section className="mt-16" style={{ background: "#101010", color: "#f7f3e9" }}>
        <div className="wrap grid lg:grid-cols-2 gap-10 items-center py-14">
          <div className="relative overflow-hidden order-2 lg:order-1" style={{ borderRadius: 24, aspectRatio: "1/1" }}>
            <Image src="/images/tumburuk-pouch-marble.jpg" alt="Gangche Herbal Sip Tumburuk pouch marble background par" fill sizes="(max-width:1024px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow" style={{ color: "#d5a735" }}>Our Origin</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight mt-2">From the Mountains of Gilgit Baltistan</h2>
            <p className="mt-5 leading-relaxed" style={{ color: "#d8d0b8" }}>
              Gangche Gold ka matlab hai paharon ki woh daulat jo wahan ke log naslon se istemal karte aaye hain.
              Shilajit ki kaali sona jaisi pehchan aur Tumburuk ki garam herbal sip, dono ek hi wadiyon se aap ke ghar tak.
            </p>
            <p className="mt-4 leading-relaxed" style={{ color: "#d8d0b8" }}>
              Hum ne catalogue chhota rakha hai taake har pack par tawajjo de sakain. Quality, saaf packing aur
              customer ka trust, yehi hamari pehchan hai.
            </p>
            <Link href="/origin" className="btn btn-gold mt-7">Hamari Kahani Parhein</Link>
          </div>
        </div>
      </section>

      {/* Spotlights */}
      <section className="wrap py-14 grid gap-6 md:grid-cols-2">
        <div className="card p-7">
          <p className="eyebrow">Shilajit Spotlight</p>
          <h2 className="text-3xl font-bold mt-2">The Fuel of Strength</h2>
          <p className="mt-3 leading-relaxed" style={{ color: "#44403a" }}>
            10g Rs 1,300 se shuru, 50g Rs 4,999 tak. Pehli dafa try karna ho to 10g ya 20g, regular routine ke liye 50g sab se behtar value hai.
          </p>
          <Link href="/products/himalayan-shilajit" className="btn btn-dark mt-5">Shilajit Order Karein</Link>
        </div>
        <div className="card p-7">
          <p className="eyebrow">Tumburuk Spotlight</p>
          <h2 className="text-3xl font-bold mt-2">Gangche Herbal Sip</h2>
          <p className="mt-3 leading-relaxed" style={{ color: "#44403a" }}>
            10g Rs 1,200 se shuru, 50g Rs 4,999 tak. Thandi shaam mein garam herbal sip, Gilgit Baltistan ki traditional pehchan ke saath.
          </p>
          <Link href="/products/tumburuk-herbal-sip" className="btn btn-dark mt-5">Tumburuk Order Karein</Link>
        </div>
      </section>

      {/* How to Use */}
      <section className="wrap pb-14">
        <p className="eyebrow text-center">How to Use</p>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-center mt-2">Istemaal Ka Sahi Tareeqa</h2>
        <div className="gold-line mx-auto my-5" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card overflow-hidden">
            <div style={{ position: "relative", aspectRatio: "3 / 2" }}>
              <Image src="/images/how-to-use-shilajit.jpg" alt="How to Use Shilajit, chaar steps ke saath" fill sizes="(max-width:768px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            </div>
            <div className="p-7">
              <p className="eyebrow">How to Use Shilajit</p>
              <h3 className="text-2xl font-bold mt-2">Small Dose. Big Difference.</h3>
              <ol className="mt-4 flex flex-col gap-2 leading-relaxed" style={{ color: "#44403a", paddingLeft: 20 }}>
                <li>Matar ke daane jitni chhoti miqdar lein, zyada lene ki zaroorat nahi.</li>
                <li>Garam paani ya garam doodh mein gholein.</li>
                <li>Achi tarah mix karein aur aaram se piyen.</li>
                <li>Din mein sirf ek dafa, rozana ek hi waqt par lein.</li>
              </ol>
              <p className="mt-4 leading-relaxed" style={{ color: "#44403a" }}>
                <strong>Hamari tajweez:</strong> doodh ke saath taste zyada behtar aur naram lagta hai, paani ke saath bhi bilkul theek hai. Raat ko khane ke baad, sone se pehle lena routine ke liye sab se asaan waqt hai. Lene ke baad foran thanda paani peene se parhez karein, garam mashroob hi kafi hai.
              </p>
              <Link href="/products/himalayan-shilajit" className="btn btn-dark mt-5">Shilajit Order Karein</Link>
            </div>
          </div>
          <div className="card overflow-hidden">
            <div style={{ position: "relative", aspectRatio: "3 / 2" }}>
              <Image src="/images/how-to-use-tumburuk.jpg" alt="How to Use Tumburuk, chaar steps ke saath" fill sizes="(max-width:768px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            </div>
            <div className="p-7">
              <p className="eyebrow">How to Use Tumburuk</p>
              <h3 className="text-2xl font-bold mt-2">Garam Herbal Sip, Sahi Tareeqay Se</h3>
              <ol className="mt-4 flex flex-col gap-2 leading-relaxed" style={{ color: "#44403a", paddingLeft: 20 }}>
                <li>Ek cup garam paani mein 1 chai ka chamach khushk Tumburuk daalein.</li>
                <li>Dhak kar 2 se 5 minute rehne dein.</li>
                <li>Chaan lein, chahein to shehad ya lemon mila lein.</li>
                <li>Garam garam aaram se piyen.</li>
              </ol>
              <p className="mt-4 leading-relaxed" style={{ color: "#44403a" }}>
                <strong>Hamari tajweez:</strong> raat ko sone se pehle garam sip routine ke liye sab se behtar lagti hai. Zyada dair bhigo kar na rakhein, warna taste karwa ho jata hai. Din mein 1 se 2 cup kafi hain.
              </p>
              <Link href="/products/tumburuk-herbal-sip" className="btn btn-dark mt-5">Tumburuk Order Karein</Link>
            </div>
          </div>
        </div>
        <p className="text-center mt-6" style={{ color: "#6b655a" }}>
          Ye traditional herbal products hain, dawa nahi. Agar aap pregnant hain, baby ko doodh pila rahi hain ya koi dawa le rahe hain, to istemaal se pehle doctor se mashwara karein.
        </p>
      </section>

      {/* FAQ */}
      <section className="wrap pb-6" style={{ maxWidth: 860 }}>
        <p className="eyebrow text-center">FAQ</p>
        <h2 className="text-4xl font-extrabold text-center mt-2">Aksar Poochay Janay Walay Sawal</h2>
        <div className="gold-line mx-auto my-5" />
        <div className="flex flex-col gap-3">
          {FAQS.slice(0, 5).map((f) => (
            <details key={f.q} className="faq">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <p className="text-center mt-5">
          <Link href="/faq" className="font-bold" style={{ color: "#a97f22", textDecoration: "underline" }}>Saaray sawal dekhein →</Link>
        </p>
      </section>

      {/* Final CTA */}
      <section className="wrap py-12">
        <div className="text-center px-6 py-12" style={{ background: "#101010", color: "#f7f3e9", borderRadius: 24 }}>
          <p className="eyebrow" style={{ color: "#d5a735" }}>Choose Health, Choose Gangche Gold</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3">Aaj Hi Order Karein</h2>
          <p className="mt-4" style={{ color: "#d8d0b8" }}>Cash on Delivery all Pakistan. Sawal ho to WhatsApp par pooch lein, jawab hum khud denge.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-7">
            <Link href="/shop" className="btn btn-gold">Shop Now</Link>
            <a href={waLink("Assalam-o-Alaikum! Gangche Gold ka order karna hai.")} target="_blank" rel="noreferrer" className="btn btn-wa">WhatsApp Order</a>
          </div>
        </div>
      </section>
    </main>
  );
}
