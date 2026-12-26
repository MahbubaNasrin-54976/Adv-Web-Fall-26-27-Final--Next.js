export default function ProductDescription({ description }: { description: string | null }) {
  return <p className="text-zinc-600 dark:text-zinc-300">{description || "No description"}</p>;
}
