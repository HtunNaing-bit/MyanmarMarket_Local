import React, { useState } from 'react';
import { Video, X, Filter } from 'lucide-react';
import { MAP_PINS } from '../constants';
import { MapPinData } from '../types';

const MapExplorer: React.FC = () => {
  const [selectedPin, setSelectedPin] = useState<MapPinData | null>(null);

  return (
    <div className="h-full w-full relative bg-luxury-grey">
      {/* Search Header */}
      <div className="absolute top-12 left-6 right-6 z-20 flex gap-3">
        <div className="flex-1 bg-white rounded-full shadow-soft h-12 flex items-center px-5 border border-luxury-border">
           <span className="text-luxury-charcoal font-medium">Search area...</span>
        </div>
        <button className="h-12 w-12 bg-white rounded-full shadow-soft flex items-center justify-center border border-luxury-border text-luxury-charcoal">
           <Filter className="w-5 h-5" />
        </button>
      </div>

      {/* Map Canvas Placeholder */}
      <div className="w-full h-full bg-[#E5E5E5] relative overflow-hidden" onClick={() => setSelectedPin(null)}>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#A0A0A0 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        
        {/* Pins */}
        {MAP_PINS.map((pin) => (
          <div 
            key={pin.id}
            onClick={(e) => { e.stopPropagation(); setSelectedPin(pin); }}
            className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer transition-transform hover:scale-110"
            style={{ left: `${pin.lng}%`, top: `${pin.lat}%` }}
          >
             <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-luxury-green border-4 border-white shadow-xl flex items-center justify-center text-white font-serif text-xs">
                   {/* Just a dot or icon */}
                   <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div className="bg-white px-3 py-1 rounded-lg shadow-soft mt-2 text-xs font-bold text-luxury-charcoal whitespace-nowrap">
                   {pin.title}
                </div>
             </div>
          </div>
        ))}
      </div>

      {/* Pin Detail Card - Luxury Style */}
      {selectedPin && (
        <div className="absolute bottom-28 left-6 right-6 bg-white p-4 rounded-2xl shadow-soft animate-slide-up flex gap-4 items-center border border-luxury-border">
           <div className="w-20 h-20 bg-luxury-warm rounded-xl overflow-hidden shrink-0">
             <img src={selectedPin.imageUrl} className="w-full h-full object-cover" />
           </div>
           <div className="flex-1 min-w-0">
              <h3 className="font-serif font-bold text-lg text-luxury-charcoal truncate">{selectedPin.title}</h3>
              <p className="text-sm text-luxury-charcoal/60 mb-3">{selectedPin.type} • {selectedPin.rating} ★</p>
              <button className="w-full bg-luxury-charcoal text-white py-2 rounded-lg text-xs font-medium tracking-wide">
                 View Details
              </button>
           </div>
           <button onClick={() => setSelectedPin(null)} className="absolute top-2 right-2 p-2 text-luxury-charcoal/30 hover:text-luxury-charcoal">
             <X className="w-4 h-4" />
           </button>
        </div>
      )}
    </div>
  );
};

export default MapExplorer;