import { useState } from 'react';
import { INITIAL_CATEGORIES, INITIAL_BANNERS } from '../../models/mockSettings';
import { CategoryItem, BannerItem } from '../../models/types';

export function useAdminSettingsController() {
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_CATEGORIES);
  const [banners, setBanners] = useState<BannerItem[]>(INITIAL_BANNERS);
  
  const [newCatName, setNewCatName] = useState('');
  const [newSubcatInputs, setNewSubcatInputs] = useState<Record<string, string>>({});

  const addCategory = () => {
    if (newCatName.trim()) {
      const newId = newCatName.toLowerCase().replace(/\s+/g, '-');
      if (!categories.find(c => c.id === newId)) {
        setCategories([...categories, { id: newId, name: newCatName.trim(), subcategories: [] }]);
        setNewCatName('');
      }
    }
  };

  const removeCategory = (idToRemove: string) => {
    setCategories(categories.filter(c => c.id !== idToRemove));
  };

  const addSubcategory = (categoryId: string) => {
    const input = newSubcatInputs[categoryId];
    if (input && input.trim()) {
      setCategories(categories.map(cat => {
        if (cat.id === categoryId && !cat.subcategories.includes(input.trim())) {
          return { ...cat, subcategories: [...cat.subcategories, input.trim()] };
        }
        return cat;
      }));
      setNewSubcatInputs(prev => ({ ...prev, [categoryId]: '' }));
    }
  };

  const removeSubcategory = (categoryId: string, subcatToRemove: string) => {
    setCategories(categories.map(cat => {
      if (cat.id === categoryId) {
        return { ...cat, subcategories: cat.subcategories.filter(sub => sub !== subcatToRemove) };
      }
      return cat;
    }));
  };

  const updateBannerField = (id: string, field: string, value: string) => {
    setBanners(banners.map(banner => {
      if (banner.id === id) {
        return { ...banner, [field]: value };
      }
      return banner;
    }));
  };

  const saveSettings = () => {
    return { categories, banners };
  };

  return {
    categories,
    banners,
    newCatName,
    setNewCatName,
    newSubcatInputs,
    setNewSubcatInputs,
    addCategory,
    removeCategory,
    addSubcategory,
    removeSubcategory,
    updateBannerField,
    saveSettings
  };
}
