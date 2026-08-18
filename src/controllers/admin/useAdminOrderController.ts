import { useState } from 'react';
import { MOCK_ORDERS } from '../../models/mockOrders';
import { Order } from '../../models/types';

export function useAdminOrderController() {
  const [ordersList, setOrdersList] = useState<Order[]>(MOCK_ORDERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredOrders = ordersList.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          order.shippingAddress.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getOrderById = (id: string) => {
    return ordersList.find(o => o.id === id);
  };

  const updateOrderStatus = (id: string, newStatus: 'Placed' | 'Processing' | 'Shipped' | 'Delivered') => {
    setOrdersList(prev => prev.map(order => 
      order.id === id ? { ...order, status: newStatus } : order
    ));
  };

  return {
    orders: ordersList,
    filteredOrders,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    getOrderById,
    updateOrderStatus
  };
}
