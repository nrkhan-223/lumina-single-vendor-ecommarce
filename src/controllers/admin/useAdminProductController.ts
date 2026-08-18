import { useState } from 'react';
import { products as initialProducts } from '../../models/productModel';
import { Product } from '../../models/types';

export function useAdminProductController() {
  const [productsList, setProductsList] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredProducts = productsList.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.subCategory.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || product.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const addProduct = (newProduct: Product) => {
    setProductsList(prev => [newProduct, ...prev]);
  };

  const deleteProduct = (id: string) => {
    setProductsList(prev => prev.filter(p => p.id !== id));
  };

  return {
    products: productsList,
    filteredProducts,
    searchTerm,
    setSearchTerm,
    categoryFilter,
    setCategoryFilter,
    addProduct,
    deleteProduct
  };
}
