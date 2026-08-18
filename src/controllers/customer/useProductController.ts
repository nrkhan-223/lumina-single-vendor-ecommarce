import { products } from '../../models/productModel';

export function useProductController() {
  const getAllProducts = () => products;
  const getNewArrivals = () => products.slice(0, 4);
  const getProductById = (id: string) => products.find(p => p.id === id);
  const getProductsByCategory = (category: string, subCategory?: string) => {
    let filtered = products;
    if (category !== 'all') {
      filtered = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
      if (subCategory) {
        filtered = filtered.filter(p => p.subCategory.toLowerCase() === subCategory.toLowerCase());
      }
    }
    return filtered;
  };
  
  const getSubcategories = (category: string) => {
    const allCategoryProducts = category === 'all' 
      ? products 
      : products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    return Array.from(new Set(allCategoryProducts.map(p => p.subCategory)));
  };

  return {
    getAllProducts,
    getNewArrivals,
    getProductById,
    getProductsByCategory,
    getSubcategories
  };
}
