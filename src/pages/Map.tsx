import React from 'react';
import { MapPin, Navigation, Search, Filter, Layers } from 'lucide-react';

const kindergartens = [
  { id: 1, name: '№1 "Quyoshcha" MTT', address: 'Toshkent sh., Yunusobod tumani, 4-kvartal', status: 'active', children: 120 },
  { id: 2, name: '№24 "Yulduzcha" MTT', address: 'Toshkent sh., Mirzo Ulug\'bek tumani, Buyuk Ipak Yo\'li', status: 'active', children: 85 },
  { id: 3, name: '№12 "Kamalak" MTT', address: 'Toshkent sh., Chilonzor tumani, 2-kvartal', status: 'warning', children: 150 },
  { id: 4, name: '№5 "G\'uncha" MTT', address: 'Toshkent sh., Shayxontohur tumani, Labzak', status: 'active', children: 95 },
];

export default function MapView() {
  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">MTTlar Xaritasi</h2>
          <p className="text-slate-500">Hududlar bo'yicha bog'chalar joylashuvi va holati.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="MTT qidirish..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
          <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        {/* Map Area (Placeholder for real map) */}
        <div className="flex-1 bg-slate-100 rounded-3xl border border-slate-200 relative overflow-hidden shadow-inner">
          {/* Mock Map Background */}
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}></div>
          
          {/* Mock Map Pins */}
          <div className="absolute top-1/4 left-1/3 group cursor-pointer">
            <div className="bg-emerald-600 text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
              <MapPin size={24} />
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white px-3 py-1.5 rounded-lg shadow-xl border border-slate-100 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <p className="text-xs font-bold text-slate-900">№1 "Quyoshcha" MTT</p>
            </div>
          </div>

          <div className="absolute top-1/2 left-2/3 group cursor-pointer">
            <div className="bg-amber-500 text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
              <MapPin size={24} />
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white px-3 py-1.5 rounded-lg shadow-xl border border-slate-100 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <p className="text-xs font-bold text-slate-900">№12 "Kamalak" MTT</p>
            </div>
          </div>

          <div className="absolute bottom-1/4 left-1/2 group cursor-pointer">
            <div className="bg-emerald-600 text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
              <MapPin size={24} />
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white px-3 py-1.5 rounded-lg shadow-xl border border-slate-100 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <p className="text-xs font-bold text-slate-900">№24 "Yulduzcha" MTT</p>
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute bottom-6 right-6 flex flex-col gap-2">
            <button className="p-3 bg-white rounded-xl shadow-lg border border-slate-100 text-slate-600 hover:bg-slate-50">
              <Navigation size={20} />
            </button>
            <button className="p-3 bg-white rounded-xl shadow-lg border border-slate-100 text-slate-600 hover:bg-slate-50">
              <Layers size={20} />
            </button>
          </div>

          {/* Map Info Overlay */}
          <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/20 max-w-xs">
            <h4 className="font-bold text-slate-900 mb-1">Toshkent shahri</h4>
            <p className="text-xs text-slate-500 mb-3">Jami 42 ta faol MTT aniqlandi.</p>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-[10px] font-bold text-slate-600 uppercase">Normal</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <span className="text-[10px] font-bold text-slate-600 uppercase">Diqqat</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar List */}
        <div className="w-full lg:w-80 flex flex-col gap-4 overflow-y-auto pr-2">
          {kindergartens.map((mtt) => (
            <div key={mtt.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:border-emerald-200 transition-all cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{mtt.name}</h4>
                <div className={`w-2 h-2 rounded-full ${mtt.status === 'active' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
              </div>
              <p className="text-xs text-slate-500 mb-3 line-clamp-1">{mtt.address}</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase">{mtt.children} bola</span>
                <button className="text-xs font-bold text-emerald-600 hover:underline">Batafsil</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
