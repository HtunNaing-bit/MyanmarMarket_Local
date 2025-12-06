import React from 'react';
import { BarChart, Bar, XAxis, ResponsiveContainer } from 'recharts';
import { TrendingUp, Package, DollarSign, Eye, Settings, ArrowUpRight } from 'lucide-react';

const data = [
  { name: 'M', sales: 40 },
  { name: 'T', sales: 30 },
  { name: 'W', sales: 68 },
  { name: 'T', sales: 27 },
  { name: 'F', sales: 50 },
  { name: 'S', sales: 80 },
  { name: 'S', sales: 60 },
];

const SellerDashboard: React.FC = () => {
  return (
    <div className="h-full w-full bg-luxury-white overflow-y-auto pb-24 text-luxury-charcoal no-scrollbar">
       <div className="px-6 pt-12 mb-8 flex justify-between items-start">
          <div>
            <h1 className="font-serif text-3xl font-bold mb-1">Dashboard</h1>
            <p className="text-luxury-charcoal/50 text-sm">Hlaing Tharyar Store • <span className="text-luxury-green font-bold">Verified</span></p>
          </div>
          <button className="p-2 border border-luxury-border rounded-full hover:bg-luxury-mist bg-white">
             <Settings className="w-5 h-5 text-luxury-charcoal" />
          </button>
       </div>

       {/* Revenue Card */}
       <div className="px-6 mb-8">
          <div className="bg-luxury-charcoal text-white p-8 rounded-[2rem] shadow-floating relative overflow-hidden group">
             <div className="relative z-10">
                 <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-2">Total Revenue (Today)</p>
                 <div className="flex items-end justify-between">
                    <h2 className="text-4xl font-serif">68,000 <span className="text-xl font-sans font-light opacity-50">Ks</span></h2>
                    <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-white flex items-center gap-1 border border-white/10">
                       <TrendingUp className="w-3 h-3" /> +12%
                    </div>
                 </div>
             </div>
             {/* Abstract Decor */}
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-luxury-green/40 rounded-full blur-3xl group-hover:bg-luxury-green/60 transition-colors duration-500"></div>
          </div>
       </div>

       {/* Quick Stats */}
       <div className="px-6 grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-luxury-border shadow-sm flex flex-col justify-between h-28">
             <div className="flex items-center gap-2 text-luxury-charcoal/50">
                <Eye className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Store Views</span>
             </div>
             <p className="text-3xl font-serif font-bold text-luxury-charcoal">1,240</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-luxury-border shadow-sm flex flex-col justify-between h-28">
             <div className="flex items-center gap-2 text-luxury-charcoal/50">
                <Package className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Orders</span>
             </div>
             <p className="text-3xl font-serif font-bold text-luxury-charcoal">12</p>
          </div>
       </div>

       {/* Chart */}
       <div className="px-6 mb-8">
          <div className="bg-white p-6 rounded-[2rem] border border-luxury-border shadow-card">
             <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-sm text-luxury-charcoal">Weekly Performance</h3>
                <button className="p-1 rounded bg-luxury-mist"><ArrowUpRight className="w-4 h-4 text-luxury-charcoal" /></button>
             </div>
             <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={data}>
                      <XAxis dataKey="name" fontSize={12} axisLine={false} tickLine={false} tick={{fill: '#999'}} dy={10} />
                      <Bar dataKey="sales" fill="#141414" radius={[6, 6, 6, 6]} barSize={12} />
                   </BarChart>
                </ResponsiveContainer>
             </div>
          </div>
       </div>

       {/* Actions */}
       <div className="px-6">
          <h3 className="font-serif text-lg font-bold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
             <button className="bg-luxury-linen p-4 rounded-2xl flex flex-col items-center justify-center gap-2 h-32 hover:bg-luxury-green hover:text-white transition-colors group shadow-sm">
                <Package className="w-6 h-6 opacity-50 group-hover:opacity-100" />
                <span className="text-sm font-medium">Manage Items</span>
             </button>
             <button className="bg-luxury-mist p-4 rounded-2xl flex flex-col items-center justify-center gap-2 h-32 hover:bg-luxury-green hover:text-white transition-colors group shadow-sm">
                <DollarSign className="w-6 h-6 opacity-50 group-hover:opacity-100" />
                <span className="text-sm font-medium">Payouts</span>
             </button>
          </div>
       </div>
    </div>
  );
};

export default SellerDashboard;