import { User, Township, Story, Product, MapPinData, Collection, Moment, Event } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Thura Soe',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
  isSeller: true,
  location: 'Hlaing Tharyar',
  township: 'Hlaing Tharyar',
  stats: {
    orders: 12,
    saved: 45,
    points: 1200
  }
};

export const TOWNSHIPS: Township[] = [
  // Yangon
  { id: 'y1', name: 'Hlaing Tharyar', region: 'Yangon', isPopular: true },
  { id: 'y2', name: 'Insein', region: 'Yangon', isPopular: true },
  { id: 'y3', name: 'Hlaing', region: 'Yangon' },
  { id: 'y4', name: 'Sanchaung', region: 'Yangon', isPopular: true },
  { id: 'y5', name: 'Kamayut', region: 'Yangon' },
  { id: 'y6', name: 'Myaynigone', region: 'Yangon' },
  { id: 'y7', name: 'Tamwe', region: 'Yangon' },
  { id: 'y8', name: 'Thaketa', region: 'Yangon' },
  { id: 'y9', name: 'Yankin', region: 'Yangon' },
  { id: 'y10', name: 'Thingangyun', region: 'Yangon' },
  { id: 'y11', name: 'Dawbon', region: 'Yangon' },
  { id: 'y12', name: 'Mayangone', region: 'Yangon' },
  { id: 'y13', name: 'Bahan', region: 'Yangon', isPopular: true },
  { id: 'y14', name: 'Kyimyindaing', region: 'Yangon' },
  { id: 'y15', name: 'Dagon', region: 'Yangon' },
  { id: 'y16', name: 'Dagon Seikkan', region: 'Yangon' },
  // Mandalay
  { id: 'm1', name: 'Chan Aye Thar Zan', region: 'Mandalay' },
  { id: 'm2', name: 'Aung Myay Thar Zan', region: 'Mandalay' },
  { id: 'm3', name: 'Pyigyitagon', region: 'Mandalay' },
  { id: 'm4', name: 'Mahaaungmyay', region: 'Mandalay' },
  { id: 'm5', name: 'Amarapura', region: 'Mandalay' },
  { id: 'm6', name: 'Chanmyathazi', region: 'Mandalay' },
  // Naypyitaw
  { id: 'n1', name: 'Zabuthiri', region: 'Naypyitaw' },
  { id: 'n2', name: 'Dekkhinathiri', region: 'Naypyitaw' },
  { id: 'n3', name: 'Ottarathiri', region: 'Naypyitaw' },
  { id: 'n4', name: 'Pobbathiri', region: 'Naypyitaw' },
  // Other Regions
  { id: 'o1', name: 'Mawlamyine', region: 'Mon State' },
  { id: 'o2', name: 'Pathein', region: 'Ayeyarwady' },
  { id: 'o3', name: 'Taunggyi', region: 'Shan State' },
  { id: 'o4', name: 'Hpa-An', region: 'Kayin State' },
  { id: 'o5', name: 'Pyay', region: 'Bago' },
  { id: 'o6', name: 'Monywa', region: 'Sagaing' },
  { id: 'o7', name: 'Lashio', region: 'Shan State' },
  { id: 'o8', name: 'Myitkyina', region: 'Kachin State' },
];

export const STORIES: Story[] = [
  {
    id: 's1',
    title: 'Morning Veg Market',
    subtitle: 'Fresh organic greens from Ward 5.',
    imageUrl: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=800&auto=format&fit=crop',
    location: 'Ward 5 Market',
    distance: '250m away',
    sellerName: 'Daw Hnin Yee',
    type: 'HIGHLIGHT'
  },
  {
    id: 's2',
    title: 'New Deals',
    subtitle: 'Neighborhood shops sale.',
    imageUrl: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?q=80&w=800&auto=format&fit=crop',
    location: 'Main Road',
    distance: '1.2km away',
    sellerName: 'City Mart',
    type: 'DEAL'
  },
  {
    id: 's3',
    title: 'Handmade Textiles',
    subtitle: 'Traditional patterns.',
    imageUrl: 'https://images.unsplash.com/photo-1584992236310-6eddd724a4c7?q=80&w=800&auto=format&fit=crop',
    location: 'Sanchaung St.',
    distance: '3.0km away',
    sellerName: 'Weave Studio',
    type: 'SHOP'
  }
];

export const COLLECTIONS: Collection[] = [
  {
    id: 'c1',
    title: 'Trending This Week',
    subtitle: 'Most loved local items',
    items: [
       { imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=300' },
       { imageUrl: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=300' },
       { imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=300' }
    ]
  },
  {
    id: 'c2',
    title: 'Fresh Morning Picks',
    subtitle: 'Straight from the farm',
    items: [
       { imageUrl: 'https://images.unsplash.com/photo-1595855709915-f7627475471a?q=80&w=300' },
       { imageUrl: 'https://images.unsplash.com/photo-1615486511484-92e172cc416d?q=80&w=300' },
       { imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=300' }
    ]
  }
];

export const EVENTS: Event[] = [
    {
        id: 'e1',
        title: 'Yangon Art Weekend',
        date: 'Sat, 10:00 AM',
        location: 'Secretariat',
        imageUrl: 'https://images.unsplash.com/photo-1514533450685-4493e01d1fdc?q=80&w=600',
        type: 'NEW'
    },
    {
        id: 'e2',
        title: 'Organic Farmers Market',
        date: 'Sun, 06:00 AM',
        location: 'Kandawgyi Park',
        imageUrl: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=600',
        type: 'FREE'
    }
];

export const MOMENTS: Moment[] = [
    {
        id: 'm1',
        title: 'Hidden cafe spot in Sanchaung 🌿',
        author: 'Su Su',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100',
        imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600',
        location: 'Sanchaung',
        likes: 124
    },
    {
        id: 'm2',
        title: 'Sunset at Inya Lake',
        author: 'Kyaw Kyaw',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100',
        imageUrl: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=600',
        location: 'Inya Lake',
        likes: 89
    },
    {
        id: 'm3',
        title: 'Street food night market vibes 🍜',
        author: 'Min Min',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100',
        imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=600',
        location: 'Chinatown',
        likes: 256
    },
    {
        id: 'm4',
        title: 'Traditional puppet show',
        author: 'Nandar',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100',
        imageUrl: 'https://images.unsplash.com/photo-1515600496618-b22306917c80?q=80&w=600',
        location: 'Mandalay',
        likes: 112
    },
    {
        id: 'm5',
        title: 'Fresh blooms today 🌸',
        author: 'May',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100',
        imageUrl: 'https://images.unsplash.com/photo-1490750967868-58cb75069ed6?q=80&w=600',
        location: 'Kamayut',
        likes: 154
    },
    {
        id: 'm6',
        title: 'Old Town walk',
        author: 'Thura',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100',
        imageUrl: 'https://images.unsplash.com/photo-1517502166878-35c93c0082f5?q=80&w=600',
        location: 'Downtown',
        likes: 72
    }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Teak Wood Serving Bowl',
    price: 35000,
    currency: 'Ks',
    description: 'Hand-carved from reclaimed teak wood by local artisans. Perfect for salads or as a centerpiece.',
    images: ['https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=800&auto=format&fit=crop'],
    rating: 4.9,
    sellerName: 'Myanmar Craft',
    sellerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop',
    distance: '0.8 km',
    category: 'Home Living',
    isVerified: true
  },
  {
    id: 'p2',
    name: 'Organic Shan Tea',
    price: 8500,
    currency: 'Ks',
    description: 'Premium green tea leaves harvested from the Shan hills. Delicate flavor with a floral aroma.',
    images: ['https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?q=80&w=800&auto=format&fit=crop'],
    rating: 4.8,
    sellerName: 'Hilltop Tea',
    sellerAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop',
    distance: '2.5 km',
    category: 'Fresh Market',
    isVerified: true
  },
  {
    id: 'p3',
    name: 'Cotton Summer Dress',
    price: 22000,
    currency: 'Ks',
    description: 'Lightweight, breathable cotton dress perfect for the Yangon heat. Locally sewn.',
    images: ['https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop'],
    rating: 4.7,
    sellerName: 'Nilar Fashion',
    sellerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop',
    distance: '1.2 km',
    category: 'Clothes'
  },
  {
    id: 'p4',
    name: 'Ceramic Vase Set',
    price: 45000,
    currency: 'Ks',
    description: 'Minimalist ceramic vases, fired in local kilns. Set of 3 varying sizes.',
    images: ['https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=800&auto=format&fit=crop'],
    rating: 5.0,
    sellerName: 'Clay Works',
    sellerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
    distance: '3.5 km',
    category: 'Home Essentials'
  },
  {
    id: 'p5',
    name: 'Fresh Mangoes (Sein Ta Lone)',
    price: 5000,
    currency: 'Ks',
    description: 'Sweet, juicy, premium Sein Ta Lone mangoes directly from the farm.',
    images: ['https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=800'],
    rating: 4.9,
    sellerName: 'Green Farm',
    sellerAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100',
    distance: '1.5 km',
    category: 'Fresh Market'
  }
];

export const MAP_PINS: MapPinData[] = [
  { id: 'm1', lat: 30, lng: 40, type: 'FOOD', title: 'Shan Noodle House', imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=200', rating: 4.8 },
  { id: 'm2', lat: 50, lng: 60, type: 'SHOP', title: 'Craft Collective', imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=200', rating: 4.9 },
  { id: 'm3', lat: 70, lng: 30, type: 'EVENT', title: 'Weekend Market', imageUrl: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=200', rating: 4.7 },
];