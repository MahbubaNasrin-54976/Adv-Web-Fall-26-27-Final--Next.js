"use client";

import Link from "next/link";
import type { Product } from "../types/product";
import Button from "./Button";
import ProductCategory from "./ProductCategory";
import ProductDescription from "./ProductDescription";
import ProductPrice from "./ProductPrice";
import ProductStatus from "./ProductStatus";
import ProductStock from "./ProductStock";

type ProductCardProps = {
  product: Product;
  onToggle?: (productId: string) => void;
  onDelete?: (productId: string) => void;
};

export default function ProductCard({ product, onToggle, onDelete }: ProductCardProps) {
  return (
    <article className={`flex h-full flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900 ${product.isActive ? "" : "opacity-60"}`}>
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">{product.name}</h2>
        <ProductStatus isActive={product.isActive} />
      </div>
      <ProductCategory category={product.category} />
      <ProductPrice price={product.price} />
      <ProductStock stock={product.stock} />
      <ProductDescription description={product.description} />
      <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-700">
        <Link className="rounded-lg px-3 py-2 font-semibold text-blue-700 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-zinc-800" href={`/products/${product.id}`}>View details</Link>
        {onToggle && <Button className="px-3 py-2" onClick={() => onToggle(product.id)} variant="secondary" type="button">Toggle active</Button>}
        {onDelete && <Button className="px-3 py-2" onClick={() => onDelete(product.id)} variant="danger" type="button">Delete</Button>}
      </div>
    </article>
  );
}
