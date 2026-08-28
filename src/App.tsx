/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Language, 
  DealContract, 
  CropType, 
  BuyerBid 
} from './types';
import { translations } from './i18n/translations';
import { Header } from './components/Header';
import { MandiTicker } from './components/MandiTicker';
import { HeroSection } from './components/HeroSection';
import { SellWizardModal } from './components/SellWizard/SellWizardModal';
import { MandiPriceExplorer } from './components/MandiPriceExplorer';
import { AIPriceForecastTool } from './components/AIPriceForecastTool';
import { BuyerMarketplace } from './components/BuyerMarketplace';
import { FPOAggregationDashboard } from './components/FPOAggregationDashboard';
import { LogisticsHub } from './components/LogisticsHub';
import { MyOrdersView } from './components/MyOrdersView';
import { FarmerVoiceAssistant } from './components/FarmerVoiceAssistant';
import { Footer } from './components/Footer';
import { MOCK_BUYERS, MOCK_TRANSPORTERS } from './data/mockAgriData';
import { 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Truck, 
  PlusCircle, 
  Layers, 
  Users, 
  ArrowRight,
  CheckCircle2,
  Lock
} from 'lucide-react';

const INITIAL_DEMO_ORDER: DealContract = {
  orderId: 'AGRI-MH-2026-89421',
  crop: 'Onion',
  quantityQuintals: 50,
  grade: 'Grade A',
  selectedBid: MOCK_BUYERS[0],
  grossDealValue: 147500,
  escrowAdvanceLocked: 36875,
  transportCost: 1450,
  weighmentCharges: 250,
  platformServiceFee: 0,
  netFarmerPayout: 145800,
  logisticsChoice: 'instant_transporter',
  selectedTransporter: MOCK_TRANSPORTERS[0],
  timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
  status: 'Escrow Locked',
  qrPayload: 'ORDER:AGRI-MH-2026-89421|FARMER:Ramesh Shinde|CROP:Onion|QTY:50|PAYOUT:145800'
};

export default function App() {
  const [language, setLanguage] = useState<Language>('mr');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Nashik');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isSellWizardOpen, setIsSellWizardOpen] = useState<boolean>(false);
  const [prefilledCrop, setPrefilledCrop] = useState<CropType | undefined>('Onion');
  const [prefilledDistrict, setPrefilledDistrict] = useState<string | undefined>('Nashik');

  const [orders, setOrders] = useState<DealContract[]>(() => {
    try {
      const saved = localStorage.getItem('agriconnect_orders');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return [INITIAL_DEMO_ORDER];
  });

  useEffect(() => {
    try {
      localStorage.setItem('agriconnect_orders', JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  const handleSaveCompletedContract = (newContract: DealContract) => {
    setOrders(prev => [newContract, ...prev]);
  };

  const handleStartSellWizard = (crop?: CropType, district?: string) => {
    if (crop) setPrefilledCrop(crop);
    if (district) setPrefilledDistrict(district);
    setIsSellWizardOpen(true);
  };

  const handleSelectCropFromMandi = (crop: CropType, district?: string) => {
    setPrefilledCrop(crop);
    if (district) setPrefilledDistrict(district);
    setIsSellWizardOpen(true);
  };

  const t = translations[language];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* 1. Master Header with Language Selector & Nav */}
      <Header
        currentLanguage={language}
        onLanguageChange={setLanguage}
        selectedDistrict={selectedDistrict}
        onDistrictChange={setSelectedDistrict}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onStartSellWizard={() => handleStartSellWizard('Onion', selectedDistrict)}
        ordersCount={orders.length}
      />

      {/* 2. Live APMC Scrolling Ticker */}
      <MandiTicker
        language={language}
        onSelectCrop={(cropName) => handleStartSellWizard(cropName as CropType, selectedDistrict)}
      />

      {/* 3. Main Dynamic Body */}
      <main className="flex-1">
        {activeTab === 'dashboard' && (
          <div className="space-y-8 pb-12">
            
            {/* Hero Section */}
            <HeroSection
              language={language}
              selectedDistrict={selectedDistrict}
              onStartSellWizard={() => handleStartSellWizard('Onion', selectedDistrict)}
              onOpenForecast={() => setActiveTab('forecast')}
              onOpenBids={() => setActiveTab('bids')}
              onOpenLogistics={() => setActiveTab('logistics')}
              onOpenFPO={() => setActiveTab('fpo')}
            />

            {/* Dashboard Content Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              
              {/* Quick 3-Pillar Highlight Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                {/* Pillar 1 */}
                <div 
                  onClick={() => setActiveTab('forecast')}
                  className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-emerald-500/50 transition-all duration-200 cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-3">
                      <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center font-bold">
                        <Sparkles className="w-5 h-5 text-amber-500" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-slate-900 group-hover:text-emerald-800 transition-colors">
                          AI Price Forecast & Sell Window
                        </h3>
                        <p className="text-xs text-slate-500">Know when to HOLD vs SELL NOW</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2">
                      Our machine learning models analyze Agmarknet spot trends and IMD weather radar to predict price swings up to 5 days in advance.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-700 flex items-center gap-1 group-hover:text-emerald-900">
                    <span>Check AI Predictions</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Pillar 2 */}
                <div 
                  onClick={() => setActiveTab('bids')}
                  className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-emerald-500/50 transition-all duration-200 cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-3">
                      <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center font-bold">
                        <ShieldCheck className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-slate-900 group-hover:text-emerald-800 transition-colors">
                          Direct Bids & 100% Escrow
                        </h3>
                        <p className="text-xs text-slate-500">BigBasket, ITC & Certified Exporters</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2">
                      Corporate buyers pre-fund 25% advance escrow before farmgate pickup. Balance is paid directly to your bank account via instant UPI.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-700 flex items-center gap-1 group-hover:text-emerald-900">
                    <span>Browse Active Bids</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Pillar 3 */}
                <div 
                  onClick={() => setActiveTab('fpo')}
                  className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-emerald-500/50 transition-all duration-200 cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-3">
                      <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center font-bold">
                        <Users className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-slate-900 group-hover:text-emerald-800 transition-colors">
                          FPO 10+ Ton Bulk Aggregation
                        </h3>
                        <p className="text-xs text-slate-500">+8-15% Corporate Bulk Premium</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2">
                      Pool individual smallholder yields into single metric-ton lots with automated multi-farmer bank split calculation.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-700 flex items-center gap-1 group-hover:text-emerald-900">
                    <span>Open FPO Bulk Pool</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </div>

              {/* Integrated Mandi Prices Section Preview */}
              <div className="space-y-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                      Live Maharashtra Mandi Rates Overview
                    </h2>
                    <p className="text-xs text-slate-500">
                      Real-time modal rates and arrivals from MSAMB Agmarknet network
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('mandi')}
                    className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 cursor-pointer bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <span>View All 36 Districts</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <MandiPriceExplorer
                  language={language}
                  onSelectCropToSell={handleSelectCropFromMandi}
                />
              </div>

              {/* Kisan AI Voice & Text Query Assistant */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                    Kisan Digital Sahayak (AI Agricultural Intelligence)
                  </h2>
                </div>
                <FarmerVoiceAssistant language={language} />
              </div>

            </div>

          </div>
        )}

        {/* Tab 2: AI Price Forecast */}
        {activeTab === 'forecast' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AIPriceForecastTool
              language={language}
              onLaunchSellForCrop={(crop) => handleStartSellWizard(crop, selectedDistrict)}
            />
          </div>
        )}

        {/* Tab 3: Live Mandi Explorer */}
        {activeTab === 'mandi' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <MandiPriceExplorer
              language={language}
              onSelectCropToSell={handleSelectCropFromMandi}
            />
          </div>
        )}

        {/* Tab 4: Buyer Marketplace Bids */}
        {activeTab === 'bids' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <BuyerMarketplace
              language={language}
              onOpenSellWizardWithBid={(bid) => {
                handleStartSellWizard('Onion', bid.district);
              }}
            />
          </div>
        )}

        {/* Tab 5: FPO Aggregation */}
        {activeTab === 'fpo' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <FPOAggregationDashboard
              language={language}
              onOpenSellWizardForFPO={() => handleStartSellWizard('Onion', selectedDistrict)}
            />
          </div>
        )}

        {/* Tab 6: Logistics & Storage Hub */}
        {activeTab === 'logistics' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <LogisticsHub
              language={language}
              onOpenSellWizard={() => handleStartSellWizard('Onion', selectedDistrict)}
            />
          </div>
        )}

        {/* Tab 7: My Orders & Digital Gatepasses */}
        {activeTab === 'orders' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <MyOrdersView
              orders={orders}
              language={language}
              onStartNewListing={() => handleStartSellWizard('Onion', selectedDistrict)}
            />
          </div>
        )}
      </main>

      {/* 4. 6-Step Sell Crop Modal Wizard */}
      <SellWizardModal
        isOpen={isSellWizardOpen}
        onClose={() => setIsSellWizardOpen(false)}
        language={language}
        defaultCrop={prefilledCrop}
        defaultDistrict={prefilledDistrict}
        onSaveCompletedContract={handleSaveCompletedContract}
        onViewAllOrders={() => setActiveTab('orders')}
      />

      {/* 5. Footer */}
      <Footer language={language} />

    </div>
  );
}
