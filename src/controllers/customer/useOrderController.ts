import { MOCK_ORDERS } from '../../models/mockOrders';
import { Order } from '../../models/types';

export function useOrderController() {
  const getCustomerOrders = (customerName?: string): Order[] => {
    if (!customerName) return MOCK_ORDERS;
    return MOCK_ORDERS.filter(o => 
      o.shippingAddress.name.toLowerCase().includes(customerName.toLowerCase())
    );
  };

  const getOrderById = (id: string): Order | undefined => {
    return MOCK_ORDERS.find(o => o.id === id);
  };

  return {
    orders: MOCK_ORDERS,
    getCustomerOrders,
    getOrderById,
  };
}
