import React, { useState } from 'react';
import { 
  APMCPriceItem, 
  CropType, 
  Language 
} from '../types';
import { translations } from '../i18n/translations';
import { 
  MOCK_APMC_PRICES, 
  MAHARASHTRA_DISTRICTS, 
  CROPS_DATA 
} from '../data/mockAgriData';
import { 
  Search, 
  Filter, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  MapPin, 
  PlusCircle, 
  RefreshCw, 
  Sparkles,
  ArrowUpDown,
  Download
} from 'lucide-react';

interface MandiPriceExplorerProps {
  language: Language;
  onSelectCropToSell: (crop: CropType, district?: string) => void;
}

export const MandiPriceExplorer: React.FC<MandiPriceExplorerProps> = ({
  language,
  onSelectCropToSell
}) => {
  const t = translations[language];
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDistrict, setFilterDistrict] = useState('ALL');
  const [filterCrop, setFilterCrop] = useState('ALL');

  const filteredPrices = MOCK_APMC_PRICES.filter((item) => {
    const matchesSearch = 
      item.mandi.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.district.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDistrict = filterDistrict === 'ALL' || item.district === filterDistrict;
    const matchesCrop = filterCrop === 'ALL' || item.crop === filterCrop;

    return matchesSearch && matchesDistrict && matchesCrop;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-950 text-white rounded-3xl p-6 shadow-xl border border-emerald-500/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-amber-400 text-slate-950 shadow-md">
                <TrendingUp className="w-5 h-5" />
              </span>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-white">
                  Live Maharashtra APMC Mandi Price Directory
                </h1>
                <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
                  Real-time arrival volumes, modal prices, and 24-hour rate trends across 36 districts
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-emerald-200 bg-emerald-950/80 px-3.5 py-2 rounded-xl border border-emerald-600/40">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
            <span>Direct MSAMB Agmarknet Feed • Updated live</span>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-5 pt-4 border-t border-emerald-700/60 grid grid-cols-1 sm:grid-cols-3 gap-3">
          
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-emerald-400 absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              id="input-search-mandi"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Mandi name, crop or district..."
              className="w-full pl-9 pr-3 py-2 text-xs font-semibold text-emerald-950 bg-white rounded-xl focus:ring-2 focus:ring-amber-400 focus:outline-hidden placeholder-slate-400"
            />
          </div>

          {/* District Filter */}
          <div className="relative">
            <select
              id="filter-district-select"
              value={filterDistrict}
              onChange={(e) => setFilterDistrict(e.target.value)}
              className="w-full px-3 py-2 text-xs font-bold text-emerald-950 bg-white rounded-xl focus:ring-2 focus:ring-amber-400 focus:outline-hidden cursor-pointer"
            >
              <option value="ALL">📍 All Maharashtra Districts (36)</option>
              {MAHARASHTRA_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d} District
                </option>
              ))}
            </select>
          </div>

          {/* Crop Filter */}
          <div className="relative">
            <select
              id="filter-crop-select"
              value={filterCrop}
              onChange={(e) => setFilterCrop(e.target.value)}
              className="w-full px-3 py-2 text-xs font-bold text-emerald-950 bg-white rounded-xl focus:ring-2 focus:ring-amber-400 focus:outline-hidden cursor-pointer"
            >
              <option value="ALL">🌾 All Crops & Commodities</option>
              {CROPS_DATA.map((c) => (
                <option key={c.type} value={c.type}>
                  {c.type} ({c.name[language] || c.type})
                </option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Mandi Rates Table */}
      <div className="bg-white rounded-3xl border border-emerald-200 shadow-xs overflow-hidden">
        
        <div className="p-4 sm:p-5 bg-emerald-50/80 border-b border-emerald-100 flex items-center justify-between">
          <div>
            <span className="font-extrabold text-sm sm:text-base text-emerald-950">
              Active APMC Spot Auctions ({filteredPrices.length} Markets)
            </span>
            <p className="text-xs text-slate-500 mt-0.5">
              Click "Sell at this Rate" to lock a verified buyer bid with guaranteed escrow payout.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 text-[11px] uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4 sm:px-6">APMC Mandi & District</th>
                <th className="py-3 px-3">Crop / Commodity</th>
                <th className="py-3 px-3">Min - Max Rate</th>
                <th className="py-3 px-4 font-extrabold text-emerald-950">Modal Rate (₹/Qtl)</th>
                <th className="py-3 px-3">24h Trend</th>
                <th className="py-3 px-3">Arrivals</th>
                <th className="py-3 px-4 text-right">Direct Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredPrices.map((item) => {
                const isUp = item.trend === 'up';
                const isDown = item.trend === 'down';
                const cropName = item.cropLocalName[language] || item.crop;

                return (
                  <tr key={item.id} className="hover:bg-emerald-50/50 transition-colors">
                    
                    {/* Mandi & District */}
                    <td className="py-3.5 px-4 sm:px-6">
                      <div className="font-bold text-slate-900 text-sm">{item.mandi}</div>
                      <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-emerald-700" />
                        <span>{item.district} District</span>
                      </div>
                    </td>

                    {/* Crop */}
                    <td className="py-3.5 px-3">
                      <span className="font-bold text-slate-900">{item.crop}</span>
                      <div className="text-xs text-emerald-700 font-semibold">{cropName}</div>
                    </td>

                    {/* Min - Max */}
                    <td className="py-3.5 px-3 font-mono text-slate-600">
                      ₹{item.minPrice.toLocaleString('en-IN')} - ₹{item.maxPrice.toLocaleString('en-IN')}
                    </td>

                    {/* Modal Price */}
                    <td className="py-3.5 px-4">
                      <div className="font-mono text-base font-extrabold text-emerald-900">
                        ₹{item.modalPrice.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[10px] text-slate-400 font-normal">Per Quintal</div>
                    </td>

                    {/* Daily Change */}
                    <td className="py-3.5 px-3">
                      <div className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-xs font-bold ${
                        isUp ? 'bg-emerald-100 text-emerald-800' : isDown ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {isUp ? <TrendingUp className="w-3 h-3" /> : isDown ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                        <span>{item.dailyChange > 0 ? `+${item.dailyChange}%` : `${item.dailyChange}%`}</span>
                      </div>
                    </td>

                    {/* Arrivals */}
                    <td className="py-3.5 px-3 font-mono text-xs text-slate-600">
                      {item.arrivalsTonnes} MT
                    </td>

                    {/* Action Button */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        id={`btn-sell-crop-mandi-${item.id}`}
                        onClick={() => onSelectCropToSell(item.crop, item.district)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-all cursor-pointer shadow-xs whitespace-nowrap"
                      >
                        <PlusCircle className="w-3.5 h-3.5 text-amber-300" />
                        <span>Sell at this Rate</span>
                      </button>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
};
