"use client";

import { useState, type FormEvent } from "react";
import { getApiErrorMessage } from "@/lib/products-api";

export default function PriceStockForm({ price, stock, onSubmit }: { price: number | string; stock: number; onSubmit: (price: number, stock: number) => Promise<void> }) {
  const [nextPrice, setNextPrice] = useState(String(price));
  const [nextStock, setNextStock] = useState(String(stock));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await onSubmit(Number(nextPrice), Number(nextStock));
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  }

  const fieldClass = "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";
  return (
    <form className="grid gap-3 rounded-xl border border-zinc-200 bg-white p-4 sm:grid-cols-2" onSubmit={submit}>
      <h2 className="text-lg font-semibold sm:col-span-2">Update price and stock</h2>
      {error && <p className="rounded-lg border border-red-300 bg-red-50 p-3 text-red-800 sm:col-span-2" role="alert">{error}</p>}
      <label className="text-sm font-medium">Price<input className={fieldClass} min="0" onChange={(event) => setNextPrice(event.target.value)} required step="0.01" type="number" value={nextPrice} /></label>
      <label className="text-sm font-medium">Stock<input className={fieldClass} min="0" onChange={(event) => setNextStock(event.target.value)} required step="1" type="number" value={nextStock} /></label>
      <button className="w-fit rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800 disabled:opacity-50 sm:col-span-2" disabled={saving} type="submit">{saving ? "Updating..." : "Update"}</button>
    </form>
  );
}
