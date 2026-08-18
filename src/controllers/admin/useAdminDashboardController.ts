import { products } from '../../models/productModel';
import { MOCK_ORDERS } from '../../models/mockOrders';
import { MOCK_CUSTOMERS } from '../../models/mockCustomers';

export function useAdminDashboardController() {
  const totalRevenue = MOCK_ORDERS.reduce((acc, order) => acc + order.total, 0);
  const totalOrders = MOCK_ORDERS.length;
  const totalCustomers = MOCK_CUSTOMERS.length;
  const totalProducts = products.length;
  const recentOrders = MOCK_ORDERS.slice(0, 5);

  return {
    totalRevenue,
    totalOrders,
    totalCustomers,
    totalProducts,
    recentOrders
  };
}
