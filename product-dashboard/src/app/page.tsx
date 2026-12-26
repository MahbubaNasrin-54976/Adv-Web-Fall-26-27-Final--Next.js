import Link from "next/link";
import StatCard from "@/components/StatCard";
import { getApiErrorMessage, getProducts } from "@/lib/products-api";
import type { Product } from "@/types/product";

export const dynamic = "force-dynamic";

export default async function Home() {
  let products: Product[] = [];
  let errorMessage = "";
  try {
    products = await getProducts();
  } catch (error) {
    errorMessage = getApiErrorMessage(error);
  }
  const activeProducts = products.filter((product) => product.isActive).length;
  const totalStock = products.reduce((total, product) => total + Number(product.stock || 0), 0);
  return <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="font-semibold text-blue-700">Product inventory</p><h1 className="mt-2 text-4xl font-bold tracking-tight text-zinc-950">Inventory overview</h1><p className="mt-3 max-w-2xl text-zinc-600">Manage products, keep stock visible, and review active inventory in one place.</p></div><Link className="rounded-lg bg-blue-700 px-4 py-2.5 font-semibold text-white hover:bg-blue-800" href="/products">Browse products</Link></div>{errorMessage ? <p className="mt-4 rounded-lg border border-red-300 bg-red-50 p-4 text-red-800" role="alert">{errorMessage}</p> : <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><StatCard label="Total products" value={products.length} /><StatCard label="Active products" value={activeProducts} /><StatCard label="Total stock" value={totalStock} /></div>}</main>;
}
