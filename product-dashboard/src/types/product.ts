export type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number | string;
  stock: number;
  category: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ProductInput = {
  name: string;
  description?: string;
  price: number;
  stock?: number;
  category: string;
  isActive: boolean;
};

export type ProductUpdateInput = {
  name: string;
  description?: string;
  price: number;
  stock: number;
  category: string;
  isActive: boolean;
};
