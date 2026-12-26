import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import { getApiErrorMessage, getProduct, isApiNotFound } from "@/lib/products-api";

export const dynamic = "force-dynamic";

export default async function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let product;
  let errorMessage = "";
  try {
    product = await getProduct(id);
  } catch (error) {
    if (isApiNotFound(error)) notFound();
    errorMessage = getApiErrorMessage(error);
  }
  return product ? <ProductDetailClient initialProduct={product} /> : <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10"><p className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800" role="alert">{errorMessage}</p></main>;
}
