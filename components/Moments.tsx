import React from 'react';
import { Heart, MessageCircle, Share2, MapPin } from 'lucide-react';
import { MOMENTS } from '../constants';

const Moments: React.FC = () => {
  return (
    <div className="h-full w-full bg-luxury-white overflow-y-auto pb-24 no-scrollbar">
       {/* Header */}
       <div className="px-6 pt-12 pb-6 bg-luxury-white sticky top-0 z-30 glass-premium border-b border-luxury-border/50">
          <h1 className="font-serif text-3xl font-bold text-luxury-charcoal mb-2">Local Moments</h1>
          <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
             <button className="px-4 py-1.5 rounded-full bg-luxury-charcoal text-white text-xs font-medium whitespace-nowrap">All Stories</button>
             <button className="px-4 py-1.5 rounded-full border border-luxury-border text-luxury-charcoal text-xs font-medium whitespace-nowrap">Foodie</button>
             <button className="px-4 py-1.5 rounded-full border border-luxury-border text-luxury-charcoal text-xs font-medium whitespace-nowrap">Views</button>
             <button className="px-4 py-1.5 rounded-full border border-luxury-border text-luxury-charcoal text-xs font-medium whitespace-nowrap">Events</button>
          </div>
       </div>

       <div className="p-4">
          {/* CSS Columns Masonry */}
          <div className="columns-2 gap-4 space-y-4">
             {MOMENTS.map((moment) => (
                <div key={moment.id} className="relative rounded-2xl overflow-hidden shadow-card group break-inside-avoid bg-white">
                   <img src={moment.imageUrl} alt={moment.title} className="w-full h-auto object-cover" />
                   
                   {/* Overlay Gradient */}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <div className="flex items-center gap-2 mb-2">
                         <img src={moment.avatar} className="w-6 h-6 rounded-full border border-white/50" />
                         <span className="text-white/90 text-xs font-medium">{moment.author}</span>
                      </div>
                      <p className="text-white font-medium text-xs mb-1 line-clamp-2">{moment.title}</p>
                      <div className="flex items-center gap-1 text-white/70 text-[10px]">
                         <MapPin className="w-3 h-3" /> {moment.location}
                      </div>
                   </div>
                   
                   {/* Floating Badge */}
                   <div className="absolute top-2 right-2 bg-white/20 backdrop-blur-md rounded-full px-2 py-1 text-white text-[10px] font-bold flex items-center gap-1">
                      <Heart className="w-3 h-3 fill-white" /> {moment.likes}
                   </div>
                </div>
             ))}
             {/* Duplicate for demo filling */}
             {MOMENTS.slice(0, 3).map((moment) => (
                <div key={`${moment.id}-dup`} className="relative rounded-2xl overflow-hidden shadow-card group break-inside-avoid bg-white">
                   <img src={moment.imageUrl} alt={moment.title} className="w-full h-auto object-cover" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <div className="flex items-center gap-2 mb-2">
                         <img src={moment.avatar} className="w-6 h-6 rounded-full border border-white/50" />
                         <span className="text-white/90 text-xs font-medium">{moment.author}</span>
                      </div>
                      <p className="text-white font-medium text-xs mb-1 line-clamp-2">{moment.title}</p>
                   </div>
                   <div className="absolute top-2 right-2 bg-white/20 backdrop-blur-md rounded-full px-2 py-1 text-white text-[10px] font-bold flex items-center gap-1">
                      <Heart className="w-3 h-3 fill-white" /> {moment.likes}
                   </div>
                </div>
             ))}
          </div>
       </div>
    </div>
  );
};

export default Moments;