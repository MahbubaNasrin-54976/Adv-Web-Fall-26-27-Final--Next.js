import { notFound } from "next/navigation";
import EditProductClient from "@/components/EditProductClient";
import { getApiErrorMessage, getProduct, isApiNotFound } from "@/lib/products-api";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let product;
  let errorMessage = "";
  try {
    product = await getProduct(id);
  } catch (error) {
    if (isApiNotFound(error)) notFound();
    errorMessage = getApiErrorMessage(error);
  }
  return product ? <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10"><h1 className="mb-6 text-3xl font-bold text-zinc-950">Edit product</h1><EditProductClient product={product} /></main> : <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10"><p className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800" role="alert">{errorMessage}</p></main>;
}
