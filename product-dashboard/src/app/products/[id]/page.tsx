import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCategory from "@/components/ProductCategory";
import ProductDescription from "@/components/ProductDescription";
import ProductPrice from "@/components/ProductPrice";
import ProductStatus from "@/components/ProductStatus";
import ProductStock from "@/components/ProductStock";
import { products } from "@/data/products";

export default async function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) notFound();
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
      <Link className="font-semibold text-blue-700 hover:underline" href="/products">Back to products</Link>
      <article className="mt-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4"><h1 className="text-3xl font-bold text-zinc-950">{product.name}</h1><ProductStatus isActive={product.isActive} /></div>
        <div className="mt-6 grid gap-4">
          <ProductCategory category={product.category} /><ProductPrice price={product.price} /><ProductStock stock={product.stock} /><ProductDescription description={product.description} />
          <p className="text-sm text-zinc-500">Created {product.createdAt} - Updated {product.updatedAt}</p>
        </div>
      </article>
    </main>
  );
}
