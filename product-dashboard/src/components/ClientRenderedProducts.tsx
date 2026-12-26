"use client";
import { useEffect, useState } from "react";
import type { Product } from "@/types/product";
import { getApiErrorMessage, getProducts } from "@/lib/products-api";
export default function ClientRenderedProducts() {
  const [products, setProducts] = useState<Product[]>([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(""); const [renderedAt, setRenderedAt] = useState("");
  useEffect(() => { let active = true; getProducts().then((items) => { if (active) { setProducts(items); setRenderedAt(new Date().toLocaleString()); } }).catch((reason: unknown) => { if (active) setError(getApiErrorMessage(reason)); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, []);
  return <section><p className="mb-4 rounded-lg bg-blue-50 p-3 text-sm dark:bg-blue-950">Rendered in the browser at: {renderedAt || "Waiting for browser render…"}</p>{loading ? <p aria-live="polite">Loading products…</p> : error ? <p className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800" role="alert">{error}</p> : products.length ? <ul className="list-inside list-disc space-y-2">{products.map((product) => <li key={product.id}>{product.name}</li>)}</ul> : <p>No products found.</p>}</section>;
}
