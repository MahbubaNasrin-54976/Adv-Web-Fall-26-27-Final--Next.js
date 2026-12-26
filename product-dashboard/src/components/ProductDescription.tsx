export default function ProductDescription({ description }: { description: string | null }) {
  return <p>{description || "No description"}</p>;
}
