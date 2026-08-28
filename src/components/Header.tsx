import React from 'react';
import { 
  Sprout, 
  Languages, 
  MapPin, 
  TrendingUp, 
  ShieldCheck, 
  Truck, 
  Users, 
  ShoppingBag, 
  Sparkles,
  FileCheck,
  PlusCircle
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';
import { MAHARASHTRA_DISTRICTS } from '../data/mockAgriData';

interface HeaderProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  selectedDistrict: string;
  onDistrictChange: (district: string) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onStartSellWizard: () => void;
  ordersCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  onLanguageChange,
  selectedDistrict,
  onDistrictChange,
  activeTab,
  onTabChange,
  onStartSellWizard,
  ordersCount
}) => {
  const t = translations[currentLanguage];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-900/10 shadow-xs">
      {/* Top Notification / SIH 2026 Bar */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white text-xs px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-medium tracking-wide">
          <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold border border-amber-400/30 text-[10px] uppercase tracking-wider">
            SIH 2026
          </span>
          <span className="hidden sm:inline">🌾 Government of Maharashtra & MSAMB Direct Farmer Integration</span>
          <span className="sm:hidden">AgriConnect Farmer Portal</span>
        </div>
        
        <div className="flex items-center gap-4 text-emerald-100">
          <div className="flex items-center gap-1.5 text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-semibold text-white">100% Escrow Protected</span>
          </div>
          <div className="h-3 w-px bg-emerald-700 hidden md:block" />
          <div className="hidden md:flex items-center gap-1 text-[11px] text-emerald-200">
            <span>Kisan Helpline:</span>
            <span className="font-bold text-amber-300">1800-180-1551</span>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          
          {/* Logo & Portal Identity */}
          <div 
            id="portal-logo-btn"
            onClick={() => onTabChange('dashboard')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center text-white shadow-md shadow-emerald-800/20 group-hover:scale-105 transition-transform duration-200">
              <Sprout className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-emerald-950">
                  Agri<span className="text-amber-600 font-extrabold">Connect</span>
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                  MH Portal
                </span>
              </div>
              <p className="text-[11px] text-emerald-800/80 font-medium hidden sm:block">
                {t.portalSubtitle}
              </p>
            </div>
          </div>

          {/* Quick Controls: District Selector & Language Dropdown */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* District Selector */}
            <div className="relative hidden md:flex items-center">
              <MapPin className="w-4 h-4 text-emerald-700 absolute left-2.5 pointer-events-none" />
              <select
                id="header-district-select"
                value={selectedDistrict}
                onChange={(e) => onDistrictChange(e.target.value)}
                className="pl-8 pr-7 py-1.5 text-xs font-semibold text-emerald-950 bg-emerald-50/80 hover:bg-emerald-100/80 border border-emerald-300/60 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-emerald-600 transition-colors appearance-none cursor-pointer"
              >
                {MAHARASHTRA_DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    📍 {dist}
                  </option>
                ))}
              </select>
            </div>

            {/* Language Selector Dropdown */}
            <div className="relative flex items-center">
              <Languages className="w-4 h-4 text-emerald-700 absolute left-2.5 pointer-events-none" />
              <select
                id="header-language-select"
                value={currentLanguage}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                className="pl-8 pr-7 py-1.5 text-xs font-bold text-emerald-950 bg-amber-50 hover:bg-amber-100 border border-amber-300/80 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-amber-500 transition-colors appearance-none cursor-pointer"
              >
                <option value="en">English (EN)</option>
                <option value="mr">मराठी (MR)</option>
                <option value="hi">हिन्दी (HI)</option>
              </select>
            </div>

            {/* Primary Action Button: "List New Crop for Sale" */}
            <button
              id="header-sell-crop-cta"
              onClick={onStartSellWizard}
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white text-xs sm:text-sm font-bold px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl shadow-md shadow-emerald-900/20 active:scale-95 transition-all duration-150 border border-emerald-600/40 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 text-amber-300" />
              <span className="whitespace-nowrap">{t.btnSellCrop}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-2 border-t border-emerald-900/5 text-xs sm:text-sm font-semibold text-slate-600">
          <button
            id="tab-btn-dashboard"
            onClick={() => onTabChange('dashboard')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'dashboard'
                ? 'bg-emerald-800 text-white shadow-xs font-bold'
                : 'hover:bg-emerald-50 hover:text-emerald-900'
            }`}
          >
            <Sprout className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>

          <button
            id="tab-btn-forecast"
            onClick={() => onTabChange('forecast')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'forecast'
                ? 'bg-emerald-800 text-white shadow-xs font-bold'
                : 'hover:bg-emerald-50 hover:text-emerald-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.btnCheckForecast}</span>
          </button>

          <button
            id="tab-btn-mandi"
            onClick={() => onTabChange('mandi')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'mandi'
                ? 'bg-emerald-800 text-white shadow-xs font-bold'
                : 'hover:bg-emerald-50 hover:text-emerald-900'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Live APMC Mandis</span>
          </button>

          <button
            id="tab-btn-bids"
            onClick={() => onTabChange('bids')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'bids'
                ? 'bg-emerald-800 text-white shadow-xs font-bold'
                : 'hover:bg-emerald-50 hover:text-emerald-900'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{t.btnViewBids}</span>
          </button>

          <button
            id="tab-btn-fpo"
            onClick={() => onTabChange('fpo')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'fpo'
                ? 'bg-emerald-800 text-white shadow-xs font-bold'
                : 'hover:bg-emerald-50 hover:text-emerald-900'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>{t.btnFPOAggregation}</span>
          </button>

          <button
            id="tab-btn-logistics"
            onClick={() => onTabChange('logistics')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'logistics'
                ? 'bg-emerald-800 text-white shadow-xs font-bold'
                : 'hover:bg-emerald-50 hover:text-emerald-900'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>{t.btnBookLogistics}</span>
          </button>

          <button
            id="tab-btn-orders"
            onClick={() => onTabChange('orders')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer ml-auto ${
              activeTab === 'orders'
                ? 'bg-emerald-800 text-white shadow-xs font-bold'
                : 'hover:bg-emerald-50 hover:text-emerald-900'
            }`}
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>My Deals & Gatepass</span>
            {ordersCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-extrabold text-[10px] flex items-center justify-center">
                {ordersCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};
