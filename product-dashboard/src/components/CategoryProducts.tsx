import Link from "next/link";
import ProductCard from "./ProductCard";
import type { Product } from "@/types/product";

export default function CategoryProducts({ category, products }: { category: string; products: Product[] }) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
      <Link className="font-semibold text-blue-700 hover:underline" href="/products">Back to products</Link>
      <h1 className="mb-6 mt-4 text-3xl font-bold text-zinc-950">{category}</h1>
      {products.length === 0
        ? <p className="rounded-lg border bg-white p-6 text-zinc-600">No products yet.</p>
        : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>}
    </main>
  );
}
