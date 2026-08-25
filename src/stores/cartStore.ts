import { create } from 'zustand';
import { Product, CartItem } from '../types';

interface CartState {
  cartItems: CartItem[];
  isCartOpen: boolean;
  addToCart: (product: Product, size?: string, color?: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeItem: (cartItemId: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  cartItems: [],
  isCartOpen: false,
  
  addToCart: (product, size, color) => set((state) => {
    const cartItemId = `${product.id}-${size || 'default'}-${color || 'default'}`;
    const existingItem = state.cartItems.find(item => item.id === cartItemId);
    
    if (existingItem) {
      return {
        cartItems: state.cartItems.map(item =>
          item.id === cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
        isCartOpen: true
      };
    }
    
    return {
      cartItems: [...state.cartItems, { 
        id: cartItemId, 
        product, 
        quantity: 1, 
        size, 
        color 
      }],
      isCartOpen: true
    };
  }),

  updateQuantity: (cartItemId, delta) => set((state) => ({
    cartItems: state.cartItems.map(item => {
      if (item.id === cartItemId) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    })
  })),

  removeItem: (cartItemId) => set((state) => ({
    cartItems: state.cartItems.filter(item => item.id !== cartItemId)
  })),

  clearCart: () => set({ cartItems: [] }),

  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),
}));
