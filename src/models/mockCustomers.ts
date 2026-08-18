import { Customer } from './types';

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'CUS-1001',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    dob: '1990-01-01',
    status: 'Active',
    joinedDate: '2023-11-15',
    totalOrders: 5,
    totalSpent: 1250.00,
    addresses: [
      {
        id: 'addr-1',
        type: 'Home',
        name: 'John Doe',
        street: '123 Minimalist Way, Apt 4B',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'United States',
        isDefault: true
      }
    ]
  },
  {
    id: 'CUS-1002',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    phone: '+1 (555) 987-6543',
    dob: '1985-05-12',
    status: 'Active',
    joinedDate: '2024-01-20',
    totalOrders: 2,
    totalSpent: 345.50,
    addresses: [
      {
        id: 'addr-2',
        type: 'Office',
        name: 'Jane Smith',
        street: '456 Corporate Blvd, Suite 200',
        city: 'San Francisco',
        state: 'CA',
        zip: '94105',
        country: 'United States',
        isDefault: true
      }
    ]
  },
  {
    id: 'CUS-1003',
    firstName: 'Michael',
    lastName: 'Johnson',
    email: 'mjohnson@example.com',
    phone: '+1 (555) 555-5555',
    dob: '1978-08-22',
    status: 'Inactive',
    joinedDate: '2022-06-10',
    totalOrders: 1,
    totalSpent: 89.00,
    addresses: []
  }
];
