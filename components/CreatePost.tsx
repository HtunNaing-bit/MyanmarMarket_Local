import React from 'react';
import { X, Image, MapPin, Tag, Video } from 'lucide-react';

interface CreatePostProps {
  onCancel: () => void;
  onPost: () => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ onCancel, onPost }) => {
  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col animate-slide-up">
       <div className="px-6 pt-12 pb-4 border-b border-luxury-border flex justify-between items-center bg-white/90 backdrop-blur-md sticky top-0 z-10">
          <button onClick={onCancel}>
             <X className="w-6 h-6 text-luxury-charcoal hover:rotate-90 transition-transform" />
          </button>
          <span className="font-serif font-bold text-lg text-luxury-charcoal">Studio</span>
          <button onClick={onPost} className="text-white font-bold text-sm bg-luxury-green px-5 py-2 rounded-full hover:bg-luxury-charcoal transition-colors shadow-sm">Publish</button>
       </div>

       <div className="flex-1 bg-luxury-white p-6 space-y-8 overflow-y-auto">
          {/* Media Upload */}
          <div className="w-full h-80 bg-luxury-mist rounded-[2rem] border-2 border-dashed border-luxury-border flex flex-col items-center justify-center text-luxury-charcoal/40 gap-4 hover:border-luxury-green/50 hover:bg-luxury-green/5 transition-all cursor-pointer group">
             <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform">
                <Image className="w-8 h-8 text-luxury-charcoal" />
             </div>
             <div className="text-center">
                <span className="text-sm font-medium block text-luxury-charcoal group-hover:text-luxury-green transition-colors">Add Photos or Video</span>
                <span className="text-[10px] uppercase tracking-wide">Supports 4K • 60fps</span>
             </div>
          </div>

          <div className="space-y-6">
             <div>
                <textarea placeholder="Write a caption..." className="w-full bg-transparent p-2 text-2xl font-serif text-luxury-charcoal placeholder-luxury-charcoal/20 outline-none resize-none h-32" />
             </div>
             
             <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-luxury-border shadow-sm text-luxury-charcoal/60 hover:text-luxury-charcoal transition-colors hover:border-luxury-green/30">
                   <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5" />
                      <span className="font-medium">Add Location</span>
                   </div>
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-luxury-border shadow-sm text-luxury-charcoal/60 hover:text-luxury-charcoal transition-colors hover:border-luxury-green/30">
                   <div className="flex items-center gap-3">
                      <Tag className="w-5 h-5" />
                      <span className="font-medium">Tag Product or Category</span>
                   </div>
                </button>
             </div>
          </div>
       </div>
    </div>
  );
};

export default CreatePost;