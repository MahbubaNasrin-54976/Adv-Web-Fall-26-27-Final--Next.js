"use client";

import { useState, type FormEvent } from "react";
import type { Product, ProductInput } from "@/types/product";
import { getApiErrorMessage } from "@/lib/products-api";

type ProductFormProps = {
  initialProduct?: Product;
  submitLabel: string;
  onSubmit: (input: ProductInput) => Promise<void>;
};

export default function ProductForm({ initialProduct, submitLabel, onSubmit }: ProductFormProps) {
  const [name, setName] = useState(initialProduct?.name ?? "");
  const [description, setDescription] = useState(initialProduct?.description ?? "");
  const [price, setPrice] = useState(String(initialProduct?.price ?? ""));
  const [stock, setStock] = useState(initialProduct ? String(initialProduct.stock) : "");
  const [category, setCategory] = useState(initialProduct?.category ?? "");
  const [isActive, setIsActive] = useState(initialProduct?.isActive ?? true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    const input: ProductInput = {
      name: name.trim(),
      price: Number(price),
      category: category.trim(),
      isActive,
      ...(description.trim() ? { description: description.trim() } : {}),
      ...(stock.trim() ? { stock: Number(stock) } : {}),
    };
    try {
      await onSubmit(input);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  }

  const fieldClass = "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500";
  return (
    <form className="grid gap-4" onSubmit={submit}>
      {error && <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-red-800" role="alert">{error}</div>}
      <label className="grid gap-1 text-sm font-medium text-zinc-800">Name<input className={fieldClass} onChange={(event) => setName(event.target.value)} required value={name} /></label>
      <label className="grid gap-1 text-sm font-medium text-zinc-800">Description (optional)<textarea className={fieldClass} onChange={(event) => setDescription(event.target.value)} rows={3} value={description} /></label>
      <label className="grid gap-1 text-sm font-medium text-zinc-800">Price<input className={fieldClass} min="0" onChange={(event) => setPrice(event.target.value)} required step="0.01" type="number" value={price} /></label>
      <label className="grid gap-1 text-sm font-medium text-zinc-800">Stock (optional)<input className={fieldClass} min="0" onChange={(event) => setStock(event.target.value)} step="1" type="number" value={stock} /></label>
      <label className="grid gap-1 text-sm font-medium text-zinc-800">Category<input className={fieldClass} onChange={(event) => setCategory(event.target.value)} required value={category} /></label>
      <label className="flex items-center gap-2 text-sm font-medium text-zinc-800"><input checked={isActive} onChange={(event) => setIsActive(event.target.checked)} type="checkbox" />Active</label>
      <button className="w-fit rounded-lg bg-blue-700 px-4 py-2.5 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50" disabled={saving} type="submit">{saving ? "Saving..." : submitLabel}</button>
    </form>
  );
}
