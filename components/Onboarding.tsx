
import React, { useState } from 'react';
import { ChevronRight, Check } from 'lucide-react';
import LocationSelector from './LocationSelector';

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState<number>(1);
  const [showLocationSelector, setShowLocationSelector] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const INTERESTS = ['Fresh Market', 'Local Food', 'Handmade Crafts', 'Events', 'Fashion', 'Home Decor', 'Services'];

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
    else onComplete();
  };

  if (showLocationSelector) {
    return <LocationSelector onSelect={() => { setShowLocationSelector(false); handleNext(); }} onBack={() => setShowLocationSelector(false)} />;
  }

  const renderContent = () => {
    switch (step) {
      case 1:
        return (
          <>
            <div className="absolute inset-0">
              <img src="https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=1200" className="w-full h-full object-cover animate-fade-in" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            </div>
            <div className="relative z-10 px-8 pb-16 h-full flex flex-col justify-end animate-slide-up">
              <h1 className="font-serif text-4xl text-white mb-6 leading-tight">
                Discover life in <br /> <span className="text-luxury-gold italic">your township.</span>
              </h1>
              <p className="text-luxury-mist mb-12 font-light text-lg opacity-90">
                Curated local moments, shops, and events tailored for you.
              </p>
              
              <div className="space-y-4">
                <button onClick={() => setShowLocationSelector(true)} className="w-full bg-luxury-green text-white py-4 rounded-xl font-medium text-lg tracking-wide shadow-floating hover:bg-[#0b3d34] transition-colors flex items-center justify-center gap-2">
                  Get Started <ChevronRight className="w-5 h-5 opacity-80" />
                </button>
                <button className="w-full text-white/80 py-2 text-sm font-medium hover:text-white transition-colors">
                  Log in
                </button>
              </div>
            </div>
          </>
        );
      case 2:
        return (
          <div className="h-full bg-luxury-white flex flex-col animate-fade-in">
             {/* Content Area - Scrollable */}
             <div className="flex-1 overflow-y-auto no-scrollbar px-8 pt-12 lg:pt-20">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-floating mb-8 lg:mb-10 shrink-0">
                   <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=800" className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                   <div className="absolute bottom-6 left-6 text-white">
                      <p className="font-serif text-2xl">Community Stories</p>
                   </div>
                </div>
                <h2 className="font-serif text-3xl text-luxury-charcoal mb-4">Local Moments That Matter</h2>
                <p className="text-luxury-charcoal/60 text-lg leading-relaxed mb-6">Connect with the heartbeat of your neighborhood through stories from real people.</p>
             </div>
             {/* Button Area - Fixed */}
             <div className="p-8 pt-4 shrink-0 bg-luxury-white z-10">
                <button onClick={handleNext} className="w-full bg-luxury-charcoal text-white py-4 rounded-xl font-medium hover:bg-black transition-colors shadow-card">Continue</button>
             </div>
          </div>
        );
      case 3:
        return (
          <div className="h-full bg-luxury-white flex flex-col animate-fade-in">
             <div className="flex-1 overflow-y-auto no-scrollbar px-8 pt-12 lg:pt-20">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-floating mb-8 lg:mb-10 shrink-0">
                   <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800" className="w-full h-full object-cover" />
                </div>
                <h2 className="font-serif text-3xl text-luxury-charcoal mb-4">Curated Marketplace</h2>
                <p className="text-luxury-charcoal/60 text-lg leading-relaxed mb-6">From fresh farm produce to handmade crafts, support local sellers directly.</p>
             </div>
             <div className="p-8 pt-4 shrink-0 bg-luxury-white z-10">
                <button onClick={handleNext} className="w-full bg-luxury-charcoal text-white py-4 rounded-xl font-medium hover:bg-black transition-colors shadow-card">Continue</button>
             </div>
          </div>
        );
      case 4:
        return (
          <div className="h-full bg-luxury-white flex flex-col animate-fade-in">
             <div className="flex-1 overflow-y-auto no-scrollbar px-8 pt-12 lg:pt-20 flex flex-col justify-center">
                <div className="grid grid-cols-2 gap-4 mb-12">
                   <div className="bg-luxury-linen p-6 rounded-2xl flex flex-col items-center justify-center aspect-square shadow-soft">
                      <span className="text-4xl mb-3">🏷️</span>
                      <span className="font-bold text-luxury-green font-serif text-lg">Flash Deals</span>
                   </div>
                   <div className="bg-luxury-mist p-6 rounded-2xl flex flex-col items-center justify-center aspect-square shadow-soft">
                      <span className="text-4xl mb-3">⚡</span>
                      <span className="font-bold text-luxury-charcoal font-serif text-lg">Instant</span>
                   </div>
                </div>
                <h2 className="font-serif text-3xl text-luxury-charcoal mb-4">Real-Time Local Deals</h2>
                <p className="text-luxury-charcoal/60 text-lg leading-relaxed">Never miss a promotion from the shop right around the corner.</p>
             </div>
             <div className="p-8 pt-4 shrink-0 bg-luxury-white z-10">
                <button onClick={handleNext} className="w-full bg-luxury-charcoal text-white py-4 rounded-xl font-medium hover:bg-black transition-colors shadow-card">Continue</button>
             </div>
          </div>
        );
      case 5:
        return (
          <div className="h-full bg-luxury-white flex flex-col animate-fade-in">
             <div className="flex-1 overflow-y-auto no-scrollbar px-8 pt-12 lg:pt-20">
                <h2 className="font-serif text-3xl text-luxury-charcoal mb-2">What are you into?</h2>
                <p className="text-luxury-charcoal/60 mb-10 text-lg">We'll customize your feed based on your interests.</p>
                
                <div className="flex flex-wrap gap-3 pb-6">
                   {INTERESTS.map(interest => (
                      <button 
                        key={interest}
                        onClick={() => toggleInterest(interest)}
                        className={`px-6 py-3 rounded-full border transition-all duration-300 flex items-center gap-2 text-sm font-medium tracking-wide ${selectedInterests.includes(interest) ? 'bg-luxury-green border-luxury-green text-white shadow-lg transform scale-105' : 'border-luxury-border text-luxury-charcoal hover:border-luxury-green'}`}
                      >
                         {interest}
                         {selectedInterests.includes(interest) && <Check className="w-4 h-4" />}
                      </button>
                   ))}
                </div>
             </div>

             <div className="p-8 pt-4 shrink-0 bg-luxury-white z-10">
                <button onClick={handleNext} className="w-full bg-luxury-green text-white py-4 rounded-xl font-medium shadow-floating hover:bg-[#0b3d34] transition-colors text-lg">Start Exploring</button>
             </div>
          </div>
        );
    }
  };

  return (
    <div className="h-full w-full relative overflow-hidden bg-luxury-charcoal">
       {renderContent()}
    </div>
  );
};

export default Onboarding;
