export default function ProductStock({ stock }: { stock: number }) {
  return <span>Stock: {stock}{stock < 10 && <span aria-label="Low stock"> Low stock</span>}</span>;
}
