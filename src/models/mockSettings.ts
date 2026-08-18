import { CategoryItem, BannerItem } from './types';

export const INITIAL_CATEGORIES: CategoryItem[] = [
  {
    id: 'living',
    name: 'Living',
    subcategories: ['Seating', 'Tables', 'Storage', 'Lighting', 'Decor']
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    subcategories: ['Beds', 'Nightstands', 'Dressers', 'Bedding', 'Lighting']
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    subcategories: ['Dining Tables', 'Seating', 'Storage', 'Cookware', 'Tabletop']
  },
  {
    id: 'office',
    name: 'Office',
    subcategories: ['Desks', 'Chairs', 'Storage', 'Lighting', 'Accessories']
  }
];

export const INITIAL_BANNERS: BannerItem[] = [
  {
    id: 'hero',
    title: 'The Fall Collection',
    heading: 'Form &\nFunction',
    description: 'Discover architectural essentials designed for the modern minimalist aesthetic. Mindfully crafted objects for a serene home.',
    imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000&auto=format&fit=crop',
    linkUrl: '/category/all',
    type: 'hero'
  },
  {
    id: 'decor',
    title: '01 // Objects',
    heading: 'Decor',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
    linkUrl: '/category/decor',
    type: 'showcase'
  },
  {
    id: 'kitchen',
    title: '02 // Culinary',
    heading: 'Kitchen',
    imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000&auto=format&fit=crop',
    linkUrl: '/category/kitchen',
    type: 'showcase'
  },
  {
    id: 'living',
    title: '03 // Spaces',
    heading: 'Living',
    imageUrl: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1000&auto=format&fit=crop',
    linkUrl: '/category/living',
    type: 'showcase'
  }
];
