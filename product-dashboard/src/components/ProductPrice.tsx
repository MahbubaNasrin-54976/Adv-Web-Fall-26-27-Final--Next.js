export default function ProductPrice({ price }: { price: number | string }) {
  const numericPrice = Number(price);
  const formattedPrice = Number.isFinite(numericPrice)
    ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(numericPrice)
    : String(price);
  return <span>Price: {formattedPrice}</span>;
}
