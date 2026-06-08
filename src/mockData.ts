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

export interface CartItem {
  id: string;
  productName: string;
  quantity: number;
  price: number;
  image: string;
}

export const MOCK_CART_ITEMS: CartItem[] = [
  {
    id: 'cart-1',
    productName: 'Velvet Midnight Blazer',
    quantity: 1,
    price: 189.0,
    image: 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?q=80&w=500',
  },
  {
    id: 'cart-2',
    productName: 'Hydra-Glow Ceramide Serum',
    quantity: 2,
    price: 45.0,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500',
  },
  {
    id: 'cart-3',
    productName: 'Minimalist Urban Tech Jacket',
    quantity: 1,
    price: 240.0,
    image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=500',
  }
];

export interface Order {
  id: string;
  date: string;
  status: 'Delivered' | 'Pending' | 'Processing';
  total: number;
  itemCount: number;
}

export const MOCK_ORDERS: Order[] = [
  {
    id: 'order-1001',
    date: '2026-05-29',
    status: 'Delivered',
    total: 324.0,
    itemCount: 3,
  },
  {
    id: 'order-1002',
    date: '2026-06-01',
    status: 'Pending',
    total: 45.0,
    itemCount: 1,
  },
  {
    id: 'order-1003',
    date: '2026-06-04',
    status: 'Processing',
    total: 240.0,
    itemCount: 1,
  }
];

export interface SocialPost {
  id: string;
  author: string;
  handle: string;
  content: string;
  likes: number;
  comments: number;
}

export const MOCK_SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'social-1',
    author: 'Mara Jones',
    handle: '@mara',
    content: 'Just styled the new Neon Future Blazer — the fit is insane. #CityCore',
    likes: 144,
    comments: 18,
  },
  {
    id: 'social-2',
    author: 'Noah Rivera',
    handle: '@noahr',
    content: 'Glow serum unlocked my skin game. Anyone else obsessed?',
    likes: 98,
    comments: 12,
  },
  {
    id: 'social-3',
    author: 'Lina Perez',
    handle: '@lina',
    content: 'Weekend drops are here — ready to elevate your wardrobe.',
    likes: 203,
    comments: 25,
  }
];

export interface ChatThread {
  id: string;
  name: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
}

export const MOCK_CHAT_THREADS: ChatThread[] = [
  {
    id: 'chat-1',
    name: 'Mara Jones',
    lastMessage: 'That blazer looks amazing on you! Want to collab?',
    timestamp: '2m ago',
    unread: 2,
  },
  {
    id: 'chat-2',
    name: 'Order Support',
    lastMessage: 'Your order has shipped and will arrive tomorrow.',
    timestamp: '1h ago',
    unread: 0,
  },
  {
    id: 'chat-3',
    name: 'Design Team',
    lastMessage: 'We have your feedback for the new collection.',
    timestamp: 'Yesterday',
    unread: 3,
  }
];