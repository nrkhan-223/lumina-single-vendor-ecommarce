import { Order, OrderItem } from './types';

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-984-723',
    date: 'October 24, 2026',
    status: 'Delivered',
    subtotal: 390.00,
    shipping: 30.00,
    total: 420.00,
    items: [
      {
        id: '1',
        name: 'Sculptural Vase',
        category: 'Ceramics',
        imageUrl: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&q=80&w=200',
        price: 240.00,
        quantity: 1,
        size: 'Large',
        color: 'Matte Black'
      },
      {
        id: '2',
        name: 'Linen Throw',
        category: 'Textiles',
        imageUrl: 'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&q=80&w=200',
        price: 150.00,
        quantity: 1,
        color: 'Natural'
      }
    ],
    shippingAddress: {
      name: 'John Doe',
      street: '123 Minimalist Way',
      city: 'Portland',
      state: 'OR',
      zip: '97204',
      country: 'United States'
    },
    paymentMethod: {
      type: 'Visa',
      last4: '4242'
    }
  },
  {
    id: 'ORD-822-105',
    date: 'October 18, 2026',
    status: 'Processing',
    subtotal: 140.00,
    shipping: 15.00,
    total: 155.00,
    items: [
      {
        id: '3',
        name: 'Accent Chair',
        category: 'Furniture',
        imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=200',
        price: 140.00,
        quantity: 1,
        color: 'Charcoal'
      }
    ],
    shippingAddress: {
      name: 'John Doe',
      street: '123 Minimalist Way',
      city: 'Portland',
      state: 'OR',
      zip: '97204',
      country: 'United States'
    },
    paymentMethod: {
      type: 'Mastercard',
      last4: '5555'
    }
  },
  {
    id: 'ORD-751-209',
    date: 'September 02, 2026',
    status: 'Delivered',
    subtotal: 890.00,
    shipping: 0.00,
    total: 890.00,
    items: [
      {
        id: '4',
        name: 'Minimalist Desk',
        category: 'Furniture',
        imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=200',
        price: 650.00,
        quantity: 1,
        color: 'Oak'
      },
      {
        id: '5',
        name: 'Table Lamp',
        category: 'Lighting',
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=200',
        price: 120.00,
        quantity: 2,
        color: 'Brass'
      }
    ],
    shippingAddress: {
      name: 'John Doe',
      street: '123 Minimalist Way',
      city: 'Portland',
      state: 'OR',
      zip: '97204',
      country: 'United States'
    },
    paymentMethod: {
      type: 'Visa',
      last4: '4242'
    }
  }
];
