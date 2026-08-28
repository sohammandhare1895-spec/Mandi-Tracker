import React, { useState } from 'react';
import { 
  CropType, 
  Language 
} from '../types';
import { translations } from '../i18n/translations';
import { 
  AI_PREDICTIONS, 
  CROPS_DATA, 
  MAHARASHTRA_DISTRICTS, 
  MOCK_APMC_PRICES 
} from '../data/mockAgriData';
import { 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  ShieldCheck, 
  CloudRain, 
  ArrowUpRight, 
  ArrowDownRight, 
  CheckCircle2, 
  Ship, 
  Factory, 
  RefreshCw,
  Zap,
  Info
} from 'lucide-react';

interface AIForecastProps {
  language: Language;
  onLaunchSellForCrop: (crop: CropType) => void;
}

export const AIPriceForecastTool: React.FC<AIForecastProps> = ({
  language,
  onLaunchSellForCrop
}) => {
  const t = translations[language];
  const [selectedCrop, setSelectedCrop] = useState<CropType>('Onion');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Nashik');
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const prediction = AI_PREDICTIONS[selectedCrop] || AI_PREDICTIONS['Onion'];
  const isHold = prediction.recommendation === 'HOLD';

  const handleSimulateModel = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-950 text-white rounded-3xl p-6 shadow-xl border border-emerald-500/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-amber-400 text-slate-950 shadow-md">
                <Sparkles className="w-5 h-5" />
              </span>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-white">
                  AI-Powered APMC Price Intelligence & Predictive Advisory
                </h1>
                <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
                  Agmarknet historical models combined with IMD precipitation data & Port container logistics
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleSimulateModel}
            disabled={isSimulating}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-950/80 hover:bg-emerald-950 border border-emerald-500/40 text-amber-300 text-xs font-bold transition-all cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
            <span>{isSimulating ? 'Recalculating AI Weights...' : 'Re-run ML Simulation'}</span>
          </button>
        </div>

        {/* Crop Selector Strip */}
        <div className="mt-5 pt-4 border-t border-emerald-700/60 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {CROPS_DATA.map((c) => {
            const isSelected = selectedCrop === c.type;
            const cropName = c.name[language] || c.type;

            return (
              <button
                key={c.type}
                id={`forecast-crop-tab-${c.type}`}
                onClick={() => setSelectedCrop(c.type)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950 shadow-md ring-2 ring-emerald-400'
                    : 'bg-emerald-950/60 hover:bg-emerald-900 text-emerald-200 border border-emerald-700/40'
                }`}
              >
                <span>{c.type}</span>
                <span className={`text-[10px] ${isSelected ? 'text-slate-800' : 'text-emerald-400'}`}>
                  ({cropName.split(' ')[0]})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Intelligence Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Forecast & Recommendation */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Highlight Forecast Card */}
          <div className="bg-white p-5 rounded-3xl border border-emerald-200 shadow-xs space-y-4">
            
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs text-slate-500 font-bold uppercase">Target Crop Analysis</span>
                <h3 className="text-xl font-extrabold text-emerald-950">
                  {selectedCrop} Price Forecast (4-Day Window)
                </h3>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{prediction.confidence}% ML Precision</span>
              </div>
            </div>

            {/* Price Numbers Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] font-semibold text-slate-500 uppercase">Today's Spot Rate</span>
                <div className="text-2xl font-mono font-extrabold text-slate-900 mt-1">
                  ₹{prediction.todayAvg.toLocaleString('en-IN')}
                </div>
                <div className="text-[11px] text-slate-500">Mandi Benchmark</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200">
                <span className="text-[11px] font-bold text-amber-800 uppercase">AI Projected (Day +4)</span>
                <div className="text-2xl font-mono font-extrabold text-amber-900 mt-1 flex items-center gap-1">
                  <span>₹{prediction.forecast4Days.toLocaleString('en-IN')}</span>
                  {prediction.expectedDiffPercent > 0 ? (
                    <ArrowUpRight className="w-4 h-4 text-emerald-600 inline" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-rose-600 inline" />
                  )}
                </div>
                <div className="text-[11px] font-bold text-emerald-700">
                  {prediction.expectedDiffPercent > 0 ? `+${prediction.expectedDiffPercent}% upside` : `${prediction.expectedDiffPercent}% decline`}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 col-span-2 sm:col-span-1">
                <span className="text-[11px] font-bold text-emerald-800 uppercase">Recommendation</span>
                <div className={`text-sm font-extrabold mt-1.5 px-2.5 py-1 rounded-lg inline-block ${
                  isHold ? 'bg-amber-400 text-slate-950 font-black' : 'bg-emerald-800 text-white'
                }`}>
                  {isHold ? '⚡ HOLD HARVEST' : '⚡ SELL IMMEDIATELY'}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">
                  {isHold ? 'Expected gain: +₹250-₹350/Qtl' : 'Avoid arrivals price crash'}
                </div>
              </div>
            </div>

            {/* 7-Day Chart Visualizer */}
            <div className="pt-2">
              <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Projected 7-Day Trajectory & Confidence Cone
              </div>

              <div className="grid grid-cols-7 gap-2 pt-2">
                {prediction.historical7Days.map((step, idx) => {
                  const isProjected = step.projected;
                  const isToday = step.day === 'Today';
                  const heightPercent = Math.min(100, Math.max(30, ((step.price - 1000) / 4000) * 100));

                  return (
                    <div key={idx} className="flex flex-col items-center gap-1">
                      <span className="text-[10px] font-mono font-bold text-slate-800">
                        ₹{step.price}
                      </span>
                      <div className="w-full bg-slate-100 rounded-t-lg h-24 flex items-end p-1">
                        <div
                          style={{ height: `${heightPercent}%` }}
                          className={`w-full rounded-md transition-all ${
                            isProjected
                              ? 'bg-amber-500'
                              : isToday
                              ? 'bg-emerald-800 ring-2 ring-emerald-500'
                              : 'bg-emerald-600'
                          }`}
                        />
                      </div>
                      <span className={`text-[10px] ${isToday ? 'font-extrabold text-emerald-950 underline' : 'text-slate-500'}`}>
                        {step.day}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Launch CTA */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Ready to capitalize on current rates?
              </span>
              <button
                type="button"
                id="btn-launch-sell-wizard-from-forecast"
                onClick={() => onLaunchSellForCrop(selectedCrop)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-all cursor-pointer shadow-md"
              >
                <span>List {selectedCrop} for Sale Now</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              </button>
            </div>

          </div>

        </div>

        {/* Right Column: Market Catalysts & Signals */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Key Catalysts Card */}
          <div className="bg-white p-5 rounded-3xl border border-emerald-200 shadow-xs space-y-3.5">
            <h3 className="font-extrabold text-sm sm:text-base text-emerald-950 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-600" />
              <span>Key Price Drivers & Supply Catalysts</span>
            </h3>

            <p className="text-xs text-slate-700 leading-relaxed bg-emerald-50/60 p-3 rounded-xl border border-emerald-100">
              {prediction.reasonKey}
            </p>

            <div className="space-y-2">
              {prediction.reasons.map((reason, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 flex items-start gap-2"
                >
                  <span className="mt-0.5">{reason}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Real-time Weather & Agro Alerts */}
          <div className="p-4 rounded-3xl bg-emerald-900 text-white shadow-md space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-xs">
                <CloudRain className="w-4 h-4 text-amber-400" />
                <span>IMD Rainfall & Moisture Advisory</span>
              </div>
              <span className="text-[10px] bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded font-mono">
                {selectedDistrict} District
              </span>
            </div>
            <p className="text-xs text-emerald-200 leading-relaxed font-normal">
              Precipitation expected in 48 hours across North Maharashtra belts. Farmers are advised to harvest standing mature onion and soybean lots before weekend rains to prevent moisture discounts.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
