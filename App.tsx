import React, { useState } from 'react';
import { Tab, Product } from './types';
import Navigation from './components/Navigation';
import HomeFeed from './components/VideoFeed'; 
import Marketplace from './components/Marketplace';
import Moments from './components/Moments';
import Profile from './components/Profile';
import CreatePost from './components/CreatePost';
import Onboarding from './components/Onboarding';
import { ShoppingBag, Truck, Check, Share2, ArrowLeft, Star, X } from 'lucide-react';

const App: React.FC = () => {
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [currentTab, setCurrentTab] = useState<Tab>(Tab.HOME);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleTabChange = (tab: Tab) => {
    setCurrentTab(tab);
  };

  if (!hasOnboarded) {
    return <Onboarding onComplete={() => setHasOnboarded(true)} />;
  }

  return (
    <div className="w-full h-screen supports-[height:100dvh]:h-[100dvh] flex relative overflow-hidden font-sans bg-luxury-white text-luxury-charcoal">
      
      {/* Navigation (Sidebar on Desktop, Bottom on Mobile) */}
      <Navigation 
        currentTab={currentTab} 
        onTabChange={handleTabChange} 
        onCreateClick={() => setShowCreatePost(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 relative overflow-hidden lg:ml-64 h-full">
        {currentTab === Tab.HOME && <HomeFeed onProductClick={setSelectedProduct} />}
        {currentTab === Tab.EXPLORE && <Marketplace onProductClick={setSelectedProduct} />}
        {currentTab === Tab.MOMENTS && <Moments />}
        {currentTab === Tab.PROFILE && <Profile />}
      </div>

      {/* 1. Create Post Overlay */}
      {showCreatePost && (
        <CreatePost 
          onCancel={() => setShowCreatePost(false)} 
          onPost={() => {
            setShowCreatePost(false);
            setCurrentTab(Tab.MOMENTS);
          }} 
        />
      )}

      {/* 2. Product Detail Modal (Responsive: Full Screen Mobile / Centered Modal Desktop) */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center lg:bg-black/40 lg:backdrop-blur-sm lg:p-10 animate-fade-in">
           
           {/* Desktop Backdrop Click to Close */}
           <div className="absolute inset-0 hidden lg:block" onClick={() => setSelectedProduct(null)}></div>

           <div className="w-full h-full lg:h-auto lg:max-w-6xl lg:max-h-[90vh] bg-luxury-white lg:rounded-3xl relative flex flex-col lg:flex-row overflow-hidden shadow-2xl">
              
              {/* Desktop Close Button */}
              <button onClick={() => setSelectedProduct(null)} className="absolute top-6 right-6 z-20 hidden lg:flex w-10 h-10 bg-white rounded-full items-center justify-center shadow-soft hover:bg-luxury-mist">
                 <X className="w-5 h-5 text-luxury-charcoal" />
              </button>

              {/* Left Side: Parallax Hero Image (Mobile) / Gallery (Desktop) */}
              <div className="relative h-[55vh] lg:h-auto lg:w-1/2 shrink-0 bg-luxury-charcoal">
                  <img src={selectedProduct.images[0]} className="w-full h-full object-cover lg:opacity-90" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:hidden"></div>
                  
                  {/* Mobile Header Actions */}
                  <div className="absolute top-0 left-0 right-0 p-6 pt-12 flex justify-between items-center lg:hidden">
                    <button 
                        onClick={() => setSelectedProduct(null)}
                        className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-luxury-charcoal transition-colors border border-white/20"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div className="flex gap-3">
                        <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-luxury-charcoal transition-colors border border-white/20">
                          <Share2 className="w-5 h-5" />
                        </button>
                    </div>
                  </div>
              </div>

              {/* Right Side: Content Sheet */}
              <div className="flex-1 px-8 pt-10 pb-32 lg:pb-10 -mt-12 lg:mt-0 bg-luxury-white rounded-t-[2.5rem] lg:rounded-none relative z-10 shadow-[0_-10px_60px_rgba(0,0,0,0.2)] lg:shadow-none overflow-y-auto no-scrollbar flex flex-col">
                  
                  {/* Mobile Decorative Pill */}
                  <div className="w-12 h-1 bg-luxury-border rounded-full mx-auto mb-8 lg:hidden"></div>

                  <div className="flex-1">
                    {/* Header Info */}
                    <div className="flex justify-between items-start mb-6">
                      <div>
                          <h1 className="font-serif text-3xl lg:text-4xl text-luxury-charcoal mb-2 leading-tight max-w-[200px] lg:max-w-none">{selectedProduct.name}</h1>
                          <p className="text-luxury-charcoal/50 text-sm uppercase tracking-wide">{selectedProduct.category}</p>
                      </div>
                      <div className="text-right">
                          <p className="text-2xl font-bold text-luxury-green font-serif">{selectedProduct.price.toLocaleString()}</p>
                          <p className="text-xs text-luxury-charcoal/40 font-medium">{selectedProduct.currency}</p>
                      </div>
                    </div>

                    <div className="w-full h-px bg-luxury-border/50 mb-8"></div>

                    {/* Seller */}
                    <div className="flex items-center gap-4 mb-8 bg-white p-4 rounded-2xl border border-luxury-border shadow-sm">
                      <div className="w-12 h-12 rounded-full overflow-hidden border border-luxury-border">
                          <img src={selectedProduct.sellerAvatar} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-bold text-luxury-charcoal font-serif">{selectedProduct.sellerName}</p>
                            {selectedProduct.isVerified && <Check className="w-3 h-3 text-white bg-luxury-green rounded-full p-0.5" />}
                          </div>
                          <p className="text-xs text-luxury-charcoal/50">{selectedProduct.distance} • Verified Local Seller</p>
                      </div>
                      <div className="flex items-center gap-1 text-xs font-bold bg-luxury-linen px-3 py-1.5 rounded-full">
                          <Star className="w-3 h-3 fill-luxury-gold text-luxury-gold" /> {selectedProduct.rating}
                      </div>
                    </div>

                    {/* Description */}
                    <h3 className="font-serif text-lg font-bold text-luxury-charcoal mb-3">About this item</h3>
                    <p className="text-luxury-charcoal/70 leading-relaxed font-light mb-10 text-lg">
                      {selectedProduct.description}
                    </p>

                    {/* Delivery Estimation */}
                    <div className="bg-luxury-mist/30 p-5 rounded-2xl border border-luxury-border mb-8 flex items-center gap-5">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-soft text-luxury-charcoal">
                          <Truck className="w-6 h-6" />
                      </div>
                      <div>
                          <p className="font-bold text-luxury-charcoal mb-0.5 font-serif">Instant Delivery</p>
                          <p className="text-sm text-luxury-charcoal/50">Arrives in 25-40 min to Hlaing Tharyar</p>
                      </div>
                    </div>
                  </div>

                  {/* Sticky Action Bar */}
                  <div className="absolute lg:static bottom-0 left-0 right-0 px-6 lg:px-0 py-6 bg-white/95 lg:bg-transparent backdrop-blur-xl lg:backdrop-blur-none border-t border-luxury-border lg:border-0 flex items-center gap-4 z-20">
                      <button className="p-4 rounded-full border border-luxury-border text-luxury-charcoal hover:bg-luxury-mist transition-colors">
                        <ShoppingBag className="w-6 h-6" />
                      </button>
                      <button className="flex-1 bg-luxury-charcoal text-white py-4 rounded-full font-bold text-lg tracking-wide hover:bg-luxury-green transition-colors shadow-floating">
                        Add to Cart
                      </button>
                  </div>
              </div>
           </div>
        </div>
      )}

    </div>
  );
};

export default App;