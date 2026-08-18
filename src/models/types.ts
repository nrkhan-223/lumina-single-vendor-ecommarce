export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
  subCategory: string;
}

export interface CartItem {
  id: string; // Unique ID for cart item, usually productId + size + color
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
}
