import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center px-4 py-16">
      <p className="font-semibold text-blue-700">404</p>
      <h1 className="mt-2 text-3xl font-bold text-zinc-950">Product not found</h1>
      <p className="mt-3 text-zinc-600">The requested product is not in this inventory.</p>
      <Link className="mt-6 rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800" href="/products">Back to products</Link>
    </main>
  );
}
