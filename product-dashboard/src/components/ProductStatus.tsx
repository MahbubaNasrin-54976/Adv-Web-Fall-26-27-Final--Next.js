export default function ProductStatus({ isActive }: { isActive: boolean }) {
  return (
    <span className={isActive ? "rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800" : "rounded-full bg-zinc-200 px-2.5 py-1 text-xs font-semibold text-zinc-700"}>
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}
