import { useCartModel } from '../../models/cartModel';

export function useCartController() {
  const store = useCartModel();
  
  const subtotal = store.cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const itemCount = store.cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return {
    cartItems: store.cartItems,
    isCartOpen: store.isCartOpen,
    subtotal,
    itemCount,
    addToCart: store.addToCart,
    updateQuantity: store.updateQuantity,
    removeItem: store.removeItem,
    clearCart: store.clearCart,
    openCart: store.openCart,
    closeCart: store.closeCart,
  };
}
