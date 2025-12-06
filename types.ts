export enum Tab {
  HOME = 'HOME',
  EXPLORE = 'EXPLORE',
  MOMENTS = 'MOMENTS',
  PROFILE = 'PROFILE'
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  isSeller: boolean;
  location: string;
  township: string;
  stats: {
    orders: number;
    saved: number;
    points: number;
  };
}

export interface Product {
  id: string;
  name: string;
  price: number;
  currency: string;
  description: string;
  images: string[];
  rating: number;
  sellerName: string;
  sellerAvatar: string;
  distance: string;
  category: string;
  isVerified?: boolean;
}

export interface Story {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  location: string;
  distance: string;
  sellerName: string;
  sellerAvatar?: string;
  type: 'HIGHLIGHT' | 'EVENT' | 'SHOP' | 'DEAL';
}

export interface Moment {
  id: string;
  imageUrl: string;
  title: string;
  author: string;
  avatar: string;
  location: string;
  likes: number;
  heightClass?: string; // Optional helper for strict grid systems
}

export interface Collection {
  id: string;
  title: string;
  subtitle: string;
  items: { imageUrl: string }[];
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  imageUrl: string;
  type: 'FREE' | 'SALE' | 'NEW';
}

export interface MapPinData {
  id: string;
  lat: number;
  lng: number;
  type: 'FOOD' | 'SHOP' | 'EVENT';
  title: string;
  imageUrl: string;
  rating?: number;
}

export interface Township {
  id: string;
  name: string;
  region: string;
  isPopular?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: any; // Lucide Icon
}