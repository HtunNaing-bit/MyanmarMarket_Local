import React, { useState } from 'react';
import { TOWNSHIPS } from '../constants';
import { Search, MapPin, ChevronLeft, Navigation, ChevronRight } from 'lucide-react';

interface LocationSelectorProps {
  onSelect: (townshipId: string) => void;
  onBack: () => void;
}

const LocationSelector: React.FC<LocationSelectorProps> = ({ onSelect, onBack }) => {
  const [search, setSearch] = useState('');

  const regions = Array.from(new Set(TOWNSHIPS.map(t => t.region)));
  
  const filteredTownships = TOWNSHIPS.filter(t => 
    t.name.toLowerCase().includes(search.toLowerCase()) || 
    t.region.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="absolute inset-0 bg-luxury-white z-50 flex flex-col animate-slide-up">
       {/* Header */}
       <div className="px-6 pt-12 pb-4 border-b border-luxury-border flex items-center gap-4 bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <button onClick={onBack} className="p-2 -ml-2 text-luxury-charcoal/50 hover:text-luxury-charcoal transition-colors">
             <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
             <h2 className="font-serif text-xl font-bold text-luxury-charcoal">Select Location</h2>
          </div>
       </div>

       {/* Search & Current Location */}
       <div className="p-6 pb-2">
          <div className="bg-white border border-luxury-border rounded-xl flex items-center px-4 py-3 shadow-sm mb-6 focus-within:border-luxury-green transition-colors">
             <Search className="w-5 h-5 text-luxury-charcoal/30 mr-3" />
             <input 
               type="text" 
               placeholder="Search township or city..." 
               className="flex-1 outline-none text-luxury-charcoal placeholder:text-luxury-charcoal/30 font-light bg-transparent"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
             />
          </div>

          <button onClick={() => onSelect('y1')} className="w-full flex items-center gap-4 p-4 rounded-xl bg-luxury-green/5 hover:bg-luxury-green/10 transition-colors border border-luxury-green/20 mb-6 group">
             <div className="w-10 h-10 rounded-full bg-luxury-green flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
                <Navigation className="w-5 h-5" />
             </div>
             <div className="text-left flex-1">
                <p className="font-bold text-luxury-green text-sm">Use Current Location</p>
                <p className="text-xs text-luxury-green/60">GPS Detected: Hlaing Tharyar</p>
             </div>
             <ChevronRight className="w-4 h-4 text-luxury-green/50" />
          </button>
       </div>

       {/* List */}
       <div className="flex-1 overflow-y-auto px-6 pb-12">
          {search ? (
             <div className="space-y-2">
                {filteredTownships.map(t => (
                   <button key={t.id} onClick={() => onSelect(t.id)} className="w-full p-4 text-left border-b border-luxury-border hover:bg-luxury-mist/30 transition-colors rounded-lg flex justify-between items-center group">
                      <div>
                        <span className="font-medium text-luxury-charcoal block">{t.name}</span>
                        <span className="text-xs text-luxury-charcoal/40">{t.region}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-luxury-charcoal/20 group-hover:text-luxury-charcoal" />
                   </button>
                ))}
             </div>
          ) : (
             <div className="space-y-8">
                {/* Popular */}
                <div>
                   <h3 className="text-xs font-bold uppercase tracking-widest text-luxury-charcoal/40 mb-4">Popular Townships</h3>
                   <div className="space-y-3">
                      {TOWNSHIPS.filter(t => t.isPopular).map(t => (
                         <button key={t.id} onClick={() => onSelect(t.id)} className="w-full p-4 text-left bg-white border border-luxury-border rounded-xl shadow-card flex items-center justify-between group active:scale-95 transition-all hover:border-luxury-green/30">
                            <span className="font-serif font-medium text-luxury-charcoal text-lg">{t.name}</span>
                            <MapPin className="w-4 h-4 text-luxury-charcoal/20 group-hover:text-luxury-green transition-colors" />
                         </button>
                      ))}
                   </div>
                </div>

                {/* All by Region */}
                {regions.map(region => {
                   const regionTownships = TOWNSHIPS.filter(t => t.region === region && !t.isPopular);
                   if (regionTownships.length === 0) return null;
                   return (
                      <div key={region}>
                         <h3 className="text-xs font-bold uppercase tracking-widest text-luxury-charcoal/40 mb-4 sticky top-0 bg-luxury-white py-2 z-10">{region}</h3>
                         <div className="bg-white rounded-xl border border-luxury-border overflow-hidden">
                            {regionTownships.map((t, idx) => (
                               <button 
                                 key={t.id} 
                                 onClick={() => onSelect(t.id)} 
                                 className={`w-full p-4 text-left hover:bg-luxury-mist/20 transition-colors flex items-center justify-between ${idx !== regionTownships.length - 1 ? 'border-b border-luxury-border' : ''}`}
                               >
                                  <span className="text-luxury-charcoal font-light">{t.name}</span>
                               </button>
                            ))}
                         </div>
                      </div>
                   )
                })}
             </div>
          )}
       </div>
    </div>
  );
};

export default LocationSelector;