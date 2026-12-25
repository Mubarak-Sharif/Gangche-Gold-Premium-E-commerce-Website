import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap py-16 text-center">
      <p className="eyebrow">404</p>
      <h1 className="text-5xl font-extrabold mt-2">Ye page nahi mila</h1>
      <p className="mt-4" style={{ color: "#55503f" }}>Lagta hai rasta bhatak gaya hai. Products yahan hain:</p>
      <Link href="/shop" className="btn btn-gold mt-6">Shop Dekhein</Link>
    </main>
  );
}
