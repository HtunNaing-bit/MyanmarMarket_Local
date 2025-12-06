import React from 'react';
import { Search, Coffee, Shirt, Home, Apple, Flower, ShoppingBag, PenTool, Scissors, Monitor } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface MarketplaceProps {
  onProductClick: (product: Product) => void;
}

const CATEGORIES = [
  { id: 'c1', name: 'Fresh Veg', icon: Apple },
  { id: 'c2', name: 'Home Essentials', icon: Home },
  { id: 'c3', name: 'Flowers', icon: Flower },
  { id: 'c4', name: 'Clothes', icon: Shirt },
  { id: 'c5', name: 'Handmade', icon: PenTool },
  { id: 'c6', name: 'Services', icon: Scissors },
  { id: 'c7', name: 'Electronics', icon: Monitor },
  { id: 'c8', name: 'Food', icon: Coffee },
];

const Marketplace: React.FC<MarketplaceProps> = ({ onProductClick }) => {
  return (
    <div className="h-full w-full bg-luxury-white overflow-y-auto pb-24 lg:pb-0 no-scrollbar">
      {/* Sticky Header */}
      <div className="sticky top-0 bg-luxury-white/95 backdrop-blur-xl z-20 px-6 pt-12 lg:pt-8 pb-4 border-b border-luxury-border/50 lg:px-10">
        <h1 className="font-serif text-3xl font-bold text-luxury-charcoal mb-6">Explore</h1>
        
        {/* Search */}
        <div className="bg-luxury-mist/30 border border-luxury-border rounded-xl flex items-center px-4 py-3 mb-6 focus-within:border-luxury-charcoal/30 transition-colors max-w-2xl">
           <Search className="w-5 h-5 text-luxury-charcoal/40 mr-3" />
           <input type="text" placeholder="Search for anything..." className="bg-transparent outline-none flex-1 text-luxury-charcoal font-light placeholder:text-luxury-charcoal/30" />
        </div>

        {/* Categories Scroller (Pills) */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <button 
                key={cat.id} 
                className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all active:scale-95 ${idx === 0 ? 'bg-luxury-green border-luxury-green text-white shadow-md' : 'bg-white border-luxury-border text-luxury-charcoal hover:border-luxury-charcoal/30 hover:bg-luxury-mist/20'}`}
              >
                 <Icon className="w-3.5 h-3.5" />
                 <span className="text-xs font-medium tracking-wide">{cat.name}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Grid Content */}
      <div className="p-6 lg:p-10">
         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-x-8 lg:gap-y-12">
            {PRODUCTS.map((product) => (
               <div 
                 key={product.id} 
                 onClick={() => onProductClick(product)}
                 className="group cursor-pointer"
               >
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-3 bg-luxury-mist relative">
                     <img src={product.images[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                     <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
                     <div className="absolute top-2 right-2 bg-white/90 backdrop-blur rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <ShoppingBag className="w-4 h-4 text-luxury-charcoal" />
                     </div>
                  </div>
                  <div>
                     <div className="flex justify-between items-start mb-1">
                        <h3 className="text-sm font-medium text-luxury-charcoal leading-tight line-clamp-2 h-10 group-hover:text-luxury-green transition-colors">{product.name}</h3>
                     </div>
                     <p className="text-[10px] text-luxury-charcoal/40 mb-2 uppercase tracking-wide">{product.category} • {product.distance}</p>
                     <p className="font-serif text-lg text-luxury-charcoal font-bold">{product.price.toLocaleString()} {product.currency}</p>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default Marketplace;