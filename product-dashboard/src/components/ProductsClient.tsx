"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import { deleteProduct, getApiErrorMessage, getProducts, searchProducts, toggleProduct } from "@/lib/products-api";
import type { Product } from "@/types/product";

function ProductSkeleton() {
  return <div aria-hidden="true" className="h-64 animate-pulse rounded-xl border border-zinc-200 bg-zinc-100" />;
}

export default function ProductsClient() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadProducts = useCallback(async (search = "") => {
    setLoading(true);
    setError("");
    try {
      const result = search.trim() ? await searchProducts(search.trim()) : await getProducts();
      setProducts([...result].sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getProducts().then((result) => {
      if (active) setProducts([...result].sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    }).catch((requestError: unknown) => {
      if (active) setError(getApiErrorMessage(requestError));
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const categories = useMemo(() => [...new Set(products.map((product) => product.category))].filter(Boolean), [products]);

  async function handleToggle(id: string) {
    setError("");
    try {
      await toggleProduct(id);
      setProducts((current) => current.map((product) => product.id === id ? { ...product, isActive: !product.isActive } : product));
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this product?")) return;
    setDeletingId(id);
    setError("");
    try {
      await deleteProduct(id);
      setProducts((current) => current.filter((product) => product.id !== id));
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-3xl font-bold tracking-tight text-zinc-950">Products</h1><p className="mt-2 text-zinc-600">Search and manage the product inventory.</p></div>
        <Link className="rounded-lg bg-blue-700 px-4 py-2.5 font-semibold text-white hover:bg-blue-800" href="/products/new">Add Product</Link>
      </div>
      <form className="mb-4 flex flex-wrap gap-2" onSubmit={(event) => { event.preventDefault(); void loadProducts(keyword); }}>
        <label className="sr-only" htmlFor="product-search">Search products</label>
        <input className="min-w-56 flex-1 rounded-lg border border-zinc-300 px-3 py-2" id="product-search" onChange={(event) => setKeyword(event.target.value)} placeholder="Search products" value={keyword} />
        <button className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800" type="submit">Search</button>
        {keyword && <button className="rounded-lg border px-4 py-2 hover:bg-zinc-50" onClick={() => { setKeyword(""); void loadProducts(); }} type="button">Clear</button>}
      </form>
      {categories.length > 0 && <div className="mb-6 flex flex-wrap gap-2">{categories.map((category) => <Link className="rounded-full border px-3 py-1.5 text-sm hover:bg-zinc-50" href={`/products/category/${encodeURIComponent(category)}`} key={category}>{category}</Link>)}</div>}
      {error && <p className="mb-5 rounded-lg border border-red-300 bg-red-50 p-3 text-red-800" role="alert">{error}</p>}
      {loading ? (
        <div aria-label="Loading products" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }, (_, index) => <ProductSkeleton key={index} />)}</div>
      ) : products.length === 0 ? (
        <p className="rounded-lg border border-zinc-200 bg-white p-6 text-zinc-600">No products yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => <div className={deletingId === product.id ? "pointer-events-none opacity-50" : ""} key={product.id}><ProductCard onDelete={handleDelete} onToggle={handleToggle} product={product} /></div>)}
        </div>
      )}
    </div>
  );
}
