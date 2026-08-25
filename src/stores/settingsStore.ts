import { create } from 'zustand';
import { CategoryItem, BannerItem } from '../types';
import { ApiClient } from '../api/apiClient';

interface SettingsState {
  categories: CategoryItem[];
  banners: BannerItem[];
  isLoading: boolean;
  error: string | null;
  fetchSettings: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  categories: [],
  banners: [],
  isLoading: false,
  error: null,
  fetchSettings: async () => {
    set({ isLoading: true });
    try {
      const [catsData, bannersData] = await Promise.all([
        ApiClient.getCategories(),
        ApiClient.getBanners()
      ]);
      
      const mappedCats = (Array.isArray(catsData) ? catsData : []).map((c: any) => ({
        id: c.id,
        name: c.name,
        subcategories: c.subcategories || []
      }));

      const mappedBanners = (Array.isArray(bannersData) ? bannersData : []).map((b: any) => ({
        id: b.id,
        title: b.title,
        heading: b.heading,
        description: b.description,
        imageUrl: b.image_url,
        linkUrl: b.link_url,
        type: b.type
      }));

      set({ categories: mappedCats, banners: mappedBanners, isLoading: false, error: null });
    } catch (err) {
      console.warn('API fetch settings failed', err);
      set({ categories: [], banners: [], isLoading: false, error: 'Failed to fetch settings' });
    }
  }
}));

