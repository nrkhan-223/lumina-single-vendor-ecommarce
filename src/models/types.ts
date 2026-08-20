export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  images?: string[];
  category: string;
  subCategory: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  price: number;
  quantity: number;
  size?: string;
  color?: string;
}

export interface OrderAddress {
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface PaymentInfo {
  type: string;
  last4: string;
}

export interface Order {
  id: string;
  date: string;
  status: string;
  subtotal: number;
  shipping: number;
  total: number;
  items: OrderItem[];
  shippingAddress: OrderAddress;
  paymentMethod: PaymentInfo;
}

export interface CustomerAddress {
  id: string;
  type: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string;
  status: 'Active' | 'Inactive';
  joinedDate: string;
  totalOrders: number;
  totalSpent: number;
  addresses: CustomerAddress[];
}

export interface CategoryItem {
  id: string;
  name: string;
  subcategories: string[];
}

export interface BannerItem {
  id: string;
  title: string;
  heading: string;
  description?: string;
  imageUrl: string;
  linkUrl: string;
  type: 'hero' | 'showcase';
}
