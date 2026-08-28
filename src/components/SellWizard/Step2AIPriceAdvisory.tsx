import React from 'react';
import { 
  CropListingDraft, 
  Language 
} from '../../types';
import { translations } from '../../i18n/translations';
import { AI_PREDICTIONS } from '../../data/mockAgriData';
import { 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  ShieldCheck, 
  Info, 
  ArrowUpRight, 
  ArrowDownRight, 
  CheckCircle2, 
  Coins, 
  AlertTriangle,
  Lightbulb
} from 'lucide-react';

interface Step2Props {
  draft: CropListingDraft;
  language: Language;
}

export const Step2AIPriceAdvisory: React.FC<Step2Props> = ({ draft, language }) => {
  const t = translations[language];
  const prediction = AI_PREDICTIONS[draft.crop] || AI_PREDICTIONS['Onion'];

  const quantityQuintals = draft.unit === 'Tons' ? draft.quantity * 10 : draft.quantity;
  const todayLotValue = quantityQuintals * prediction.todayAvg;
  const forecastLotValue = quantityQuintals * prediction.forecast4Days;
  const differenceValue = forecastLotValue - todayLotValue;
  const isHold = prediction.recommendation === 'HOLD';

  return (
    <div className="space-y-6">
      
      {/* 1. Primary AI Intelligence Banner */}
      <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-950 text-white rounded-2xl p-5 shadow-lg border border-emerald-500/30 relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm sm:text-base text-white">
                {t.aiAdvisoryHeader}
              </h2>
              <p className="text-xs text-emerald-200">
                Grounded on Agmarknet historical trends + IMD rainfall data + NCDEX spot futures
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-600/50 text-xs font-bold text-amber-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{prediction.confidence}% ML Confidence</span>
          </div>
        </div>

        {/* Core Price Metric Comparison */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
          
          {/* Today's Price */}
          <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-700/50">
            <div className="text-[11px] font-semibold text-emerald-300 uppercase tracking-wider">
              {t.todayMandiPrice}
            </div>
            <div className="text-xl sm:text-2xl font-mono font-extrabold text-white mt-1">
              ₹{prediction.todayAvg.toLocaleString('en-IN')}
              <span className="text-xs text-emerald-300 font-normal"> /Qtl</span>
            </div>
            <div className="text-[11px] text-emerald-300/80 mt-0.5">
              Current Mandi Spot Average
            </div>
          </div>

          {/* AI 4-Day Forecast */}
          <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-700/50">
            <div className="text-[11px] font-semibold text-amber-300 uppercase tracking-wider">
              {t.predicted3Days}
            </div>
            <div className="text-xl sm:text-2xl font-mono font-extrabold text-amber-300 mt-1 flex items-center gap-1.5">
              <span>₹{prediction.forecast4Days.toLocaleString('en-IN')}</span>
              <span className="text-xs text-emerald-300 font-normal"> /Qtl</span>
              {prediction.expectedDiffPercent > 0 ? (
                <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 flex items-center">
                  <ArrowUpRight className="w-3 h-3" />
                  +{prediction.expectedDiffPercent}%
                </span>
              ) : (
                <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 flex items-center">
                  <ArrowDownRight className="w-3 h-3" />
                  {prediction.expectedDiffPercent}%
                </span>
              )}
            </div>
            <div className="text-[11px] text-emerald-300/80 mt-0.5">
              Projected Range: ₹{prediction.forecast4Days - 80} - ₹{prediction.forecast4Days + 90}
            </div>
          </div>

          {/* Potential Impact on Farmer's Lot */}
          <div className={`p-3.5 rounded-xl border ${
            isHold ? 'bg-amber-500/20 border-amber-400/60' : 'bg-emerald-900/60 border-emerald-700/50'
          }`}>
            <div className="text-[11px] font-semibold text-amber-200 uppercase tracking-wider">
              Estimated Lot Impact ({quantityQuintals} Qtl)
            </div>
            <div className="text-xl sm:text-2xl font-mono font-extrabold text-white mt-1">
              {differenceValue >= 0 ? `+₹${differenceValue.toLocaleString('en-IN')}` : `-₹${Math.abs(differenceValue).toLocaleString('en-IN')}`}
            </div>
            <div className="text-[11px] text-emerald-200 mt-0.5 font-medium">
              {differenceValue >= 0 ? 'Extra gain if held 4 days' : 'Potential loss if not sold today'}
            </div>
          </div>

        </div>

        {/* Sell Window Recommendation Badge */}
        <div className="pt-3 border-t border-emerald-700/60 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">
              {t.recommendationLabel}:
            </span>
            <span
              id="ai-recommendation-badge"
              className={`px-3.5 py-1.5 rounded-xl font-extrabold text-xs sm:text-sm tracking-wide shadow-sm flex items-center gap-1.5 ${
                isHold
                  ? 'bg-amber-400 text-slate-950 border border-amber-300 animate-pulse'
                  : 'bg-emerald-400 text-slate-950 border border-emerald-300'
              }`}
            >
              {isHold ? <Clock className="w-4 h-4 text-slate-950" /> : <CheckCircle2 className="w-4 h-4 text-slate-950" />}
              <span>{isHold ? t.holdBadge : t.sellNowBadge}</span>
            </span>
          </div>

          <span className="text-xs text-emerald-200 font-medium">
            Next advisory update in 3 hours
          </span>
        </div>

      </div>

      {/* 2. Visual 7-Day Price Trajectory Chart (Pure SVG / CSS representation) */}
      <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-700" />
            <h3 className="font-bold text-sm text-slate-900">
              {draft.crop} 7-Day Price Trajectory & Forecast Cone (₹/Quintal)
            </h3>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 text-slate-600">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-700" />
              Past Actuals
            </span>
            <span className="flex items-center gap-1 text-amber-600 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              AI Prediction
            </span>
          </div>
        </div>

        {/* 7-Day Bar / Step Chart */}
        <div className="grid grid-cols-7 gap-2 pt-4 pb-2">
          {prediction.historical7Days.map((step, idx) => {
            const isProjected = step.projected;
            const isToday = step.day === 'Today';
            const heightPercent = Math.min(100, Math.max(30, ((step.price - 1000) / 4000) * 100));

            return (
              <div key={idx} className="flex flex-col items-center gap-1.5">
                <span className="text-[10px] font-mono font-bold text-slate-700">
                  ₹{step.price}
                </span>

                <div className="w-full bg-slate-100 rounded-t-lg h-28 flex items-end p-1">
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className={`w-full rounded-md transition-all duration-300 ${
                      isProjected
                        ? 'bg-gradient-to-t from-amber-500 to-amber-400 border border-amber-500/50'
                        : isToday
                        ? 'bg-emerald-800 ring-2 ring-emerald-500'
                        : 'bg-emerald-600'
                    }`}
                  />
                </div>

                <span className={`text-[10px] font-semibold ${
                  isToday ? 'text-emerald-900 font-extrabold underline' : 'text-slate-500'
                }`}>
                  {step.day}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Market Signals & Price Drivers */}
      <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200/80 space-y-3">
        <div className="flex items-center gap-2 text-emerald-950 font-bold text-sm">
          <Lightbulb className="w-4 h-4 text-amber-600" />
          <span>{t.marketFactors} ({draft.district} Belt)</span>
        </div>

        <p className="text-xs text-slate-700 leading-relaxed font-medium bg-white p-3 rounded-xl border border-emerald-100">
          {prediction.reasonKey}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {prediction.reasons.map((r, i) => (
            <div
              key={i}
              className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-emerald-100 text-xs font-semibold text-slate-800"
            >
              <span>{r}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
