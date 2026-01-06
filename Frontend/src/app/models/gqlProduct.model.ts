export interface GqlProduct {
     id?: number;
  productName: string;
  price: number;
  quantity: number;
  manufacture?: string;
  rating?: number;
  description?: string;
  category?: string;
  inStock: boolean;
  createdAt?: string;
  updatedAt?: string;
}