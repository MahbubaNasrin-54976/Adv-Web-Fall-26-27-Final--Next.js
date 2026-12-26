export default function RenderInfo({ mode, renderedAt }: { mode: string; renderedAt: string }) {
  return <p className="mb-5 rounded-lg bg-blue-50 p-3 text-sm text-blue-950 dark:bg-blue-950 dark:text-blue-100"><strong>Rendering:</strong> {mode}<span className="mx-2" aria-hidden="true">·</span><strong>Rendered at:</strong> <time>{renderedAt}</time></p>;
}
