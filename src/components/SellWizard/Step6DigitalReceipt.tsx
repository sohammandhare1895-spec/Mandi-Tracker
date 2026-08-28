import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  DealContract, 
  Language 
} from '../../types';
import { translations } from '../../i18n/translations';
import { 
  CheckCircle2, 
  QrCode, 
  MessageSquare, 
  Download, 
  Share2, 
  ShieldCheck, 
  Truck, 
  Coins, 
  MapPin, 
  PhoneCall, 
  ExternalLink,
  Printer,
  Sparkles,
  Check
} from 'lucide-react';

interface Step6Props {
  contract: DealContract;
  language: Language;
  onViewAllOrders: () => void;
  onNewListing: () => void;
}

export const Step6DigitalReceipt: React.FC<Step6Props> = ({
  contract,
  language,
  onViewAllOrders,
  onNewListing
}) => {
  const t = translations[language];
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    // Trigger celebratory confetti on success mount
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
  }, []);

  const handleCopySummary = () => {
    const text = `AgriConnect Gatepass: Order #${contract.orderId}\nCrop: ${contract.quantityQuintals} Qtl ${contract.crop} (${contract.grade})\nBuyer: ${contract.selectedBid.companyName}\nNet Payout: ₹${contract.netFarmerPayout.toLocaleString('en-IN')}\nStatus: Escrow Locked & Transporter Dispatched`;
    navigator.clipboard?.writeText?.(text);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Congratulatory Top Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white p-6 rounded-2xl text-center shadow-lg border border-emerald-500/40 relative overflow-hidden">
        <div className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center mx-auto mb-3 shadow-md">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        
        <h2 className="text-xl sm:text-2xl font-extrabold text-white">
          {t.congratsTitle}
        </h2>
        <p className="text-xs sm:text-sm text-emerald-100 mt-1 max-w-lg mx-auto">
          Your harvest deal is securely locked under Maharashtra State Agri escrow. Transporter is notified for farmgate pickup.
        </p>

        <div className="inline-flex items-center gap-2 mt-4 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-amber-300 font-mono text-xs font-bold">
          <span>{t.orderIdLabel}:</span>
          <span className="text-white font-extrabold text-sm">{contract.orderId}</span>
        </div>
      </div>

      {/* 2. Digital Mandi Gatepass Card (Printable) */}
      <div id="printable-gatepass" className="bg-white rounded-2xl border-2 border-emerald-300 shadow-md p-5 sm:p-6 space-y-5">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-emerald-100 gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-emerald-950">AgriConnect Digital Gatepass</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 uppercase">
                Official E-Pass
              </span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              Issued: {new Date(contract.timestamp).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              id="btn-print-gatepass"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              id="btn-trigger-notification-preview"
              onClick={() => setShowNotificationModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
            >
              <MessageSquare className="w-3.5 h-3.5 text-amber-300" />
              <span>View WhatsApp / SMS</span>
            </button>
          </div>
        </div>

        {/* Center Content: Summary & QR Code */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Deal Summary Specs */}
          <div className="md:col-span-8 space-y-3">
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 font-medium">Crop & Grade</span>
                <div className="font-bold text-emerald-950 text-sm mt-0.5">
                  {contract.quantityQuintals} Qtl {contract.crop}
                </div>
                <div className="text-[11px] text-emerald-700 font-semibold">{contract.grade}</div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 font-medium">Buyer Details</span>
                <div className="font-bold text-emerald-950 text-sm mt-0.5 truncate">
                  {contract.selectedBid.companyName}
                </div>
                <div className="text-[11px] text-slate-500">Lic: {contract.selectedBid.mandiLicense}</div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 font-medium">Escrow Advance</span>
                <div className="font-mono font-bold text-emerald-800 text-sm mt-0.5">
                  ₹{contract.escrowAdvanceLocked.toLocaleString('en-IN')}
                </div>
                <div className="text-[10px] text-emerald-600 font-bold">25% Secured</div>
              </div>
            </div>

            {/* Logistics Status */}
            <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 flex items-start gap-3">
              <Truck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div className="text-xs">
                <div className="font-bold text-emerald-950">
                  {contract.selectedTransporter 
                    ? `Assigned: ${contract.selectedTransporter.vehicleType} (Driver: ${contract.selectedTransporter.driverName})`
                    : contract.selectedWarehouse 
                    ? `Storage Bay: ${contract.selectedWarehouse.name}` 
                    : 'Logistics Self-Arranged'}
                </div>
                <div className="text-slate-600 mt-0.5">
                  {contract.selectedTransporter 
                    ? `Driver Phone: ${contract.selectedTransporter.driverPhone} • ETA ~${contract.selectedTransporter.etaMinutes} mins`
                    : 'Warehouse address and slot details synchronized.'}
                </div>
              </div>
            </div>

            {/* Net Payout Callout */}
            <div className="p-3.5 rounded-xl bg-emerald-900 text-white flex items-center justify-between">
              <div>
                <span className="text-xs text-emerald-200 uppercase font-semibold">Net Payout to Farmer</span>
                <div className="text-[11px] text-emerald-300">Zero commission deducted • Direct Bank/UPI</div>
              </div>
              <div className="text-2xl font-mono font-extrabold text-amber-300">
                ₹{contract.netFarmerPayout.toLocaleString('en-IN')}
              </div>
            </div>

          </div>

          {/* QR Code Container */}
          <div className="md:col-span-4 flex flex-col items-center justify-center p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 text-center">
            
            {/* SVG Digital QR Representation */}
            <div className="p-3 bg-white rounded-xl shadow-md border border-slate-200 inline-block">
              <svg viewBox="0 0 120 120" className="w-32 h-32">
                <rect width="120" height="120" fill="white" />
                {/* QR Finder patterns */}
                <rect x="10" y="10" width="30" height="30" fill="#065f46" rx="4" />
                <rect x="16" y="16" width="18" height="18" fill="white" rx="2" />
                <rect x="20" y="20" width="10" height="10" fill="#065f46" rx="2" />

                <rect x="80" y="10" width="30" height="30" fill="#065f46" rx="4" />
                <rect x="86" y="16" width="18" height="18" fill="white" rx="2" />
                <rect x="90" y="20" width="10" height="10" fill="#065f46" rx="2" />

                <rect x="10" y="80" width="30" height="30" fill="#065f46" rx="4" />
                <rect x="16" y="86" width="18" height="18" fill="white" rx="2" />
                <rect x="20" y="90" width="10" height="10" fill="#065f46" rx="2" />

                {/* Simulated Data dots */}
                <circle cx="50" cy="20" r="3" fill="#d97706" />
                <circle cx="65" cy="25" r="3" fill="#065f46" />
                <circle cx="55" cy="35" r="3" fill="#065f46" />
                <circle cx="65" cy="50" r="4" fill="#065f46" />
                <circle cx="20" cy="55" r="3" fill="#065f46" />
                <circle cx="35" cy="65" r="3" fill="#d97706" />
                <circle cx="50" cy="70" r="3" fill="#065f46" />
                <circle cx="75" cy="75" r="3" fill="#065f46" />
                <circle cx="95" cy="60" r="3" fill="#d97706" />
                <circle cx="85" cy="95" r="3" fill="#065f46" />
                <circle cx="100" cy="100" r="4" fill="#065f46" />
              </svg>
            </div>

            <span className="text-[11px] font-bold text-emerald-950 mt-2">
              Digital Weighbridge QR
            </span>
            <p className="text-[10px] text-slate-500 mt-0.5">
              {t.scanQR}
            </p>
          </div>

        </div>

        {/* 4-Step Live Tracking Progress */}
        <div className="pt-4 border-t border-slate-100">
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
            Real-Time Settlement & Shipment Timeline
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { title: '1. Escrow Locked', desc: '₹' + contract.escrowAdvanceLocked + ' secured in bank', active: true, done: true },
              { title: '2. Truck Dispatched', desc: 'Driver en route to farm', active: true, done: true },
              { title: '3. Farmgate Weighing', desc: 'Digital QR weighbridge check', active: false, done: false },
              { title: '4. Instant Payout', desc: 'T+0 direct bank transfer', active: false, done: false }
            ].map((step, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border text-xs ${
                  step.done
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                <div className="flex items-center gap-1 font-bold">
                  {step.done ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <span className="w-3.5 h-3.5 rounded-full border border-slate-400 inline-block" />}
                  <span>{step.title}</span>
                </div>
                <p className="text-[11px] text-slate-600 mt-1">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 3. Action Buttons (View orders, New listing, WhatsApp share) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          id="btn-copy-share-summary"
          onClick={handleCopySummary}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold transition-colors cursor-pointer"
        >
          {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
          <span>{copiedLink ? 'Copied to Clipboard!' : t.shareWhatsApp}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            id="btn-view-all-orders"
            onClick={onViewAllOrders}
            className="px-4 py-2.5 rounded-xl border border-emerald-700 text-emerald-900 hover:bg-emerald-50 text-xs font-bold transition-colors cursor-pointer"
          >
            View Active Deals
          </button>
          <button
            type="button"
            id="btn-create-another-listing"
            onClick={onNewListing}
            className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-colors cursor-pointer shadow-md"
          >
            List Another Crop
          </button>
        </div>
      </div>

      {/* Simulated SMS & WhatsApp Notification Modal */}
      {showNotificationModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Instant Farmer Notification Triggered</span>
              </div>
              <button
                onClick={() => setShowNotificationModal(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* WhatsApp Styled Bubble */}
            <div className="p-3.5 rounded-2xl bg-[#DCF8C6] border border-[#b2d8a0] text-xs text-slate-900 font-sans space-y-2 shadow-xs">
              <div className="font-bold text-emerald-900 flex items-center justify-between">
                <span>🌾 AgriConnect (Govt. of Maharashtra)</span>
                <span className="text-[10px] text-slate-500">Just now</span>
              </div>
              <p className="leading-relaxed">
                नमस्कार! आपल्या <strong>{contract.crop} ({contract.quantityQuintals} Qtl)</strong> चा सौदा <strong>{contract.selectedBid.companyName}</strong> सोबत निश्चित झाला आहे.
              </p>
              <div className="bg-white/80 p-2 rounded-lg font-mono text-[11px] space-y-0.5">
                <div>• Order ID: {contract.orderId}</div>
                <div>• Rate: ₹{contract.selectedBid.bidPricePerQuintal}/Qtl</div>
                <div>• Advance Escrow: ₹{contract.escrowAdvanceLocked.toLocaleString('en-IN')} (LOCKED)</div>
                <div>• Net Payout: ₹{contract.netFarmerPayout.toLocaleString('en-IN')}</div>
              </div>
              <p className="text-[11px] text-slate-700">
                🚚 वाहन चालक पोहोचत आहे. वजन झाल्यावर थेट खात्यात रक्कम जमा होईल.
              </p>
            </div>

            <button
              onClick={() => setShowNotificationModal(false)}
              className="w-full py-2 bg-emerald-800 text-white rounded-xl text-xs font-bold hover:bg-emerald-900 transition-colors cursor-pointer"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
