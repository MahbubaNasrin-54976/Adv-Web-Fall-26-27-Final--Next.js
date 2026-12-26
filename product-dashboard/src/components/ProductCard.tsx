"use client";

import Link from "next/link";
import type { Product } from "../types/product";
import styles from "./ProductCard.module.css";
import ProductCategory from "./ProductCategory";
import ProductDescription from "./ProductDescription";
import ProductPrice from "./ProductPrice";
import ProductStatus from "./ProductStatus";
import ProductStock from "./ProductStock";

type ProductCardProps = {
  product: Product;
  onToggle?: (productId: string) => void;
  onDelete?: (productId: string) => void;
};

export default function ProductCard({ product, onToggle, onDelete }: ProductCardProps) {
  return (
    <article className={`${styles.card} ${product.isActive ? "" : styles.inactive}`}>
      <div className={styles.header}>
        <h2 className={styles.title}>{product.name}</h2>
        <ProductStatus isActive={product.isActive} />
      </div>
      <ProductCategory category={product.category} />
      <ProductPrice price={product.price} />
      <ProductStock stock={product.stock} />
      <ProductDescription description={product.description} />
      <div className={styles.actions}>
        <Link className={styles.link} href={`/products/${product.id}`}>View details</Link>
        {onToggle && <button className={styles.button} onClick={() => onToggle(product.id)} type="button">Toggle active</button>}
        {onDelete && <button className={styles.deleteButton} onClick={() => onDelete(product.id)} type="button">Delete</button>}
      </div>
    </article>
  );
}
