import ClientRenderedProducts from "@/components/ClientRenderedProducts";
import RenderInfo from "@/components/RenderInfo";
export default function CsrPage() { return <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10"><h1 className="mb-5 text-3xl font-bold text-zinc-950 dark:text-white">Client-side rendering</h1><RenderInfo mode="CSR · data request runs in the browser" renderedAt="Client timestamp appears after loading" /><ClientRenderedProducts /></main>; }
