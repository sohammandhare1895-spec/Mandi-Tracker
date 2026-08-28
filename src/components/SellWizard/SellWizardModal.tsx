import React, { useState } from 'react';
import { 
  CropListingDraft, 
  BuyerBid, 
  DealContract, 
  Language, 
  TransporterOption, 
  WarehouseOption 
} from '../../types';
import { translations } from '../../i18n/translations';
import { MOCK_BUYERS, MOCK_TRANSPORTERS } from '../../data/mockAgriData';
import { Step1CropDetails } from './Step1CropDetails';
import { Step2AIPriceAdvisory } from './Step2AIPriceAdvisory';
import { Step3BuyerMatchmaking } from './Step3BuyerMatchmaking';
import { Step4EscrowContract } from './Step4EscrowContract';
import { Step5LogisticsStorage } from './Step5LogisticsStorage';
import { Step6DigitalReceipt } from './Step6DigitalReceipt';
import { 
  X, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  ShieldCheck, 
  FileCheck, 
  Sparkles,
  Layers,
  ShoppingBag,
  Lock,
  Truck,
  QrCode
} from 'lucide-react';

interface SellWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onSaveCompletedContract: (contract: DealContract) => void;
  onViewAllOrders: () => void;
  defaultCrop?: string;
  defaultDistrict?: string;
}

export const SellWizardModal: React.FC<SellWizardModalProps> = ({
  isOpen,
  onClose,
  language,
  onSaveCompletedContract,
  onViewAllOrders,
  defaultCrop,
  defaultDistrict
}) => {
  const t = translations[language];

  // Current active step (1 to 6)
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [draft, setDraft] = useState<CropListingDraft>({
    crop: (defaultCrop as any) || 'Onion',
    quantity: 50,
    unit: 'Quintals',
    harvestDate: new Date().toISOString().split('T')[0],
    grade: 'Grade A',
    district: defaultDistrict || 'Nashik',
    taluka: 'Lasalgaon / Niphad',
    pincode: '422306',
    farmerName: 'Ramesh Balasaheb Shinde',
    farmerPhone: '+91 98224 90123',
    farmerAadhaarLast4: '8912',
    photos: ['https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&auto=format&fit=crop&q=80'],
    expectedBasePrice: 2850
  });

  const [selectedBid, setSelectedBid] = useState<BuyerBid | null>(MOCK_BUYERS[0]);
  const [agreedToTerms, setAgreedToTerms] = useState<boolean>(true);
  const [logisticsChoice, setLogisticsChoice] = useState<'instant_transporter' | 'warehouse_storage'>('instant_transporter');
  const [selectedTransporter, setSelectedTransporter] = useState<TransporterOption | null>(MOCK_TRANSPORTERS[0]);
  const [selectedWarehouse, setSelectedWarehouse] = useState<WarehouseOption | null>(null);
  const [completedContract, setCompletedContract] = useState<DealContract | null>(null);

  if (!isOpen) return null;

  const handleUpdateDraft = (updated: Partial<CropListingDraft>) => {
    setDraft(prev => ({ ...prev, ...updated }));
  };

  const stepsHeader = [
    { num: 1, title: t.step1Title, icon: Layers },
    { num: 2, title: t.step2Title, icon: Sparkles },
    { num: 3, title: t.step3Title, icon: ShoppingBag },
    { num: 4, title: t.step4Title, icon: Lock },
    { num: 5, title: t.step5Title, icon: Truck },
    { num: 6, title: t.step6Title, icon: QrCode }
  ];

  const handleNext = () => {
    if (currentStep === 1) {
      if (!draft.crop || !draft.quantity || !draft.district) {
        alert('Please complete crop name, quantity, and district.');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(3);
    } else if (currentStep === 3) {
      if (!selectedBid) {
        setSelectedBid(MOCK_BUYERS[0]);
      }
      setCurrentStep(4);
    } else if (currentStep === 4) {
      if (!agreedToTerms) {
        alert('Please agree to digital escrow contract terms to proceed.');
        return;
      }
      setCurrentStep(5);
    } else if (currentStep === 5) {
      // Create and lock final deal contract
      const quantityQuintals = draft.unit === 'Tons' ? draft.quantity * 10 : draft.quantity;
      const grossDealValue = (selectedBid?.bidPricePerQuintal || 2950) * quantityQuintals;
      const transportCost = logisticsChoice === 'instant_transporter' ? (selectedTransporter?.estimatedFreight || 1450) : 650;
      const weighmentCharges = 250;
      const escrowAdvanceLocked = Math.round(grossDealValue * 0.25);
      const netFarmerPayout = grossDealValue - transportCost - weighmentCharges;

      const randomSuffix = Math.floor(10000 + Math.random() * 90000);
      const orderId = `AGRI-MH-2026-${randomSuffix}`;

      const newContract: DealContract = {
        orderId,
        crop: draft.crop,
        quantityQuintals,
        grade: draft.grade,
        selectedBid: selectedBid || MOCK_BUYERS[0],
        grossDealValue,
        escrowAdvanceLocked,
        transportCost,
        weighmentCharges,
        platformServiceFee: 0,
        netFarmerPayout,
        logisticsChoice,
        selectedTransporter: selectedTransporter || undefined,
        selectedWarehouse: selectedWarehouse || undefined,
        timestamp: new Date().toISOString(),
        status: 'Escrow Locked',
        qrPayload: `ORDER:${orderId}|FARMER:${draft.farmerName}|CROP:${draft.crop}|QTY:${quantityQuintals}|PAYOUT:${netFarmerPayout}`
      };

      setCompletedContract(newContract);
      onSaveCompletedContract(newContract);
      setCurrentStep(6);
    }
  };

  const handleBack = () => {
    if (currentStep > 1 && currentStep < 6) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleResetForNew = () => {
    setCurrentStep(1);
    setCompletedContract(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 lg:p-6 animate-in fade-in duration-200">
      
      <div className="relative bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-emerald-300/60 overflow-hidden">
        
        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white px-5 sm:px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="font-extrabold text-base sm:text-lg tracking-tight">
                6-Step Sell Crop & Escrow Wizard
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-700 text-amber-300 border border-emerald-500 uppercase">
                Step {currentStep} of 6
              </span>
            </div>
            <p className="text-xs text-emerald-200 mt-0.5">
              Direct Farmer ➜ Verified Buyer Matchmaking with Guaranteed Escrow Payout
            </p>
          </div>

          <button
            type="button"
            id="btn-close-wizard-modal"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-emerald-950/60 hover:bg-emerald-950 text-emerald-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-emerald-700/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 6-Step Visual Step Indicator Progress Bar */}
        <div className="bg-emerald-50/90 border-b border-emerald-200/80 px-4 sm:px-6 py-2.5 overflow-x-auto no-scrollbar shrink-0">
          <div className="flex items-center justify-between min-w-[580px] gap-2">
            {stepsHeader.map((s) => {
              const isPast = currentStep > s.num;
              const isCurrent = currentStep === s.num;
              const StepIcon = s.icon;

              return (
                <div
                  key={s.num}
                  id={`wizard-step-indicator-${s.num}`}
                  onClick={() => {
                    if (s.num < currentStep) setCurrentStep(s.num);
                  }}
                  className={`flex items-center gap-2 cursor-pointer transition-colors ${
                    isCurrent
                      ? 'text-emerald-950 font-extrabold'
                      : isPast
                      ? 'text-emerald-700 font-semibold'
                      : 'text-slate-400 font-medium'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs transition-all ${
                      isPast
                        ? 'bg-emerald-700 text-white font-bold'
                        : isCurrent
                        ? 'bg-amber-500 text-slate-950 font-extrabold ring-2 ring-emerald-800'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {isPast ? <Check className="w-4 h-4" /> : <StepIcon className="w-3.5 h-3.5" />}
                  </div>

                  <span className="text-xs whitespace-nowrap">
                    {s.title}
                  </span>

                  {s.num < 6 && (
                    <div className={`w-4 sm:w-6 h-0.5 mx-1 ${
                      isPast ? 'bg-emerald-600' : 'bg-slate-200'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-slate-50/50">
          {currentStep === 1 && (
            <Step1CropDetails
              draft={draft}
              onChange={handleUpdateDraft}
              language={language}
            />
          )}

          {currentStep === 2 && (
            <Step2AIPriceAdvisory
              draft={draft}
              language={language}
            />
          )}

          {currentStep === 3 && (
            <Step3BuyerMatchmaking
              draft={draft}
              selectedBid={selectedBid}
              onSelectBid={setSelectedBid}
              language={language}
            />
          )}

          {currentStep === 4 && selectedBid && (
            <Step4EscrowContract
              draft={draft}
              selectedBid={selectedBid}
              transportCost={logisticsChoice === 'instant_transporter' ? (selectedTransporter?.estimatedFreight || 1450) : 650}
              weighmentFee={250}
              agreedToTerms={agreedToTerms}
              onToggleTerms={setAgreedToTerms}
              language={language}
            />
          )}

          {currentStep === 5 && (
            <Step5LogisticsStorage
              draft={draft}
              selectedTransporter={selectedTransporter}
              selectedWarehouse={selectedWarehouse}
              logisticsChoice={logisticsChoice}
              onSelectLogisticsChoice={setLogisticsChoice}
              onSelectTransporter={setSelectedTransporter}
              onSelectWarehouse={setSelectedWarehouse}
              language={language}
            />
          )}

          {currentStep === 6 && completedContract && (
            <Step6DigitalReceipt
              contract={completedContract}
              language={language}
              onViewAllOrders={() => {
                onClose();
                onViewAllOrders();
              }}
              onNewListing={handleResetForNew}
            />
          )}
        </div>

        {/* Modal Bottom Action Bar (Steps 1 to 5) */}
        {currentStep < 6 && (
          <div className="bg-white border-t border-emerald-200/80 px-5 sm:px-6 py-3.5 flex items-center justify-between shrink-0">
            <button
              type="button"
              id="wizard-btn-back"
              disabled={currentStep === 1}
              onClick={handleBack}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                currentStep === 1
                  ? 'opacity-40 pointer-events-none text-slate-400'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.btnBack}</span>
            </button>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 hidden sm:inline">
                {currentStep === 1 && 'Next: AI Price Advisory & Sell Window'}
                {currentStep === 2 && 'Next: Match with Live Buyer Bids'}
                {currentStep === 3 && 'Next: Digital Smart Contract Breakdown'}
                {currentStep === 4 && 'Next: Assign Farmgate Pickup Truck'}
                {currentStep === 5 && 'Next: Lock Escrow & Generate Gatepass'}
              </span>

              <button
                type="button"
                id="wizard-btn-continue"
                onClick={handleNext}
                className="flex items-center gap-2 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white text-xs sm:text-sm font-extrabold px-5 sm:px-6 py-2.5 rounded-xl shadow-md shadow-emerald-900/20 active:scale-95 transition-all cursor-pointer"
              >
                <span>{currentStep === 5 ? 'Lock Deal & Generate Gatepass' : t.btnContinue}</span>
                <ArrowRight className="w-4 h-4 text-amber-300" />
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
