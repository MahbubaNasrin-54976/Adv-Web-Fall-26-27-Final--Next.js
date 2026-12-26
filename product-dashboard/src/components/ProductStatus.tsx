export default function ProductStatus({ isActive }: { isActive: boolean }) {
  return (
    <span className={isActive ? "rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200" : "rounded-full bg-zinc-200 px-2.5 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200"}>
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}
