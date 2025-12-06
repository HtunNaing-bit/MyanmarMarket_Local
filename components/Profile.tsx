import React from 'react';
import { Settings, ShoppingBag, Heart, Store, ChevronRight } from 'lucide-react';
import { CURRENT_USER } from '../constants';

const Profile: React.FC = () => {
  return (
    <div className="h-full w-full bg-luxury-white overflow-y-auto pb-24 no-scrollbar">
       <div className="px-6 pt-12 mb-8 flex justify-between items-start">
          <h1 className="font-serif text-3xl font-bold text-luxury-charcoal">Profile</h1>
          <button className="p-2 bg-white border border-luxury-border rounded-full text-luxury-charcoal hover:bg-luxury-mist transition-colors">
             <Settings className="w-5 h-5" />
          </button>
       </div>

       <div className="px-6 mb-10 flex items-center gap-5">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white shadow-floating ring-1 ring-luxury-border">
             <img src={CURRENT_USER.avatar} className="w-full h-full object-cover" />
          </div>
          <div>
             <h2 className="text-2xl font-serif font-bold text-luxury-charcoal mb-1">{CURRENT_USER.name}</h2>
             <p className="text-sm text-luxury-charcoal/50 mb-4">{CURRENT_USER.location}</p>
             <button className="text-xs font-bold text-luxury-charcoal border border-luxury-charcoal/20 px-5 py-2 rounded-full hover:bg-luxury-charcoal hover:text-white transition-colors">
                Edit Profile
             </button>
          </div>
       </div>

       {/* Stats Cards */}
       <div className="px-6 grid grid-cols-3 gap-4 mb-10">
          <div className="bg-white p-4 rounded-2xl border border-luxury-border shadow-card text-center group hover:border-luxury-green/30 transition-colors">
             <p className="text-xl font-serif font-bold text-luxury-charcoal mb-1 group-hover:text-luxury-green transition-colors">{CURRENT_USER.stats.orders}</p>
             <p className="text-[10px] uppercase tracking-widest text-luxury-charcoal/40 font-bold">Orders</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-luxury-border shadow-card text-center group hover:border-luxury-green/30 transition-colors">
             <p className="text-xl font-serif font-bold text-luxury-charcoal mb-1 group-hover:text-luxury-green transition-colors">{CURRENT_USER.stats.saved}</p>
             <p className="text-[10px] uppercase tracking-widest text-luxury-charcoal/40 font-bold">Saved</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-luxury-border shadow-card text-center group hover:border-luxury-green/30 transition-colors">
             <p className="text-xl font-serif font-bold text-luxury-charcoal mb-1 group-hover:text-luxury-green transition-colors">{CURRENT_USER.stats.points}</p>
             <p className="text-[10px] uppercase tracking-widest text-luxury-charcoal/40 font-bold">Points</p>
          </div>
       </div>

       {/* Menu List */}
       <div className="px-6 space-y-4">
          <button className="w-full bg-white p-5 rounded-2xl border border-luxury-border shadow-card flex items-center gap-4 hover:border-luxury-green/50 transition-colors group">
             <div className="w-10 h-10 bg-luxury-warm rounded-full flex items-center justify-center text-luxury-charcoal bg-luxury-linen">
                <ShoppingBag className="w-5 h-5" />
             </div>
             <span className="text-luxury-charcoal font-medium flex-1 text-left text-lg">My Purchases</span>
             <ChevronRight className="w-5 h-5 text-luxury-charcoal/30 group-hover:text-luxury-charcoal" />
          </button>
          <button className="w-full bg-white p-5 rounded-2xl border border-luxury-border shadow-card flex items-center gap-4 hover:border-luxury-green/50 transition-colors group">
             <div className="w-10 h-10 bg-luxury-warm rounded-full flex items-center justify-center text-luxury-charcoal bg-luxury-linen">
                <Heart className="w-5 h-5" />
             </div>
             <span className="text-luxury-charcoal font-medium flex-1 text-left text-lg">Saved Items</span>
             <ChevronRight className="w-5 h-5 text-luxury-charcoal/30 group-hover:text-luxury-charcoal" />
          </button>
          {CURRENT_USER.isSeller && (
            <button className="w-full bg-luxury-charcoal p-5 rounded-2xl shadow-floating flex items-center gap-4 hover:bg-luxury-green transition-colors group text-white">
               <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-sm">
                  <Store className="w-5 h-5" />
               </div>
               <span className="font-medium flex-1 text-left text-lg">Seller Dashboard</span>
               <ChevronRight className="w-5 h-5 text-white/50 group-hover:text-white" />
            </button>
          )}
       </div>
    </div>
  );
};

export default Profile;