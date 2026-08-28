import React, { useState } from 'react';
import { 
  TransporterOption, 
  WarehouseOption, 
  Language, 
  CropListingDraft 
} from '../../types';
import { translations } from '../../i18n/translations';
import { MOCK_TRANSPORTERS, MOCK_WAREHOUSES } from '../../data/mockAgriData';
import { 
  Truck, 
  Warehouse, 
  Clock, 
  MapPin, 
  Phone, 
  Star, 
  CheckCircle2, 
  ShieldCheck, 
  Navigation, 
  ThermometerSnowflake, 
  Percent, 
  Building2,
  Sparkles
} from 'lucide-react';

interface Step5Props {
  draft: CropListingDraft;
  selectedTransporter: TransporterOption | null;
  selectedWarehouse: WarehouseOption | null;
  logisticsChoice: 'instant_transporter' | 'warehouse_storage';
  onSelectLogisticsChoice: (choice: 'instant_transporter' | 'warehouse_storage') => void;
  onSelectTransporter: (t: TransporterOption) => void;
  onSelectWarehouse: (w: WarehouseOption) => void;
  language: Language;
}

export const Step5LogisticsStorage: React.FC<Step5Props> = ({
  draft,
  selectedTransporter,
  selectedWarehouse,
  logisticsChoice,
  onSelectLogisticsChoice,
  onSelectTransporter,
  onSelectWarehouse,
  language
}) => {
  const t = translations[language];

  return (
    <div className="space-y-6">
      
      {/* Tab Switcher: Direct Farmgate Truck vs Cold Storage / Warehouse */}
      <div className="flex p-1.5 rounded-2xl bg-emerald-100/80 border border-emerald-300">
        <button
          type="button"
          id="btn-tab-trucks"
          onClick={() => onSelectLogisticsChoice('instant_transporter')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            logisticsChoice === 'instant_transporter'
              ? 'bg-emerald-800 text-white shadow-md'
              : 'text-emerald-950 hover:bg-emerald-200/50'
          }`}
        >
          <Truck className="w-4 h-4 text-amber-300" />
          <span>{t.tabTrucks}</span>
        </button>

        <button
          type="button"
          id="btn-tab-warehouses"
          onClick={() => onSelectLogisticsChoice('warehouse_storage')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            logisticsChoice === 'warehouse_storage'
              ? 'bg-emerald-800 text-white shadow-md'
              : 'text-emerald-950 hover:bg-emerald-200/50'
          }`}
        >
          <Warehouse className="w-4 h-4 text-amber-300" />
          <span>{t.tabWarehouses}</span>
        </button>
      </div>

      {/* View 1: Available Farmgate Pickup Trucks */}
      {logisticsChoice === 'instant_transporter' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-emerald-950 font-bold">
            <span>Nearby GPS-Tracked Agri Transporters in {draft.district}</span>
            <span className="text-emerald-700">Auto-dispatched upon confirmation</span>
          </div>

          <div className="space-y-3">
            {MOCK_TRANSPORTERS.map((trans) => {
              const isSelected = selectedTransporter?.id === trans.id;

              return (
                <div
                  key={trans.id}
                  id={`transporter-card-${trans.id}`}
                  onClick={() => onSelectTransporter(trans)}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-900 text-white border-amber-400 shadow-md ring-2 ring-amber-400/50'
                      : 'bg-white hover:bg-emerald-50/60 border-emerald-200 text-slate-900'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-amber-400 text-slate-950' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        <Truck className="w-5 h-5" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm sm:text-base leading-tight">
                            {trans.vehicleType}
                          </h4>
                          {trans.gpsTracked && (
                            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300">
                              <Navigation className="w-2.5 h-2.5 inline" />
                              GPS Live
                            </span>
                          )}
                        </div>

                        <div className={`text-xs mt-0.5 ${isSelected ? 'text-emerald-200' : 'text-slate-600'}`}>
                          <span>Driver: <strong className="text-white sm:text-slate-900">{trans.driverName}</strong></span>
                          <span className="mx-1.5">•</span>
                          <span>{trans.transporterName}</span>
                        </div>

                        <div className="flex items-center gap-3 mt-2 text-xs">
                          <div className="flex items-center gap-1 text-amber-400 font-bold">
                            <Star className="w-3 h-3 fill-amber-400" />
                            <span>{trans.rating}</span>
                            <span className={`font-normal ${isSelected ? 'text-emerald-300' : 'text-slate-500'}`}>
                              ({trans.completedTrips} trips)
                            </span>
                          </div>
                          <div className={`flex items-center gap-1 font-semibold ${isSelected ? 'text-emerald-200' : 'text-emerald-800'}`}>
                            <MapPin className="w-3 h-3" />
                            <span>{trans.currentLocation}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-emerald-700/40">
                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1">
                        <div className={`text-xs font-bold flex items-center gap-1 ${
                          isSelected ? 'text-amber-300' : 'text-amber-700'
                        }`}>
                          <Clock className="w-3.5 h-3.5" />
                          <span>ETA: {trans.etaMinutes} Mins</span>
                        </div>

                        <div className={`text-lg font-mono font-extrabold ${
                          isSelected ? 'text-white' : 'text-emerald-950'
                        }`}>
                          ₹{trans.estimatedFreight.toLocaleString('en-IN')}
                          <span className="text-xs font-normal text-slate-400"> est.</span>
                        </div>

                        <div className={`text-[10px] ${isSelected ? 'text-emerald-300' : 'text-slate-500'}`}>
                          ₹{trans.ratePerKm}/km base
                        </div>
                      </div>

                      <button
                        type="button"
                        className={`mt-2 w-full sm:w-auto px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          isSelected
                            ? 'bg-amber-400 text-slate-950 ring-1 ring-white'
                            : 'bg-emerald-800 text-white hover:bg-emerald-900'
                        }`}
                      >
                        {isSelected ? '✓ Assigned' : t.assignTruckBtn}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* View 2: Cold Storage & WDRA Accredited Warehouses */}
      {logisticsChoice === 'warehouse_storage' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-emerald-950 font-bold">
            <span>Nearby WDRA Warehouses with Live Space</span>
            <span className="text-emerald-700">Eligible for 50% State Subsidy & e-NWR Loans</span>
          </div>

          <div className="space-y-3">
            {MOCK_WAREHOUSES.map((wh) => {
              const isSelected = selectedWarehouse?.id === wh.id;

              return (
                <div
                  key={wh.id}
                  id={`warehouse-card-${wh.id}`}
                  onClick={() => onSelectWarehouse(wh)}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-900 text-white border-amber-400 shadow-md ring-2 ring-amber-400/50'
                      : 'bg-white hover:bg-emerald-50/60 border-emerald-200 text-slate-900'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-amber-400 text-slate-950' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        <Warehouse className="w-5 h-5" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm sm:text-base leading-tight">
                            {wh.name}
                          </h4>
                          {wh.temperatureControlled && (
                            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[10px] font-bold bg-sky-100 text-sky-800">
                              <ThermometerSnowflake className="w-2.5 h-2.5 inline" />
                              2°C Cold Chain
                            </span>
                          )}
                        </div>

                        <div className={`text-xs mt-0.5 ${isSelected ? 'text-emerald-200' : 'text-slate-600'}`}>
                          <span>{wh.type}</span>
                          <span className="mx-1.5">•</span>
                          <span>{wh.location}, {wh.district} ({wh.distanceKm} km away)</span>
                        </div>

                        {/* Badges: Subsidy & e-NWR */}
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          {wh.subsidyEligible && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300">
                              <Percent className="w-2.5 h-2.5" />
                              {t.govtSubsidy}
                            </span>
                          )}
                          {wh.eNWRReady && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
                              <ShieldCheck className="w-2.5 h-2.5" />
                              {t.eNWRReady}
                            </span>
                          )}
                        </div>

                        {/* Space Availability Meter */}
                        <div className="mt-2.5 max-w-xs">
                          <div className="flex items-center justify-between text-[11px] font-semibold mb-1">
                            <span className={isSelected ? 'text-emerald-200' : 'text-slate-600'}>
                              {t.availableSpace}: <strong className="text-white sm:text-emerald-900">{wh.availableSpaceTonnes} MT</strong>
                            </span>
                            <span className={`text-[10px] font-mono ${isSelected ? 'text-emerald-300' : 'text-slate-500'}`}>
                              {wh.occupancyPercentage}% full
                            </span>
                          </div>
                          <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                            <div
                              className="bg-emerald-600 h-full rounded-full"
                              style={{ width: `${wh.occupancyPercentage}%` }}
                            />
                          </div>
                        </div>

                      </div>
                    </div>

                    <div className="sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-emerald-700/40">
                      <div className={`text-xs font-semibold ${isSelected ? 'text-emerald-300' : 'text-slate-500'}`}>
                        Storage Rate
                      </div>
                      <div className={`text-lg font-mono font-extrabold ${isSelected ? 'text-amber-300' : 'text-emerald-950'}`}>
                        ₹{wh.dailyRatePerQuintal}
                        <span className="text-xs font-normal"> /Qtl/Day</span>
                      </div>
                      <div className={`text-[11px] ${isSelected ? 'text-emerald-200' : 'text-slate-500'}`}>
                        Phone: {wh.contactNumber}
                      </div>

                      <button
                        type="button"
                        className={`mt-2 w-full sm:w-auto px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          isSelected
                            ? 'bg-amber-400 text-slate-950 ring-1 ring-white'
                            : 'bg-emerald-800 text-white hover:bg-emerald-900'
                        }`}
                      >
                        {isSelected ? '✓ Reserved Bay' : t.bookStorageBtn}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
};
