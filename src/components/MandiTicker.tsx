import React from 'react';
import { TrendingUp, TrendingDown, Minus, Flame, RefreshCw } from 'lucide-react';
import { MOCK_APMC_PRICES } from '../data/mockAgriData';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface MandiTickerProps {
  language: Language;
  onSelectCrop?: (cropName: string) => void;
}

export const MandiTicker: React.FC<MandiTickerProps> = ({ language, onSelectCrop }) => {
  const t = translations[language];

  return (
    <div className="bg-emerald-950 text-emerald-100 border-y border-emerald-800/60 overflow-hidden relative shadow-inner">
      <div className="flex items-center">
        
        {/* Live Indicator Pill */}
        <div className="z-10 bg-gradient-to-r from-amber-600 to-amber-700 text-white font-extrabold text-xs px-3 sm:px-4 py-2.5 flex items-center gap-1.5 shadow-md shrink-0 uppercase tracking-wider">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <span className="hidden sm:inline font-bold">APMC LIVE</span>
          <span className="sm:hidden font-bold">LIVE</span>
        </div>

        {/* Continuous Marquee Ticker */}
        <div className="flex items-center overflow-x-auto no-scrollbar whitespace-nowrap py-2.5 px-4 space-x-6 animate-none scroll-smooth">
          {MOCK_APMC_PRICES.map((item) => {
            const cropName = item.cropLocalName[language] || item.crop;
            const isUp = item.trend === 'up';
            const isDown = item.trend === 'down';

            return (
              <div
                key={item.id}
                id={`ticker-item-${item.id}`}
                onClick={() => onSelectCrop && onSelectCrop(item.crop)}
                className="inline-flex items-center gap-2 bg-emerald-900/40 hover:bg-emerald-800/60 border border-emerald-700/40 px-3 py-1 rounded-lg text-xs transition-colors cursor-pointer group shrink-0"
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-white group-hover:text-amber-300 transition-colors">
                    {item.mandi.split(' ')[0]}
                  </span>
                  <span className="text-emerald-300 font-semibold">
                    ({cropName})
                  </span>
                </div>

                <div className="flex items-center gap-1 font-mono font-bold text-amber-300">
                  <span>₹{item.modalPrice.toLocaleString('en-IN')}</span>
                  <span className="text-[10px] text-emerald-400 font-normal">/{t.quintal}</span>
                </div>

                <div
                  className={`flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    isUp
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : isDown
                      ? 'bg-rose-500/20 text-rose-300'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {isUp ? (
                    <TrendingUp className="w-3 h-3 mr-0.5 inline" />
                  ) : isDown ? (
                    <TrendingDown className="w-3 h-3 mr-0.5 inline" />
                  ) : (
                    <Minus className="w-3 h-3 mr-0.5 inline" />
                  )}
                  {item.dailyChange > 0 ? `+${item.dailyChange}%` : `${item.dailyChange}%`}
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Refresh Icon */}
        <div className="hidden lg:flex items-center gap-1 text-[11px] text-emerald-400 px-3 border-l border-emerald-800/80 shrink-0">
          <RefreshCw className="w-3 h-3 animate-spin text-amber-400" />
          <span>Synced 2m ago</span>
        </div>

      </div>
    </div>
  );
};
