"use client";

import { useRouter } from "next/navigation";
import ProductForm from "./ProductForm";
import { createProduct } from "@/lib/products-api";

export default function NewProductClient() {
  const router = useRouter();
  return <ProductForm onSubmit={async (input) => { await createProduct(input); router.push("/products"); router.refresh(); }} submitLabel="Add product" />;
}
