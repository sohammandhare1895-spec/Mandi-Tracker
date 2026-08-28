import React from 'react';
import { 
  BuyerBid, 
  CropListingDraft, 
  Language 
} from '../../types';
import { translations } from '../../i18n/translations';
import { 
  ShieldCheck, 
  Lock, 
  Coins, 
  FileText, 
  CheckCircle2, 
  Scale, 
  Truck, 
  Building,
  AlertCircle,
  QrCode
} from 'lucide-react';

interface Step4Props {
  draft: CropListingDraft;
  selectedBid: BuyerBid;
  transportCost: number;
  weighmentFee: number;
  agreedToTerms: boolean;
  onToggleTerms: (val: boolean) => void;
  language: Language;
}

export const Step4EscrowContract: React.FC<Step4Props> = ({
  draft,
  selectedBid,
  transportCost,
  weighmentFee,
  agreedToTerms,
  onToggleTerms,
  language
}) => {
  const t = translations[language];
  const quantityQuintals = draft.unit === 'Tons' ? draft.quantity * 10 : draft.quantity;
  const grossDealValue = selectedBid.bidPricePerQuintal * quantityQuintals;
  const escrowAdvanceLocked = Math.round(grossDealValue * 0.25);
  const platformFee = 0; // Subsidized free for farmers under Govt SIH project
  const netFarmerPayout = grossDealValue - transportCost - weighmentFee;

  return (
    <div className="space-y-6">
      
      {/* 1. Escrow Guarantee Security Banner */}
      <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 text-white rounded-2xl p-5 border border-emerald-500/40 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-md shrink-0">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-extrabold text-base sm:text-lg text-white">
                {t.contractHeader}
              </h2>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-700 text-amber-300 border border-emerald-500">
                RBI-Regulated
              </span>
            </div>
            <p className="text-xs text-emerald-200 mt-0.5">
              Buyer funds are legally locked in a dedicated escrow account. Payment is guaranteed before truck departs your farm.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Itemized Financial Breakdown Table */}
      <div className="bg-white rounded-2xl border border-emerald-200 shadow-xs overflow-hidden">
        
        <div className="p-4 bg-emerald-50/70 border-b border-emerald-100 flex items-center justify-between">
          <span className="font-bold text-xs sm:text-sm text-emerald-950 uppercase tracking-wider">
            Deal Financial Settlement Breakdown
          </span>
          <span className="text-xs font-mono font-bold text-emerald-800">
            Rate: ₹{selectedBid.bidPricePerQuintal}/Qtl × {quantityQuintals} Qtl
          </span>
        </div>

        <div className="p-4 sm:p-5 space-y-3.5 text-xs sm:text-sm">
          
          {/* Gross Deal Value */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2 text-slate-700">
              <Coins className="w-4 h-4 text-emerald-700" />
              <span className="font-semibold">{t.grossDealValue}</span>
            </div>
            <span className="font-mono font-bold text-base text-slate-900">
              ₹{grossDealValue.toLocaleString('en-IN')}
            </span>
          </div>

          {/* Escrow Advance Locked */}
          <div className="flex items-center justify-between py-1 text-emerald-800 bg-emerald-50/60 px-3 py-2 rounded-xl border border-emerald-200">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span className="font-bold">{t.escrowAdvance}</span>
              <span className="text-[10px] bg-emerald-200 text-emerald-900 px-1.5 py-0.5 rounded font-bold">
                Pre-funded
              </span>
            </div>
            <span className="font-mono font-extrabold text-base text-emerald-900">
              ₹{escrowAdvanceLocked.toLocaleString('en-IN')}
            </span>
          </div>

          {/* Transport / Freight Deduction */}
          <div className="flex items-center justify-between py-1 text-slate-600">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-slate-500" />
              <span>{t.logisticsDeduction}</span>
              <span className="text-[11px] text-slate-400 font-medium">({selectedBid.pickupType})</span>
            </div>
            <span className="font-mono font-semibold text-slate-700">
              -₹{transportCost.toLocaleString('en-IN')}
            </span>
          </div>

          {/* Weighment Fee */}
          <div className="flex items-center justify-between py-1 text-slate-600">
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-slate-500" />
              <span>{t.weighmentFee}</span>
            </div>
            <span className="font-mono font-semibold text-slate-700">
              -₹{weighmentFee.toLocaleString('en-IN')}
            </span>
          </div>

          {/* Platform Commission (0% Govt Subsidy) */}
          <div className="flex items-center justify-between py-1 text-slate-600">
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4 text-slate-500" />
              <span>{t.platformFee}</span>
              <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-1.5 py-0.5 rounded">
                100% Free / Subsidized
              </span>
            </div>
            <span className="font-mono font-semibold text-emerald-700">
              ₹0.00
            </span>
          </div>

          {/* Final Net Farmer Payout (High-Contrast Hero Row) */}
          <div className="pt-4 border-t-2 border-emerald-700/30 flex items-center justify-between bg-gradient-to-r from-emerald-800 to-emerald-900 text-white p-4 rounded-xl shadow-md">
            <div>
              <div className="text-xs uppercase tracking-wider text-emerald-200 font-bold">
                {t.netFarmerPayout}
              </div>
              <div className="text-[11px] text-emerald-300 font-medium mt-0.5">
                Direct to Bank Account / UPI (T+0 instant settlement)
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl sm:text-3xl font-mono font-extrabold text-amber-300">
                ₹{netFarmerPayout.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* 3. Smart Contract Protections & Legal Clauses */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <div className="font-bold text-slate-900 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Digital Weighment Slip</span>
          </div>
          <p className="text-[11px] text-slate-600">
            Final payment calculated on electronic farmgate weighbridge slip.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <div className="font-bold text-slate-900 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Zero Rejection Risk</span>
          </div>
          <p className="text-[11px] text-slate-600">
            Buyer verified photos and grade parameters beforehand.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <div className="font-bold text-slate-900 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>MSAMB Arbitration</span>
          </div>
          <p className="text-[11px] text-slate-600">
            Legally binding contract backed by Maharashtra State Agri Board.
          </p>
        </div>
      </div>

      {/* 4. Terms Agreement Checkbox */}
      <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          id="checkbox-accept-contract"
          checked={agreedToTerms}
          onChange={(e) => onToggleTerms(e.target.checked)}
          className="w-5 h-5 rounded text-emerald-700 focus:ring-emerald-600 mt-0.5 cursor-pointer"
        />
        <label htmlFor="checkbox-accept-contract" className="text-xs text-emerald-950 font-bold leading-relaxed cursor-pointer">
          {t.acceptContractTerms} ({draft.farmerName || 'Farmer'}, Aadhaar last 4: {draft.farmerAadhaarLast4 || 'XXXX'}).
        </label>
      </div>

    </div>
  );
};
