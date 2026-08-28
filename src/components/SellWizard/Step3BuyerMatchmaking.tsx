import React, { useState } from 'react';
import { 
  BuyerBid, 
  CropListingDraft, 
  Language 
} from '../../types';
import { translations } from '../../i18n/translations';
import { MOCK_BUYERS } from '../../data/mockAgriData';
import { 
  Star, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  Building2, 
  Clock, 
  Sparkles, 
  Coins, 
  TrendingUp,
  Sliders,
  Send
} from 'lucide-react';

interface Step3Props {
  draft: CropListingDraft;
  selectedBid: BuyerBid | null;
  onSelectBid: (bid: BuyerBid) => void;
  language: Language;
}

export const Step3BuyerMatchmaking: React.FC<Step3Props> = ({
  draft,
  selectedBid,
  onSelectBid,
  language
}) => {
  const t = translations[language];
  const [customCounter, setCustomCounter] = useState<number | null>(null);
  const [counterSubmittedFor, setCounterSubmittedFor] = useState<string | null>(null);

  const quantityQuintals = draft.unit === 'Tons' ? draft.quantity * 10 : draft.quantity;

  // Dynamically calculate lot offers based on quantity and draft crop
  const bidsWithCalculatedTotals = MOCK_BUYERS.map((b) => {
    // Base price adjustment depending on crop baseline
    const baseRate = draft.expectedBasePrice || 2850;
    const bidRate = Math.round(b.bidPricePerQuintal * (baseRate / 2880));
    const totalLotOffer = bidRate * quantityQuintals;

    return {
      ...b,
      bidPricePerQuintal: bidRate,
      totalLotOffer
    };
  });

  const handleApplyCounter = (bidId: string, baseBid: number) => {
    const counterPrice = customCounter || (baseBid + 100);
    setCounterSubmittedFor(bidId);
    setTimeout(() => {
      // Find and select updated bid with counter
      const targetBid = bidsWithCalculatedTotals.find(b => b.id === bidId);
      if (targetBid) {
        onSelectBid({
          ...targetBid,
          bidPricePerQuintal: counterPrice,
          totalLotOffer: counterPrice * quantityQuintals
        });
      }
    }, 400);
  };

  return (
    <div className="space-y-5">
      
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
        <div>
          <h2 className="font-extrabold text-sm sm:text-base text-emerald-950">
            {t.buyerMarketplaceHeader}
          </h2>
          <p className="text-xs text-emerald-800 font-medium">
            Active verified institutional buyers competing for your <strong className="text-emerald-950">{quantityQuintals} Quintals {draft.crop} ({draft.grade})</strong>
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800 text-amber-300 text-xs font-bold shadow-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>4 Direct Bids Ready</span>
        </div>
      </div>

      {/* List of Buyer Bids */}
      <div className="space-y-3.5">
        {bidsWithCalculatedTotals.map((bid) => {
          const isSelected = selectedBid?.id === bid.id;
          const isTopBid = bid.bidPricePerQuintal === Math.max(...bidsWithCalculatedTotals.map(b => b.bidPricePerQuintal));

          return (
            <div
              key={bid.id}
              id={`bid-card-${bid.id}`}
              className={`p-4 sm:p-5 rounded-2xl border-2 transition-all ${
                isSelected
                  ? 'bg-emerald-900 text-white border-amber-400 shadow-lg ring-2 ring-amber-400/50'
                  : 'bg-white hover:bg-emerald-50/50 border-emerald-200 text-slate-900 shadow-xs'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                
                {/* Buyer Profile & Trust Credentials */}
                <div className="flex items-start gap-3.5">
                  <img
                    src={bid.buyerAvatar}
                    alt={bid.buyerName}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover border-2 border-emerald-500 shadow-xs shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-sm sm:text-base leading-tight">
                        {bid.companyName}
                      </h3>
                      {bid.verified && (
                        <span className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[10px] font-bold ${
                          isSelected ? 'bg-emerald-800 text-amber-300 border border-emerald-600' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          <ShieldCheck className="w-3 h-3 text-emerald-600 inline" />
                          Verified
                        </span>
                      )}
                      {isTopBid && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-400 text-slate-950 uppercase tracking-wider">
                          Top Bid
                        </span>
                      )}
                    </div>

                    <div className={`text-xs mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 ${
                      isSelected ? 'text-emerald-200' : 'text-slate-600'
                    }`}>
                      <span className="font-medium">{bid.buyerName}</span>
                      <span>•</span>
                      <span>{bid.buyerType}</span>
                      <span>•</span>
                      <span>{bid.location}, {bid.district}</span>
                    </div>

                    {/* Trust Rating & Stats */}
                    <div className="flex items-center gap-3 mt-2 text-xs">
                      <div className="flex items-center gap-1 font-bold text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{bid.rating}</span>
                        <span className={`font-normal ${isSelected ? 'text-emerald-300' : 'text-slate-500'}`}>
                          ({bid.completedDeals} deals)
                        </span>
                      </div>
                      <div className={`text-[11px] font-mono ${isSelected ? 'text-emerald-300' : 'text-slate-500'}`}>
                        Lic: {bid.mandiLicense}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Pricing & Offer Value */}
                <div className="sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0 border-emerald-700/40">
                  <div className={`text-[11px] font-semibold uppercase tracking-wider ${
                    isSelected ? 'text-emerald-300' : 'text-slate-500'
                  }`}>
                    Bid Rate Per Quintal
                  </div>
                  <div className={`text-2xl font-mono font-extrabold ${
                    isSelected ? 'text-amber-300' : 'text-emerald-900'
                  }`}>
                    ₹{bid.bidPricePerQuintal.toLocaleString('en-IN')}
                    <span className="text-xs font-normal"> /Qtl</span>
                  </div>

                  <div className={`text-xs font-semibold mt-0.5 ${
                    isSelected ? 'text-white' : 'text-slate-800'
                  }`}>
                    Total Lot: <strong className="font-mono text-sm">₹{bid.totalLotOffer.toLocaleString('en-IN')}</strong>
                  </div>

                  <div className={`text-[11px] flex items-center gap-1 sm:justify-end mt-1 ${
                    isSelected ? 'text-emerald-300' : 'text-emerald-700 font-medium'
                  }`}>
                    <Truck className="w-3 h-3" />
                    <span>{bid.pickupType}</span>
                  </div>
                </div>

              </div>

              {/* Action Buttons & Terms Strip */}
              <div className="mt-4 pt-3 border-t border-emerald-700/30 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs">
                  <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                    isSelected ? 'bg-emerald-800 text-emerald-200' : 'bg-slate-100 text-slate-700'
                  }`}>
                    Payment: {bid.paymentTerms}
                  </span>
                  <span className={`text-[11px] flex items-center gap-1 ${
                    isSelected ? 'text-emerald-300' : 'text-slate-500'
                  }`}>
                    <Clock className="w-3 h-3" /> Valid for {bid.validForHours}h
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    id={`btn-select-bid-${bid.id}`}
                    onClick={() => onSelectBid(bid)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950 hover:bg-amber-300 ring-2 ring-white'
                        : 'bg-emerald-800 text-white hover:bg-emerald-900'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isSelected ? 'Bid Selected' : t.acceptBidBtn}</span>
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Helper Note */}
      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
        <Coins className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong className="font-bold">AgriConnect Assurance:</strong> Once you accept a bid, the buyer is legally obligated by digital contract to deposit 25% advance escrow immediately.
        </div>
      </div>

    </div>
  );
};
