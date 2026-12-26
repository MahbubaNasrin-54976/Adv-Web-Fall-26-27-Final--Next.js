import Link from "next/link";
import type { Product } from "../types/product";
import styles from "./ProductCard.module.css";
import ProductCategory from "./ProductCategory";
import ProductPrice from "./ProductPrice";
import ProductStatus from "./ProductStatus";
import ProductStock from "./ProductStock";

export default function ProductCard({product}:{product:Product;})
{
    return(
        <article className={styles.card}>
          <h2>{product.name}</h2>
          <ProductCategory categoryId={product.categoryId}></ProductCategory>
          <ProductPrice price={product.price}></ProductPrice>
          <ProductStock stock={product.stock}></ProductStock>
          <ProductStatus isActive={product.isActive}></ProductStatus>
       <p>
        <article>
            <Link href={`/products/${product.id}`}>View Details</Link>
       </article>
         </p>
        </article>
    
    )
}