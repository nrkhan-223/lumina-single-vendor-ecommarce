import { create } from 'zustand';
import { Customer } from '../types';
import { ApiClient } from '../api/apiClient';

interface CustomerState {
  customers: Customer[];
  isLoading: boolean;
  error: string | null;
  fetchCustomers: () => Promise<void>;
}

export const useCustomerStore = create<CustomerState>((set) => ({
  customers: [],
  isLoading: false,
  error: null,
  fetchCustomers: async () => {
    set({ isLoading: true });
    try {
      const data = await ApiClient.adminGetAllUsers();
      if (data) {
        const mapped = (Array.isArray(data) ? data : []).map((d: any) => ({
          id: d.id,
          firstName: d.first_name || '',
          lastName: d.last_name || '',
          email: d.email,
          phone: d.phone || '',
          dob: d.dob || '',
          status: 'Active' as 'Active' | 'Inactive',
          joinedDate: new Date(d.created_at).toLocaleDateString(),
          totalOrders: d.orders ? d.orders.length : 0,
          totalSpent: 0,
          addresses: d.addresses || []
        }));
        set({ customers: mapped, isLoading: false, error: null });
      } else {
        set({ customers: [], isLoading: false, error: null });
      }
    } catch (error) {
      console.warn('API failed', error);
      set({ customers: [], isLoading: false, error: 'Failed to fetch customers' });
    }
  }
}));

