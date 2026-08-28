import React from 'react';
import { 
  BuyerBid, 
  Language 
} from '../types';
import { translations } from '../i18n/translations';
import { MOCK_BUYERS } from '../data/mockAgriData';
import { 
  ShoppingBag, 
  Star, 
  ShieldCheck, 
  Truck, 
  Clock, 
  Coins, 
  CheckCircle2, 
  Sparkles,
  Building2,
  PhoneCall
} from 'lucide-react';

interface BuyerMarketplaceProps {
  language: Language;
  onOpenSellWizardWithBid?: (bid: BuyerBid) => void;
}

export const BuyerMarketplace: React.FC<BuyerMarketplaceProps> = ({
  language,
  onOpenSellWizardWithBid
}) => {
  const t = translations[language];

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-950 text-white rounded-3xl p-6 shadow-xl border border-emerald-500/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-amber-400 text-slate-950 shadow-md">
                <ShoppingBag className="w-5 h-5" />
              </span>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-white">
                  Verified Institutional & Corporate Buyer Marketplace
                </h1>
                <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
                  Direct procurement quotes with 100% Escrow deposit guarantees before pickup
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-amber-300 bg-emerald-950/80 px-3.5 py-2 rounded-xl border border-emerald-600/40 font-semibold">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>All Buyers APMC-Licensed & Bank-Verified</span>
          </div>
        </div>
      </div>

      {/* Buyer Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_BUYERS.map((bid) => (
          <div
            key={bid.id}
            className="bg-white rounded-2xl border border-emerald-200 p-5 shadow-xs flex flex-col justify-between hover:border-emerald-500 hover:shadow-md transition-all"
          >
            <div>
              {/* Profile Top */}
              <div className="flex items-start gap-3.5 mb-3">
                <img
                  src={bid.buyerAvatar}
                  alt={bid.buyerName}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-emerald-600 shadow-xs shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-base text-emerald-950 leading-tight">
                      {bid.companyName}
                    </h3>
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      <ShieldCheck className="w-3 h-3" />
                      Verified
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {bid.buyerName} • {bid.buyerType}
                  </div>
                  <div className="text-xs text-slate-600 mt-1 flex items-center gap-2">
                    <span>📍 {bid.location}, {bid.district}</span>
                    <span>•</span>
                    <span className="font-mono text-[11px] text-slate-500">Lic: {bid.mandiLicense}</span>
                  </div>
                </div>
              </div>

              {/* Rating & Terms Strip */}
              <div className="grid grid-cols-2 gap-2 bg-emerald-50/60 p-3 rounded-xl border border-emerald-100 text-xs mb-3">
                <div>
                  <span className="text-slate-500 font-medium">Trust Score</span>
                  <div className="flex items-center gap-1 font-bold text-amber-600 mt-0.5">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{bid.rating} / 5.0</span>
                    <span className="text-slate-500 text-[11px]">({bid.completedDeals} deals)</span>
                  </div>
                </div>

                <div>
                  <span className="text-slate-500 font-medium">Payment Term</span>
                  <div className="font-bold text-emerald-900 mt-0.5 truncate">
                    {bid.paymentTerms}
                  </div>
                </div>
              </div>
            </div>

            {/* Price & Action */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-slate-500 font-medium">Base Crop Bid Rate</span>
                <div className="text-xl font-mono font-extrabold text-emerald-900">
                  ₹{bid.bidPricePerQuintal.toLocaleString('en-IN')} <span className="text-xs font-normal text-slate-500">/Qtl</span>
                </div>
              </div>

              <button
                onClick={() => onOpenSellWizardWithBid && onOpenSellWizardWithBid(bid)}
                className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4 text-amber-300" />
                <span>Sell Harvest to Buyer</span>
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
