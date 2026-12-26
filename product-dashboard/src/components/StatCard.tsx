export default function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <p className="text-sm text-zinc-600 dark:text-zinc-300">{label}</p>
      <p className="mt-2 text-3xl font-bold text-zinc-900 dark:text-white">{value.toLocaleString()}</p>
    </section>
  );
}
