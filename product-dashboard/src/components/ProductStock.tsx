export default function ProductStock({ stock }: { stock: number }) {
  return <span className="text-zinc-700 dark:text-zinc-200">Stock: {stock}{stock < 10 && <span className="ml-2 rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-900/60 dark:text-amber-100" aria-label="Low stock">Low stock</span>}</span>;
}
