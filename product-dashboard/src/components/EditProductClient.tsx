"use client";

import { useRouter } from "next/navigation";
import ProductForm from "./ProductForm";
import { updateProduct } from "@/lib/products-api";
import type { Product, ProductUpdateInput } from "@/types/product";

export default function EditProductClient({ product }: { product: Product }) {
  const router = useRouter();
  return (
    <ProductForm
      initialProduct={product}
      onSubmit={async (input) => {
        const update: ProductUpdateInput = {
          name: input.name,
          description: input.description,
          price: input.price,
          stock: input.stock ?? product.stock,
          category: input.category,
          isActive: input.isActive,
        };
        await updateProduct(product.id, update);
        router.push(`/products/${product.id}`);
        router.refresh();
      }}
      submitLabel="Save changes"
    />
  );
}
