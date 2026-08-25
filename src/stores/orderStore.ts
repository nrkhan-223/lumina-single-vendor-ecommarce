import { create } from 'zustand';
import { Order, OrderItem } from '../types';
import { ApiClient } from '../api/apiClient';

interface OrderState {
  orders: Order[];
  isLoading: boolean;
  error: string | null;
  fetchOrders: () => Promise<void>;
  fetchAdminOrders: () => Promise<void>;
}

const mapOrders = (data: any) => (Array.isArray(data) ? data : []).map((d: any) => ({
  id: d.id,
  date: new Date(d.created_at).toLocaleDateString(),
  status: d.status,
  subtotal: d.total_amount,
  shipping: 0,
  total: d.total_amount,
  items: d.items.map((i: any) => ({
    id: i.id,
    name: i.product?.name || 'Unknown',
    category: i.product?.category || '',
    imageUrl: i.product?.images?.[0]?.url || '',
    price: i.unit_price,
    quantity: i.quantity,
  })),
  shippingAddress: d.address || {
    name: d.user?.first_name ? `${d.user.first_name} ${d.user.last_name}` : 'Unknown', 
    street: '', city: '', state: '', zip: '', country: ''
  },
  paymentMethod: { type: 'Card', last4: '****' }
}));

export const useOrderStore = create<OrderState>((set) => ({
  orders: [],
  isLoading: false,
  error: null,
  fetchOrders: async () => {
    set({ isLoading: true });
    try {
      const data = await ApiClient.getMyOrders();
      if (data && Array.isArray(data) && data.length > 0) {
        set({ orders: mapOrders(data), isLoading: false, error: null });
      } else {
        set({ orders: [], isLoading: false, error: null });
      }
    } catch (err) {
      console.warn('API failed', err);
      set({ orders: [], isLoading: false, error: 'Failed to fetch' });
    }
  },
  fetchAdminOrders: async () => {
    set({ isLoading: true });
    try {
      const data = await ApiClient.adminGetAllOrders();
      if (data && Array.isArray(data) && data.length > 0) {
        set({ orders: mapOrders(data), isLoading: false, error: null });
      } else {
        set({ orders: [], isLoading: false, error: null });
      }
    } catch (err) {
      console.warn('API failed', err);
      set({ orders: [], isLoading: false, error: 'Failed to fetch' });
    }
  }
}));

