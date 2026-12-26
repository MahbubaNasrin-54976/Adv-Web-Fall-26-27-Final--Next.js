export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-950">About this project</h1>
      <p className="mt-4 leading-7 text-zinc-700">A product inventory dashboard for browsing products, checking stock, and tracking active items.</p>
      <dl className="mt-8 grid gap-4 rounded-xl border border-zinc-200 bg-white p-6 sm:grid-cols-2">
        <div><dt className="text-sm text-zinc-500">Student name</dt><dd className="mt-1 font-semibold text-zinc-900">Mahbuba Nasrin</dd></div>
        <div><dt className="text-sm text-zinc-500">Student ID</dt><dd className="mt-1 font-semibold text-zinc-900">23-54976-3</dd></div>
      </dl>
    </main>
  );
}
