import React from 'react';
import { Home, Compass, Plus, User, Image as ImageIcon, Settings, Bell, LogOut } from 'lucide-react';
import { Tab } from '../types';

interface NavigationProps {
  currentTab: Tab;
  onTabChange: (tab: Tab) => void;
  onCreateClick: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentTab, onTabChange, onCreateClick }) => {
  return (
    <>
      {/* Mobile Bottom Navigation (Visible only on mobile/tablet) */}
      <div className="lg:hidden absolute bottom-0 left-0 right-0 h-[88px] bg-white border-t border-luxury-border flex items-center justify-between px-6 z-40 pb-5 pt-2 shadow-[0_-5px_20px_rgba(0,0,0,0.02)] overflow-visible">
        
        {/* Home */}
        <button 
          onClick={() => onTabChange(Tab.HOME)}
          className={`flex flex-col items-center gap-1.5 w-14 group ${currentTab === Tab.HOME ? 'text-luxury-green' : 'text-luxury-charcoal/30'} transition-colors`}
        >
          <Home className="w-6 h-6 group-hover:scale-110 transition-transform" strokeWidth={currentTab === Tab.HOME ? 2.5 : 1.5} />
          <span className="text-[10px] font-medium tracking-wide">Home</span>
        </button>

        {/* Explore */}
        <button 
          onClick={() => onTabChange(Tab.EXPLORE)}
          className={`flex flex-col items-center gap-1.5 w-14 group ${currentTab === Tab.EXPLORE ? 'text-luxury-green' : 'text-luxury-charcoal/30'} transition-colors`}
        >
          <Compass className="w-6 h-6 group-hover:scale-110 transition-transform" strokeWidth={currentTab === Tab.EXPLORE ? 2.5 : 1.5} />
          <span className="text-[10px] font-medium tracking-wide">Explore</span>
        </button>

        {/* Create (Floating) */}
        <button 
          onClick={onCreateClick}
          className="-mt-10 group relative z-50"
        >
          <div className="w-16 h-16 bg-luxury-charcoal rounded-full flex items-center justify-center text-white shadow-floating group-hover:bg-luxury-green transition-all transform group-hover:scale-105 active:scale-95 border-4 border-luxury-white">
              <Plus className="w-7 h-7" strokeWidth={2} />
          </div>
        </button>

        {/* Moments */}
        <button 
          onClick={() => onTabChange(Tab.MOMENTS)}
          className={`flex flex-col items-center gap-1.5 w-14 group ${currentTab === Tab.MOMENTS ? 'text-luxury-green' : 'text-luxury-charcoal/30'} transition-colors`}
        >
          <ImageIcon className="w-6 h-6 group-hover:scale-110 transition-transform" strokeWidth={currentTab === Tab.MOMENTS ? 2.5 : 1.5} />
          <span className="text-[10px] font-medium tracking-wide">Stories</span>
        </button>

        {/* Profile */}
        <button 
          onClick={() => onTabChange(Tab.PROFILE)}
          className={`flex flex-col items-center gap-1.5 w-14 group ${currentTab === Tab.PROFILE ? 'text-luxury-green' : 'text-luxury-charcoal/30'} transition-colors`}
        >
          <User className="w-6 h-6 group-hover:scale-110 transition-transform" strokeWidth={currentTab === Tab.PROFILE ? 2.5 : 1.5} />
          <span className="text-[10px] font-medium tracking-wide">Profile</span>
        </button>
      </div>

      {/* Desktop Sidebar Navigation (Visible only on large screens) */}
      <div className="hidden lg:flex flex-col w-64 h-full bg-white border-r border-luxury-border fixed left-0 top-0 z-50 py-8 px-6">
        {/* Logo */}
        <div className="mb-12 pl-2">
           <h1 className="font-serif text-2xl font-bold text-luxury-charcoal">MyanMarket</h1>
           <p className="text-xs text-luxury-charcoal/50 tracking-widest uppercase mt-1">Premium Local</p>
        </div>

        {/* Menu Items */}
        <div className="flex-1 space-y-2">
           {[
             { id: Tab.HOME, icon: Home, label: 'Home' },
             { id: Tab.EXPLORE, icon: Compass, label: 'Explore' },
             { id: Tab.MOMENTS, icon: ImageIcon, label: 'Moments' },
             { id: Tab.PROFILE, icon: User, label: 'Profile' },
           ].map((item) => (
             <button
               key={item.id}
               onClick={() => onTabChange(item.id)}
               className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${
                 currentTab === item.id 
                   ? 'bg-luxury-green text-white shadow-soft' 
                   : 'text-luxury-charcoal/60 hover:bg-luxury-mist'
               }`}
             >
               <item.icon className="w-5 h-5" />
               <span className="font-medium tracking-wide">{item.label}</span>
             </button>
           ))}

           <button
             onClick={onCreateClick}
             className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-luxury-charcoal/60 hover:bg-luxury-mist transition-all mt-8"
           >
             <Plus className="w-5 h-5" />
             <span className="font-medium tracking-wide">Create Post</span>
           </button>
        </div>

        {/* Bottom Actions */}
        <div className="pt-6 border-t border-luxury-border space-y-2">
           <button className="w-full flex items-center gap-4 px-4 py-2 rounded-lg text-luxury-charcoal/40 hover:text-luxury-charcoal transition-colors">
              <Settings className="w-5 h-5" />
              <span className="text-sm">Settings</span>
           </button>
           <button className="w-full flex items-center gap-4 px-4 py-2 rounded-lg text-luxury-charcoal/40 hover:text-luxury-charcoal transition-colors">
              <LogOut className="w-5 h-5" />
              <span className="text-sm">Log Out</span>
           </button>
        </div>
      </div>
    </>
  );
};

export default Navigation;