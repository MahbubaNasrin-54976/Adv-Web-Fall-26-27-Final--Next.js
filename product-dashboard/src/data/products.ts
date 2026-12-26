import type { Product } from "../types/product";

export const products: Product[] = [
  { id: "1", name: "Wireless Headphones", description: "Comfortable over-ear headphones with noise isolation.", price: 89.99, stock: 24, category: "Electronics", isActive: true, createdAt: "2026-01-01", updatedAt: "2026-01-01" },
  { id: "2", name: "Mechanical Keyboard", description: "Compact keyboard with tactile switches.", price: 129.5, stock: 8, category: "Electronics", isActive: true, createdAt: "2026-01-02", updatedAt: "2026-01-02" },
  { id: "3", name: "Desk Lamp", description: "Adjustable warm and cool light for a work desk.", price: 42, stock: 17, category: "Home", isActive: true, createdAt: "2026-01-03", updatedAt: "2026-01-03" },
  { id: "4", name: "Laptop Stand", description: null, price: 34.99, stock: 31, category: "Accessories", isActive: true, createdAt: "2026-01-04", updatedAt: "2026-01-04" },
  { id: "5", name: "USB-C Hub", description: "Seven-port hub for laptops and tablets.", price: 59.95, stock: 12, category: "Accessories", isActive: false, createdAt: "2026-01-05", updatedAt: "2026-01-05" },
  { id: "6", name: "Storage Basket", description: "Woven basket for organizing small items.", price: 18.75, stock: 5, category: "Home", isActive: true, createdAt: "2026-01-06", updatedAt: "2026-01-06" },
];
