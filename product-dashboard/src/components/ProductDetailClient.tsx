"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/types/product";
import { getApiErrorMessage, getProduct, toggleProduct, updateProductPriceStock } from "@/lib/products-api";
import ProductCategory from "./ProductCategory";
import ProductDescription from "./ProductDescription";
import PriceStockForm from "./PriceStockForm";
import ProductPrice from "./ProductPrice";
import ProductStatus from "./ProductStatus";
import ProductStock from "./ProductStock";

export default function ProductDetailClient({ initialProduct }: { initialProduct: Product }) {
  const [product, setProduct] = useState(initialProduct);
  const [error, setError] = useState("");

  async function handleToggle() {
    setError("");
    try {
      await toggleProduct(product.id);
      setProduct((current) => ({ ...current, isActive: !current.isActive }));
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    }
  }

  async function handlePriceStock(price: number, stock: number) {
    setError("");
    await updateProductPriceStock(product.id, price, stock);
    const updated = await getProduct(product.id);
    setProduct(updated);
  }

  return (
    <main className="mx-auto grid w-full max-w-3xl flex-1 gap-6 px-4 py-10">
      <Link className="font-semibold text-blue-700 hover:underline" href="/products">Back to products</Link>
      {error && <p className="rounded-lg border border-red-300 bg-red-50 p-3 text-red-800" role="alert">{error}</p>}
      <article className="grid gap-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4"><h1 className="text-3xl font-bold text-zinc-950">{product.name}</h1><ProductStatus isActive={product.isActive} /></div>
        <ProductCategory category={product.category} />
        <ProductPrice price={product.price} />
        <ProductStock stock={product.stock} />
        <ProductDescription description={product.description} />
        <p className="text-sm text-zinc-500">Created {product.createdAt} - Updated {product.updatedAt}</p>
        <div className="flex flex-wrap gap-3">
          <button className="rounded-lg border px-4 py-2 font-semibold hover:bg-zinc-50" onClick={handleToggle} type="button">Toggle active</button>
          <Link className="rounded-lg border px-4 py-2 font-semibold hover:bg-zinc-50" href={`/products/${product.id}/edit`}>Edit</Link>
        </div>
      </article>
      <PriceStockForm onSubmit={handlePriceStock} price={product.price} stock={product.stock} />
    </main>
  );
}
