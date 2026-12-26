import axios from "axios";
import type { Product, ProductInput, ProductUpdateInput } from "../types/product";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000",
  headers: { Accept: "application/json" },
});

function unwrapCollection(payload: unknown): Product[] {
  if (Array.isArray(payload)) return payload as Product[];
  if (payload && typeof payload === "object") {
    const record = payload as Record<string, unknown>;
    for (const value of [record.data, record.products, record.items]) {
      if (Array.isArray(value)) return value as Product[];
      if (value && typeof value === "object") {
        const nested = value as Record<string, unknown>;
        for (const nestedValue of [nested.data, nested.products, nested.items]) {
          if (Array.isArray(nestedValue)) return nestedValue as Product[];
        }
      }
    }
  }
  return [];
}

function unwrapProduct(payload: unknown): Product {
  if (payload && typeof payload === "object") {
    const record = payload as Record<string, unknown>;
    if ("data" in record) return unwrapProduct(record.data);
    if ("product" in record) return unwrapProduct(record.product);
    return payload as Product;
  }
  throw new Error("The API returned an invalid product.");
}

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const responseData = error.response?.data as { message?: unknown } | undefined;
    const message = responseData?.message;
    if (Array.isArray(message)) return message.map(String).join(" ");
    if (typeof message === "string") return message;
    if (error.response?.status === 404) return "The requested product was not found.";
    if (!error.response) return "Could not reach the product API.";
    return error.message;
  }
  return error instanceof Error ? error.message : "The request failed.";
}

export function isApiNotFound(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 404;
}

export async function getProducts(): Promise<Product[]> {
  try {
    const response = await api.get<unknown>("/products");
    return unwrapCollection(response.data);
  } catch (error) { throw error; }
}

export async function getProduct(id: string): Promise<Product> {
  try {
    const response = await api.get<unknown>(`/products/${encodeURIComponent(id)}`);
    return unwrapProduct(response.data);
  } catch (error) { throw error; }
}

export async function searchProducts(keyword: string): Promise<Product[]> {
  try {
    const response = await api.get<unknown>("/products/search", { params: { keyword } });
    return unwrapCollection(response.data);
  } catch (error) { throw error; }
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  try {
    const response = await api.get<unknown>(`/products/category/${encodeURIComponent(category)}`);
    return unwrapCollection(response.data);
  } catch (error) { throw error; }
}

export async function createProduct(input: ProductInput): Promise<Product> {
  try {
    const response = await api.post<unknown>("/products", input);
    return unwrapProduct(response.data);
  } catch (error) { throw error; }
}

export async function updateProduct(id: string, input: ProductUpdateInput): Promise<Product> {
  try {
    const response = await api.put<unknown>(`/products/${encodeURIComponent(id)}`, input);
    return unwrapProduct(response.data);
  } catch (error) { throw error; }
}

export async function updateProductPriceStock(id: string, price: number, stock: number): Promise<void> {
  try {
    await api.patch(`/products/${encodeURIComponent(id)}`, { price, stock });
  } catch (error) { throw error; }
}

export async function toggleProduct(id: string): Promise<void> {
  try {
    await api.patch(`/products/${encodeURIComponent(id)}/toggle`);
  } catch (error) { throw error; }
}

export async function deleteProduct(id: string): Promise<void> {
  try {
    await api.delete(`/products/${encodeURIComponent(id)}`);
  } catch (error) { throw error; }
}
