import { create } from 'zustand';
import { Product } from '../types';
import { ApiClient } from '../api/apiClient';

export const mockProducts: Product[] = [];

interface ProductState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  fetchProducts: (category?: string) => Promise<void>;
}

export const useProductStore = create<ProductState>((set) => ({
  products: mockProducts,
  isLoading: false,
  error: null,
  fetchProducts: async (category) => {
    set({ isLoading: true });
    try {
      const data = await ApiClient.getProducts(category);
      if (data && Array.isArray(data)) {
        const mapped = data.map((d: any) => ({
          id: d.id,
          name: d.name,
          price: parseFloat(d.price),
          description: d.description,
          imageUrl: d.images?.[0]?.url || '',
          images: d.images?.map((img: any) => img.url) || [],
          category: d.category,
          subCategory: d.subcategory
        }));
        set({ products: mapped, isLoading: false, error: null });
      } else {
        set({ products: [], isLoading: false, error: null });
      }
    } catch (error) {
      console.warn("API failed to fetch products", error);
      set({ products: [], isLoading: false, error: 'Failed to fetch API' });
    }
  }
}));

export { mockProducts as products };
