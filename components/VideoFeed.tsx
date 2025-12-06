import React, { useState } from 'react';
import { Search, Bell, MapPin, ChevronRight, Calendar, ArrowRight, Star } from 'lucide-react';
import { STORIES, PRODUCTS, COLLECTIONS, EVENTS } from '../constants';
import { Product } from '../types';
import LocationSelector from './LocationSelector';

interface HomeFeedProps {
  onProductClick: (product: Product) => void;
}

const HomeFeed: React.FC<HomeFeedProps> = ({ onProductClick }) => {
  const [isLocationOpen, setIsLocationOpen] = useState(false);

  if (isLocationOpen) {
    return <LocationSelector onSelect={() => setIsLocationOpen(false)} onBack={() => setIsLocationOpen(false)} />;
  }

  return (
    <div className="h-full w-full bg-luxury-white overflow-y-auto pb-24 lg:pb-0 no-scrollbar">
      {/* Header */}
      <div className="px-6 pt-12 lg:pt-8 pb-6 bg-luxury-white/95 sticky top-0 z-30 glass-premium border-b border-luxury-border/50 lg:pl-10">
         <div className="flex justify-between items-start mb-1 max-w-7xl mx-auto w-full">
            <div onClick={() => setIsLocationOpen(true)} className="cursor-pointer group">
               <p className="text-luxury-charcoal/50 text-xs font-bold uppercase tracking-widest mb-1">Current Location</p>
               <div className="flex items-center gap-2 text-luxury-green group-hover:opacity-80 transition-opacity">
                  <MapPin className="w-5 h-5" />
                  <h1 className="font-serif text-2xl font-bold text-luxury-charcoal decoration-luxury-gold decoration-1 underline-offset-4 group-hover:underline">Hlaing Tharyar</h1>
               </div>
            </div>
            
            {/* Desktop Search Bar */}
            <div className="hidden lg:flex flex-1 max-w-md mx-12">
               <div className="w-full bg-luxury-mist/30 border border-luxury-border rounded-full flex items-center px-4 py-2.5 hover:border-luxury-charcoal/20 transition-colors">
                  <Search className="w-4 h-4 text-luxury-charcoal/40 mr-3" />
                  <input type="text" placeholder="Search shops, events, items..." className="bg-transparent outline-none flex-1 text-sm text-luxury-charcoal" />
               </div>
            </div>

            <button className="relative p-2 rounded-full border border-luxury-border text-luxury-charcoal hover:bg-luxury-mist transition-colors bg-white">
               <Bell className="w-5 h-5" />
               <span className="absolute top-2 right-2.5 w-2 h-2 bg-luxury-gold rounded-full border border-white"></span>
            </button>
         </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 px-0 lg:px-10 py-6 lg:py-10">
        
        {/* Main Feed Column */}
        <div className="lg:col-span-8 space-y-12 pb-12">
          
          {/* Section A: Local Highlights (Parallax Cards) */}
          <div className="px-6 lg:px-0">
             <div className="flex justify-between items-end mb-6">
                <h2 className="font-serif text-xl font-bold text-luxury-charcoal">Today's Highlights</h2>
             </div>
             
             <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-6 px-6 lg:mx-0 lg:px-0 pb-4">
                {STORIES.map((story) => (
                   <div key={story.id} className="min-w-[85vw] lg:min-w-[400px] snap-center relative rounded-[2rem] overflow-hidden h-[450px] lg:h-[500px] shadow-soft group cursor-pointer border border-black/5">
                      <img src={story.imageUrl} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" />
                      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/80"></div>
                      
                      <div className="absolute top-6 left-6">
                         <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md text-luxury-charcoal text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">{story.type}</span>
                      </div>

                      <div className="absolute bottom-8 left-6 right-6 text-white">
                         <p className="text-xs font-bold uppercase tracking-wider mb-2 opacity-80">{story.sellerName} • {story.distance}</p>
                         <h3 className="font-serif text-3xl leading-none mb-3">{story.title}</h3>
                         <p className="text-sm font-light opacity-90 line-clamp-2 leading-relaxed">{story.subtitle}</p>
                      </div>
                   </div>
                ))}
             </div>
          </div>

          {/* Section B: Curated Collections */}
          <div className="pl-6 lg:pl-0">
             <h2 className="font-serif text-xl font-bold text-luxury-charcoal mb-6 pr-6">Curated Collections</h2>
             <div className="flex gap-5 overflow-x-auto no-scrollbar pr-6 pb-4">
                {COLLECTIONS.map((collection) => (
                   <div key={collection.id} className="min-w-[280px] group cursor-pointer">
                      <div className="grid grid-cols-2 grid-rows-2 gap-1 rounded-2xl overflow-hidden h-[280px] mb-4 shadow-card">
                         <div className="row-span-2 col-span-1 bg-luxury-mist relative">
                            <img src={collection.items[0].imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                         </div>
                         <div className="bg-luxury-linen relative">
                            <img src={collection.items[1].imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 delay-75" />
                         </div>
                         <div className="bg-luxury-olive/20 relative">
                            <img src={collection.items[2].imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 delay-100" />
                         </div>
                      </div>
                      <div className="flex justify-between items-center pr-2">
                        <div>
                          <h3 className="font-serif text-lg text-luxury-charcoal group-hover:text-luxury-green transition-colors">{collection.title}</h3>
                          <p className="text-xs text-luxury-charcoal/50">{collection.subtitle}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-luxury-charcoal/30 group-hover:text-luxury-green -translate-x-2 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all" />
                      </div>
                   </div>
                ))}
             </div>
          </div>

          {/* Section C: Featured Shops Grid */}
          <div className="px-6 lg:px-0">
             <div className="flex justify-between items-end mb-6">
               <h2 className="font-serif text-xl font-bold text-luxury-charcoal">Featured Shops</h2>
               <button className="text-xs text-luxury-green font-bold tracking-widest uppercase hover:underline">See All</button>
             </div>
             
             <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {PRODUCTS.slice(0, 4).map((product) => (
                   <div key={product.id} className="bg-white p-3 rounded-[1.5rem] shadow-card border border-luxury-border/50 group cursor-pointer hover:shadow-soft transition-shadow" onClick={() => onProductClick(product)}>
                      <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-4 relative bg-luxury-mist">
                         <img src={product.sellerAvatar} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                         {product.isVerified && (
                            <div className="absolute top-2 right-2 bg-luxury-green text-white p-1 rounded-full shadow-sm">
                               <span className="sr-only">Verified</span>
                               <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                            </div>
                         )}
                         <div className="absolute bottom-2 left-2 right-2">
                            <div className="bg-white/90 backdrop-blur rounded-lg px-2 py-1 text-[10px] font-bold text-center text-luxury-charcoal/80">
                               {product.distance}
                            </div>
                         </div>
                      </div>
                      <div className="px-1">
                        <h3 className="font-serif font-bold text-luxury-charcoal truncate">{product.sellerName}</h3>
                        <p className="text-xs text-luxury-charcoal/50">{product.category}</p>
                      </div>
                   </div>
                ))}
             </div>
          </div>

          {/* Section D: Local Deals */}
          <div className="bg-luxury-linen/50 py-12 px-6 lg:rounded-3xl lg:mx-0">
             <div className="flex justify-between items-center mb-6">
                <h2 className="font-serif text-xl font-bold text-luxury-charcoal">Neighborhood Deals</h2>
                <span className="text-luxury-green text-[10px] font-bold bg-white px-2 py-1 rounded shadow-sm tracking-wider border border-luxury-border">LIVE NOW</span>
             </div>
             <div className="bg-white rounded-3xl p-5 shadow-floating flex gap-5 items-center cursor-pointer group hover:scale-[1.01] transition-transform duration-300">
                <div className="w-24 h-24 bg-luxury-mist rounded-2xl overflow-hidden shrink-0">
                   <img src={STORIES[1].imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0">
                   <h3 className="font-serif text-lg font-bold text-luxury-charcoal mb-1 truncate">City Mart Flash Sale</h3>
                   <p className="text-sm text-luxury-charcoal/60 mb-3 line-clamp-2">Up to 50% off on fresh produce today only. Don't miss out on organic veggies.</p>
                   <div className="text-[10px] font-bold text-luxury-gold uppercase tracking-wide bg-luxury-gold/10 inline-block px-2 py-1 rounded-md">Ends in 4h 20m</div>
                </div>
                <button className="bg-luxury-charcoal text-white rounded-full p-3 hover:bg-luxury-green transition-colors shrink-0">
                   <ChevronRight className="w-5 h-5" />
                </button>
             </div>
          </div>
        </div>

        {/* Desktop Sidebar Column */}
        <div className="hidden lg:block lg:col-span-4 space-y-8 sticky top-32 h-fit">
           
           {/* Mini Event Calendar */}
           <div className="bg-white rounded-[2rem] p-6 border border-luxury-border shadow-soft">
              <h2 className="font-serif text-lg font-bold text-luxury-charcoal mb-4">Coming Up</h2>
              <div className="space-y-6">
                {EVENTS.map(event => (
                   <div key={event.id} className="flex gap-4 items-start group cursor-pointer">
                      <div className="w-14 h-14 rounded-xl bg-luxury-mist overflow-hidden shrink-0 relative shadow-sm">
                         <img src={event.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div className="flex-1">
                         <p className="text-[10px] font-bold text-luxury-green uppercase tracking-wide mb-0.5">{event.date}</p>
                         <h3 className="font-serif text-sm font-bold text-luxury-charcoal mb-1 leading-tight group-hover:text-luxury-green transition-colors">{event.title}</h3>
                         <p className="text-xs text-luxury-charcoal/50 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {event.location}
                         </p>
                      </div>
                   </div>
                ))}
              </div>
              <button className="w-full mt-6 py-3 border border-luxury-border rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-luxury-charcoal hover:text-white transition-colors">
                 View All Events
              </button>
           </div>

           {/* Trending Section */}
           <div className="bg-luxury-charcoal rounded-[2rem] p-8 text-white shadow-floating relative overflow-hidden">
              <div className="relative z-10">
                 <h3 className="font-serif text-2xl font-bold mb-2">Trending in Hlaing Tharyar</h3>
                 <div className="flex flex-wrap gap-2 mt-4">
                    <span className="px-3 py-1 bg-white/10 rounded-full text-xs hover:bg-white hover:text-luxury-charcoal cursor-pointer transition-colors">#StreetFood</span>
                    <span className="px-3 py-1 bg-white/10 rounded-full text-xs hover:bg-white hover:text-luxury-charcoal cursor-pointer transition-colors">#NightMarket</span>
                    <span className="px-3 py-1 bg-white/10 rounded-full text-xs hover:bg-white hover:text-luxury-charcoal cursor-pointer transition-colors">#Handmade</span>
                 </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-green rounded-full blur-[60px] opacity-50"></div>
           </div>

        </div>

      </div>
    </div>
  );
};

export default HomeFeed;