export interface Product {
  id: string;
  title: string;
  category: 'Fashion' | 'Beauty';
  target: 'Men' | 'Women' | 'Kids';
  price: number;
  rating: number;
  image: string;
  tag: string;
}

export const CATEGORIES = ['All', 'Fashion', 'Beauty', 'Women', 'Men', 'Kids'];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Velvet Midnight Blazer',
    category: 'Fashion',
    target: 'Women',
    price: 189.00,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?q=80&w=500',
    tag: 'Trending',
  },
  {
    id: '2',
    title: 'Hydra-Glow Ceramide Serum',
    category: 'Beauty',
    target: 'Women',
    price: 45.00,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500',
    tag: 'Best Seller',
  },
  {
    id: '3',
    title: 'Minimalist Urban Tech Jacket',
    category: 'Fashion',
    target: 'Men',
    price: 240.00,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=500',
    tag: 'New',
  },
  {
    id: '4',
    title: 'Matte Charcoal Clay Pomade',
    category: 'Beauty',
    target: 'Men',
    price: 28.00,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1608248597481-496100c8c836?q=80&w=500',
    tag: 'Top Rated',
  },
  {
    id: '5',
    title: 'Pastel Meadow Dungarees',
    category: 'Fashion',
    target: 'Kids',
    price: 55.00,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=500',
    tag: 'Kids Choice',
  }
];

export const HERO_SLIDES = [
  {
    id: 'h1',
    title: 'NEON FUTURE\nFASHION',
    subtitle: 'Step into the avant-garde collection of 2026.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800',
  },
  {
    id: 'h2',
    title: 'HYPER GLOW\nCOSMETICS',
    subtitle: 'Bio-enhanced radiance formulas for everyone.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800',
  }
];