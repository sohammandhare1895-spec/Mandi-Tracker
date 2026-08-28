import React, { useState } from 'react';
import { 
  Language, 
  TransporterOption, 
  WarehouseOption 
} from '../types';
import { translations } from '../i18n/translations';
import { 
  MOCK_TRANSPORTERS, 
  MOCK_WAREHOUSES, 
  MAHARASHTRA_DISTRICTS 
} from '../data/mockAgriData';
import { 
  Truck, 
  Warehouse, 
  MapPin, 
  Phone, 
  Star, 
  Clock, 
  ShieldCheck, 
  Navigation, 
  ThermometerSnowflake, 
  Percent, 
  CheckCircle2, 
  Send,
  Building2
} from 'lucide-react';

interface LogisticsHubProps {
  language: Language;
  onOpenSellWizard?: () => void;
}

export const LogisticsHub: React.FC<LogisticsHubProps> = ({
  language,
  onOpenSellWizard
}) => {
  const t = translations[language];
  const [activeTab, setActiveTab] = useState<'trucks' | 'warehouses'>('trucks');
  const [bookingSuccessModal, setBookingSuccessModal] = useState<string | null>(null);

  const handleBookVehicle = (name: string) => {
    setBookingSuccessModal(`Truck fleet dispatched: ${name}. The driver has received your farm location via GPS.`);
  };

  const handleBookWarehouse = (name: string) => {
    setBookingSuccessModal(`Cold Storage / Warehouse Bay Reserved: ${name}. E-NWR e-receipt created with 50% state storage subsidy.`);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-950 text-white rounded-3xl p-6 shadow-xl border border-emerald-500/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-amber-400 text-slate-950 shadow-md">
                <Truck className="w-5 h-5" />
              </span>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-white">
                  Instant Farmgate Logistics & Subsidized Cold Storages
                </h1>
                <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
                  Pre-screened rural agri-truckers with GPS tracking and WDRA accredited cold chains
                </p>
              </div>
            </div>
          </div>

          {/* Tab Switcher */}
          <div className="flex p-1 bg-emerald-950/80 rounded-xl border border-emerald-600/40">
            <button
              onClick={() => setActiveTab('trucks')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'trucks'
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-emerald-200 hover:text-white'
              }`}
            >
              🚚 Farmgate Trucks (4 Nearby)
            </button>
            <button
              onClick={() => setActiveTab('warehouses')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'warehouses'
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-emerald-200 hover:text-white'
              }`}
            >
              ❄️ Cold Storage & Warehouses (3)
            </button>
          </div>
        </div>
      </div>

      {/* View: Trucks */}
      {activeTab === 'trucks' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_TRANSPORTERS.map((trans) => (
            <div
              key={trans.id}
              className="bg-white rounded-2xl border border-emerald-200 p-5 shadow-xs flex flex-col justify-between hover:border-emerald-500 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold shrink-0">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm sm:text-base text-emerald-950 leading-tight">
                        {trans.vehicleType}
                      </h3>
                      <div className="text-xs text-slate-500">{trans.transporterName}</div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                    <Navigation className="w-2.5 h-2.5" />
                    GPS Live
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 my-3 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <div>
                    <span className="text-slate-500">Driver</span>
                    <div className="font-bold text-slate-900">{trans.driverName}</div>
                    <div className="text-[11px] text-emerald-700">{trans.driverPhone}</div>
                  </div>
                  <div>
                    <span className="text-slate-500">Capacity & Rating</span>
                    <div className="font-bold text-slate-900">{trans.capacityTonnes} MT Max</div>
                    <div className="text-[11px] text-amber-600 font-bold">⭐ {trans.rating} ({trans.completedTrips} trips)</div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-600 mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{trans.currentLocation}</span>
                  </div>
                  <div className="font-bold text-amber-700 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>ETA ~{trans.etaMinutes} mins</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-500">Base Freight Rate</span>
                  <div className="font-mono font-extrabold text-base text-emerald-950">
                    ₹{trans.ratePerKm} <span className="text-xs font-normal text-slate-500">/km</span>
                  </div>
                </div>

                <button
                  onClick={() => handleBookVehicle(trans.vehicleType)}
                  className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
                >
                  Summon to Farmgate
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View: Warehouses */}
      {activeTab === 'warehouses' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MOCK_WAREHOUSES.map((wh) => (
            <div
              key={wh.id}
              className="bg-white rounded-2xl border border-emerald-200 p-5 shadow-xs flex flex-col justify-between hover:border-emerald-500 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold shrink-0">
                    <Warehouse className="w-4 h-4" />
                  </div>
                  <div className="font-bold text-sm text-emerald-950 leading-tight">
                    {wh.name}
                  </div>
                </div>

                <div className="text-xs text-slate-500 mb-3">
                  {wh.type} • {wh.location}, {wh.district} ({wh.distanceKm} km)
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {wh.subsidyEligible && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300">
                      50% Govt Subsidy
                    </span>
                  )}
                  {wh.eNWRReady && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
                      e-NWR Bank Loan Ready
                    </span>
                  )}
                </div>

                {/* Space Meter */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 mb-4 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Available Space:</span>
                    <span className="font-extrabold text-emerald-900">{wh.availableSpaceTonnes} MT</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-emerald-600 h-full rounded-full"
                      style={{ width: `${wh.occupancyPercentage}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-slate-500 text-right">
                    {wh.occupancyPercentage}% Occupied
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-500">Daily Storage Rate</span>
                  <div className="font-mono font-extrabold text-base text-emerald-950">
                    ₹{wh.dailyRatePerQuintal} <span className="text-xs font-normal text-slate-500">/Qtl/Day</span>
                  </div>
                </div>

                <button
                  onClick={() => handleBookWarehouse(wh.name)}
                  className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
                >
                  Reserve Bay
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Booking Confirmation Modal */}
      {bookingSuccessModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-emerald-300 shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="font-extrabold text-lg text-emerald-950">
              Booking Confirmed!
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {bookingSuccessModal}
            </p>
            <button
              onClick={() => setBookingSuccessModal(null)}
              className="w-full py-2.5 bg-emerald-800 text-white rounded-xl text-xs font-bold hover:bg-emerald-900 transition-colors cursor-pointer"
            >
              OK, Return to Dashboard
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
