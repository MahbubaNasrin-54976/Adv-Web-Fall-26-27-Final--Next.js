import CategoryProducts from "@/components/CategoryProducts";
import { getApiErrorMessage, getProductsByCategory } from "@/lib/products-api";

export const dynamic = "force-dynamic";

export default async function ProductCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const decodedCategory = category;
  let products;
  let errorMessage = "";
  try {
    products = await getProductsByCategory(decodedCategory);
  } catch (error) {
    errorMessage = getApiErrorMessage(error);
  }
  return products ? <CategoryProducts category={decodedCategory} products={products} /> : <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10"><p className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800" role="alert">{errorMessage}</p></main>;
}
