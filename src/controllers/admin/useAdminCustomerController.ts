import { useState } from 'react';
import { MOCK_CUSTOMERS } from '../../models/mockCustomers';
import { MOCK_ORDERS } from '../../models/mockOrders';
import { Customer } from '../../models/types';

export function useAdminCustomerController() {
  const [customersList, setCustomersList] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredCustomers = customersList.filter(customer => {
    const fullName = `${customer.firstName} ${customer.lastName}`.toLowerCase();
    const matchesSearch = fullName.includes(searchTerm.toLowerCase()) || 
                          customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          customer.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || customer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getCustomerById = (id: string) => {
    return customersList.find(c => c.id === id);
  };

  const getOrdersForCustomer = (customer?: Customer) => {
    if (!customer) return [];
    const fullName = `${customer.firstName} ${customer.lastName}`.toLowerCase();
    return MOCK_ORDERS.filter(o => o.shippingAddress.name.toLowerCase() === fullName);
  };

  return {
    customers: customersList,
    filteredCustomers,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    getCustomerById,
    getOrdersForCustomer
  };
}
