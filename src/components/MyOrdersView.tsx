import React, { useState } from 'react';
import { 
  DealContract, 
  Language 
} from '../types';
import { translations } from '../i18n/translations';
import { 
  FileCheck, 
  QrCode, 
  Printer, 
  Share2, 
  Truck, 
  Coins, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  PlusCircle,
  ExternalLink,
  MessageSquare
} from 'lucide-react';

interface MyOrdersViewProps {
  orders: DealContract[];
  language: Language;
  onStartNewListing: () => void;
}

export const MyOrdersView: React.FC<MyOrdersViewProps> = ({
  orders,
  language,
  onStartNewListing
}) => {
  const t = translations[language];
  const [selectedOrderForQR, setSelectedOrderForQR] = useState<DealContract | null>(null);

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-emerald-200 p-12 text-center max-w-2xl mx-auto shadow-xs space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center mx-auto">
          <FileCheck className="w-8 h-8 text-emerald-600" />
        </div>
        <h2 className="text-xl font-extrabold text-emerald-950">
          No Crop Deals Locked Yet
        </h2>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Start your first 6-step crop listing to connect with verified buyers, discover AI price forecasts, and secure guaranteed escrow advance payments.
        </p>
        <button
          onClick={onStartNewListing}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
        >
          <PlusCircle className="w-4 h-4 text-amber-300" />
          <span>{t.btnSellCrop}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-950 text-white rounded-3xl p-6 shadow-xl border border-emerald-500/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-amber-400 text-slate-950 shadow-md">
                <FileCheck className="w-5 h-5" />
              </span>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-white">
                  My Crop Sales & Digital Mandi Gatepasses
                </h1>
                <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
                  Track escrow locks, weighbridge status, transporter dispatch, and instant settlement history
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={onStartNewListing}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>List Another Lot</span>
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.map((contract) => (
          <div
            key={contract.orderId}
            className="bg-white rounded-3xl border-2 border-emerald-200 p-5 sm:p-6 shadow-sm hover:border-emerald-500 transition-all space-y-4"
          >
            {/* Header Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <span className="font-mono font-bold text-sm bg-emerald-100 text-emerald-900 px-3 py-1 rounded-lg">
                  Order #{contract.orderId}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-800 text-amber-300">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {contract.status}
                </span>
              </div>

              <div className="text-xs text-slate-500">
                Created: {new Date(contract.timestamp).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500">Harvest Details</span>
                <div className="font-bold text-slate-900 text-sm mt-0.5">
                  {contract.quantityQuintals} Qtl {contract.crop}
                </div>
                <div className="text-emerald-700 font-semibold">{contract.grade}</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500">Buyer</span>
                <div className="font-bold text-slate-900 text-sm mt-0.5 truncate">
                  {contract.selectedBid.companyName}
                </div>
                <div className="text-slate-500">{contract.selectedBid.buyerName}</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500">Escrow Advance</span>
                <div className="font-mono font-bold text-emerald-900 text-sm mt-0.5">
                  ₹{contract.escrowAdvanceLocked.toLocaleString('en-IN')}
                </div>
                <div className="text-emerald-600 font-medium">Secured in RBI Escrow</div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-900 text-white">
                <span className="text-emerald-200 uppercase text-[10px] font-bold">Net Payout to Bank</span>
                <div className="font-mono font-extrabold text-amber-300 text-lg mt-0.5">
                  ₹{contract.netFarmerPayout.toLocaleString('en-IN')}
                </div>
                <div className="text-[10px] text-emerald-300">T+0 Instant Settlement</div>
              </div>
            </div>

            {/* Transporter & QR Action */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs border-t border-slate-100">
              <div className="flex items-center gap-2 text-slate-600">
                <Truck className="w-4 h-4 text-emerald-700" />
                <span>
                  {contract.selectedTransporter 
                    ? `Assigned: ${contract.selectedTransporter.vehicleType} (${contract.selectedTransporter.driverName})`
                    : 'Storage reserved in accredited warehouse'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedOrderForQR(contract)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-700 text-emerald-900 hover:bg-emerald-50 font-bold transition-colors cursor-pointer"
                >
                  <QrCode className="w-3.5 h-3.5 text-emerald-700" />
                  <span>View Weighbridge QR</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-bold transition-colors cursor-pointer shadow-xs"
                >
                  <Printer className="w-3.5 h-3.5 text-amber-300" />
                  <span>Print Gatepass</span>
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* QR Code Pop-up Modal */}
      {selectedOrderForQR && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 border border-emerald-300 shadow-2xl text-center space-y-4">
            <h3 className="font-extrabold text-base text-emerald-950">
              Weighbridge Gatepass QR
            </h3>
            <p className="text-xs text-slate-500">
              Order #{selectedOrderForQR.orderId} • {selectedOrderForQR.quantityQuintals} Qtl {selectedOrderForQR.crop}
            </p>

            <div className="p-4 bg-emerald-50 rounded-2xl inline-block border border-emerald-200">
              <svg viewBox="0 0 120 120" className="w-40 h-40 mx-auto">
                <rect width="120" height="120" fill="white" />
                <rect x="10" y="10" width="30" height="30" fill="#065f46" rx="4" />
                <rect x="16" y="16" width="18" height="18" fill="white" rx="2" />
                <rect x="20" y="20" width="10" height="10" fill="#065f46" rx="2" />

                <rect x="80" y="10" width="30" height="30" fill="#065f46" rx="4" />
                <rect x="86" y="16" width="18" height="18" fill="white" rx="2" />
                <rect x="90" y="20" width="10" height="10" fill="#065f46" rx="2" />

                <rect x="10" y="80" width="30" height="30" fill="#065f46" rx="4" />
                <rect x="16" y="86" width="18" height="18" fill="white" rx="2" />
                <rect x="20" y="90" width="10" height="10" fill="#065f46" rx="2" />

                <circle cx="50" cy="20" r="3" fill="#d97706" />
                <circle cx="65" cy="25" r="3" fill="#065f46" />
                <circle cx="55" cy="35" r="3" fill="#065f46" />
                <circle cx="65" cy="50" r="4" fill="#065f46" />
                <circle cx="50" cy="70" r="3" fill="#065f46" />
                <circle cx="75" cy="75" r="3" fill="#065f46" />
                <circle cx="95" cy="60" r="3" fill="#d97706" />
              </svg>
            </div>

            <p className="text-[11px] text-slate-600">
              Scan this at farmgate weighbridge to authorize truck loading & trigger final Escrow bank settlement.
            </p>

            <button
              onClick={() => setSelectedOrderForQR(null)}
              className="w-full py-2 bg-emerald-800 text-white rounded-xl text-xs font-bold hover:bg-emerald-900 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
