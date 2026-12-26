import Link from "next/link";

export default function ViewDetails({ productId }: { productId: string }) {
  return <Link className="font-semibold text-blue-700 underline-offset-4 hover:underline" href={`/products/${productId}`}>View details</Link>;
}
