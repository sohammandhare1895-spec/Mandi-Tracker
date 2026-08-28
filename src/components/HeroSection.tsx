import React from 'react';
import { 
  PlusCircle, 
  Sparkles, 
  ShoppingBag, 
  Truck, 
  ShieldCheck, 
  TrendingUp, 
  CloudSun, 
  CheckCircle2, 
  ArrowRight,
  Clock,
  Coins,
  Building2,
  Users,
  Award
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface HeroSectionProps {
  language: Language;
  selectedDistrict: string;
  onStartSellWizard: () => void;
  onOpenForecast: () => void;
  onOpenBids: () => void;
  onOpenLogistics: () => void;
  onOpenFPO: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  selectedDistrict,
  onStartSellWizard,
  onOpenForecast,
  onOpenBids,
  onOpenLogistics,
  onOpenFPO
}) => {
  const t = translations[language];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-900 via-emerald-800 to-emerald-950 text-white pt-8 pb-12 px-4 sm:px-6 lg:px-8 shadow-xl">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Top SIH & Accreditation Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-700/60 border border-emerald-500/30 text-emerald-200 text-xs font-semibold backdrop-blur-xs">
            <Award className="w-3.5 h-3.5 text-amber-300" />
            <span>{t.sihBadge}</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-emerald-200 bg-emerald-900/80 px-3 py-1 rounded-full border border-emerald-700/50">
            <CloudSun className="w-3.5 h-3.5 text-amber-400" />
            <span>{selectedDistrict} Weather: <strong className="text-white">28°C</strong> • Clear sky • Humidity 58%</span>
          </div>
        </div>

        {/* Main Hero Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          
          <div className="lg:col-span-8 space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {t.heroHeading}
            </h1>
            <p className="text-emerald-100/90 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
              {t.heroSubheading}
            </p>

            {/* Micro Highlights Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-800/80 border border-emerald-600/40 text-xs font-medium text-emerald-100">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                Zero Commission Middlemen
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-800/80 border border-emerald-600/40 text-xs font-medium text-emerald-100">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                RBI-Regulated Escrow Advance
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-800/80 border border-emerald-600/40 text-xs font-medium text-emerald-100">
                <Truck className="w-3.5 h-3.5 text-amber-400" />
                Farmgate Pickup in 60 Mins
              </span>
            </div>
          </div>

          {/* Quick Stat Summary Panel */}
          <div className="lg:col-span-4 bg-emerald-950/70 border border-emerald-600/30 rounded-2xl p-5 backdrop-blur-md shadow-lg space-y-4">
            <div className="flex items-center justify-between border-b border-emerald-800/80 pb-3">
              <span className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">Maharashtra Farmer Impact</span>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full font-bold">LIVE METRICS</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-left">
              <div className="p-2.5 rounded-xl bg-emerald-900/60 border border-emerald-700/40">
                <div className="text-xs text-emerald-300 font-medium">{t.statFarmers}</div>
                <div className="text-lg font-extrabold text-white mt-0.5">18,450+</div>
                <div className="text-[10px] text-emerald-400 font-semibold">Across 36 Districts</div>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-900/60 border border-emerald-700/40">
                <div className="text-xs text-emerald-300 font-medium">{t.statVolume}</div>
                <div className="text-lg font-extrabold text-amber-300 mt-0.5">₹48.2 Cr</div>
                <div className="text-[10px] text-emerald-400 font-semibold">Net Payouts Paid</div>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-900/60 border border-emerald-700/40">
                <div className="text-xs text-emerald-300 font-medium">{t.statBuyers}</div>
                <div className="text-lg font-extrabold text-white mt-0.5">1,250+</div>
                <div className="text-[10px] text-emerald-400 font-semibold">APMC & Corporates</div>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-900/60 border border-emerald-700/40">
                <div className="text-xs text-emerald-300 font-medium">{t.statEscrow}</div>
                <div className="text-lg font-extrabold text-emerald-300 mt-0.5">100%</div>
                <div className="text-[10px] text-emerald-400 font-semibold">Zero Payment Default</div>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Primary Quick Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: List New Crop for Sale (Primary Hero Card) */}
          <div
            id="card-list-crop"
            onClick={onStartSellWizard}
            className="group relative bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 rounded-2xl p-5 shadow-lg shadow-amber-950/30 text-slate-950 cursor-pointer hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 border-2 border-amber-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center mb-3 shadow-md">
                <PlusCircle className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-slate-950 text-white uppercase tracking-wider inline-block mb-1">
                Core 6-Step Flow
              </span>
              <h2 className="text-lg font-extrabold text-slate-950 leading-tight">
                {t.btnSellCrop}
              </h2>
              <p className="text-xs text-slate-900/90 font-medium mt-1">
                Upload crop, get AI advisory, select top buyer bids, and lock Escrow in minutes.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-amber-600/30 flex items-center justify-between text-xs font-bold text-slate-950 group-hover:underline">
              <span>Start 6-Step Wizard</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: AI Price Forecast */}
          <div
            id="card-ai-forecast"
            onClick={onOpenForecast}
            className="group bg-emerald-950/80 hover:bg-emerald-900/90 border border-emerald-600/40 rounded-2xl p-5 shadow-md text-white cursor-pointer hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-800 text-amber-300 flex items-center justify-center mb-3 border border-emerald-500/40 shadow-xs">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-800 text-emerald-200 uppercase tracking-wider inline-block mb-1">
                ML Predictions
              </span>
              <h2 className="text-base font-bold text-white leading-tight">
                {t.btnCheckForecast}
              </h2>
              <p className="text-xs text-emerald-200/80 font-normal mt-1">
                7-Day Agmarknet & NCDEX forecasts with "HOLD" vs "SELL NOW" window advisory.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-emerald-800 flex items-center justify-between text-xs font-semibold text-amber-300 group-hover:underline">
              <span>Explore Forecasts</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: View Active Bids */}
          <div
            id="card-view-bids"
            onClick={onOpenBids}
            className="group bg-emerald-950/80 hover:bg-emerald-900/90 border border-emerald-600/40 rounded-2xl p-5 shadow-md text-white cursor-pointer hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-800 text-amber-300 flex items-center justify-center mb-3 border border-emerald-500/40 shadow-xs">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-800 text-emerald-200 uppercase tracking-wider inline-block mb-1">
                12 Live Deals Today
              </span>
              <h2 className="text-base font-bold text-white leading-tight">
                {t.btnViewBids}
              </h2>
              <p className="text-xs text-emerald-200/80 font-normal mt-1">
                Direct quotes from BigBasket, ITC, Reliance Retail, and certified Maharashtra exporters.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-emerald-800 flex items-center justify-between text-xs font-semibold text-amber-300 group-hover:underline">
              <span>Browse Buyer Quotes</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 4: Book Logistics & Storage */}
          <div
            id="card-book-logistics"
            onClick={onOpenLogistics}
            className="group bg-emerald-950/80 hover:bg-emerald-900/90 border border-emerald-600/40 rounded-2xl p-5 shadow-md text-white cursor-pointer hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-800 text-amber-300 flex items-center justify-center mb-3 border border-emerald-500/40 shadow-xs">
                <Truck className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-800 text-emerald-200 uppercase tracking-wider inline-block mb-1">
                Fleet & Cold-Chain
              </span>
              <h2 className="text-base font-bold text-white leading-tight">
                {t.btnBookLogistics}
              </h2>
              <p className="text-xs text-emerald-200/80 font-normal mt-1">
                Instantly summon nearby pickup trucks or reserve WDRA subsidized Cold Storage.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-emerald-800 flex items-center justify-between text-xs font-semibold text-amber-300 group-hover:underline">
              <span>Find Trucks & Storage</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
