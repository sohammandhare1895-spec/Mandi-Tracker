import React from 'react';
import { 
  CropListingDraft, 
  Language, 
  CropType, 
  QualityGrade 
} from '../../types';
import { translations } from '../../i18n/translations';
import { CROPS_DATA, MAHARASHTRA_DISTRICTS } from '../../data/mockAgriData';
import { 
  Camera, 
  Upload, 
  CheckCircle2, 
  Info, 
  Sparkles, 
  MapPin, 
  UserCheck, 
  Layers 
} from 'lucide-react';

interface Step1Props {
  draft: CropListingDraft;
  onChange: (updated: Partial<CropListingDraft>) => void;
  language: Language;
}

const SAMPLE_PHOTO_PRESETS: Record<CropType, string> = {
  Onion: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&auto=format&fit=crop&q=80',
  Soybean: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=400&auto=format&fit=crop&q=80',
  Cotton: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=400&auto=format&fit=crop&q=80',
  Wheat: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&auto=format&fit=crop&q=80',
  Pomegranate: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&auto=format&fit=crop&q=80',
  Grapes: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400&auto=format&fit=crop&q=80',
  Tomato: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&auto=format&fit=crop&q=80',
  Turmeric: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&auto=format&fit=crop&q=80',
  Maize: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&auto=format&fit=crop&q=80',
  Sugarcane: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&auto=format&fit=crop&q=80'
};

export const Step1CropDetails: React.FC<Step1Props> = ({ draft, onChange, language }) => {
  const t = translations[language];

  const handleUnitToggle = (newUnit: 'Quintals' | 'Tons') => {
    if (newUnit === draft.unit) return;
    if (newUnit === 'Tons') {
      onChange({ unit: 'Tons', quantity: Math.max(1, Number((draft.quantity / 10).toFixed(1))) });
    } else {
      onChange({ unit: 'Quintals', quantity: Math.round(draft.quantity * 10) });
    }
  };

  const handleApplyPresetPhoto = (crop: CropType) => {
    const photoUrl = SAMPLE_PHOTO_PRESETS[crop];
    onChange({ photos: [photoUrl] });
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Crop Selection */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950 mb-2">
          {t.selectCrop} <span className="text-rose-500">*</span>
        </label>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {CROPS_DATA.map((cropItem) => {
            const isSelected = draft.crop === cropItem.type;
            const localizedName = cropItem.name[language] || cropItem.type;

            return (
              <button
                type="button"
                key={cropItem.type}
                id={`crop-select-${cropItem.type}`}
                onClick={() => {
                  onChange({ 
                    crop: cropItem.type,
                    expectedBasePrice: cropItem.defaultBasePrice,
                    photos: [SAMPLE_PHOTO_PRESETS[cropItem.type]]
                  });
                }}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-emerald-800 text-white border-emerald-900 shadow-md ring-2 ring-amber-400'
                    : 'bg-white hover:bg-emerald-50/70 border-emerald-200/80 text-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      isSelected ? 'bg-emerald-900 text-amber-300' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {cropItem.season}
                    </span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-300" />}
                  </div>
                  <div className="font-bold text-xs sm:text-sm leading-snug">
                    {cropItem.type}
                  </div>
                  <div className={`text-[11px] truncate mt-0.5 ${isSelected ? 'text-emerald-200' : 'text-slate-500'}`}>
                    {localizedName}
                  </div>
                </div>

                <div className={`text-[10px] font-mono mt-2 pt-1 border-t ${
                  isSelected ? 'border-emerald-700 text-amber-300' : 'border-emerald-100 text-emerald-700 font-semibold'
                }`}>
                  Avg ₹{cropItem.defaultBasePrice}/Qtl
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Quantity & Harvest Date */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Quantity with Unit Selector */}
        <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-200/80">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold text-emerald-950 uppercase tracking-wider">
              {t.enterQuantity} <span className="text-rose-500">*</span>
            </label>
            <div className="inline-flex rounded-lg border border-emerald-300 bg-white p-0.5 text-xs font-bold">
              <button
                type="button"
                id="unit-quintals-btn"
                onClick={() => handleUnitToggle('Quintals')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  draft.unit === 'Quintals'
                    ? 'bg-emerald-800 text-white'
                    : 'text-slate-600 hover:text-emerald-900'
                }`}
              >
                Quintals (Qtl)
              </button>
              <button
                type="button"
                id="unit-tons-btn"
                onClick={() => handleUnitToggle('Tons')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  draft.unit === 'Tons'
                    ? 'bg-emerald-800 text-white'
                    : 'text-slate-600 hover:text-emerald-900'
                }`}
              >
                Metric Tons (MT)
              </button>
            </div>
          </div>

          <div className="relative flex items-center">
            <input
              type="number"
              id="input-crop-quantity"
              min="1"
              max="1000"
              value={draft.quantity}
              onChange={(e) => onChange({ quantity: Math.max(1, Number(e.target.value)) })}
              className="w-full text-lg font-mono font-bold text-emerald-950 bg-white border border-emerald-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
              placeholder="e.g. 50"
            />
            <div className="absolute right-3 text-xs font-bold text-slate-500">
              {draft.unit === 'Quintals' ? `≈ ${(draft.quantity / 10).toFixed(1)} MT` : `≈ ${draft.quantity * 10} Qtl`}
            </div>
          </div>
          <p className="text-[11px] text-emerald-800/80 mt-1.5 font-medium">
            1 Ton = 10 Quintals = 1,000 Kilograms
          </p>
        </div>

        {/* Harvest Date */}
        <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-200/80">
          <label className="block text-xs font-bold text-emerald-950 uppercase tracking-wider mb-2">
            {t.harvestDate} <span className="text-rose-500">*</span>
          </label>
          <input
            type="date"
            id="input-harvest-date"
            value={draft.harvestDate}
            onChange={(e) => onChange({ harvestDate: e.target.value })}
            className="w-full text-sm font-semibold text-emerald-950 bg-white border border-emerald-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
          />
          <p className="text-[11px] text-emerald-800/80 mt-1.5 font-medium">
            Buyers prioritize lots available for immediate dispatch or within 5 days.
          </p>
        </div>

      </div>

      {/* 3. Quality Grade Selection */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950 mb-2">
          {t.qualityGrade} <span className="text-rose-500">*</span>
        </label>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              grade: 'Grade A' as QualityGrade,
              label: t.gradeA,
              badge: 'Highest Price (+10-15%)',
              badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
              desc: 'Uniform size, <10% moisture, zero disease spots, export ready'
            },
            {
              grade: 'Grade B' as QualityGrade,
              label: t.gradeB,
              badge: 'Standard Market Rate',
              badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
              desc: 'Good commercial mandi grade, standard size, minor skin variations'
            },
            {
              grade: 'Grade C' as QualityGrade,
              label: t.gradeC,
              badge: 'Processing / Puree Rate',
              badgeColor: 'bg-slate-100 text-slate-800 border-slate-300',
              desc: 'Mixed sizes, higher moisture, ideal for industrial processing'
            }
          ].map((item) => {
            const isSelected = draft.grade === item.grade;

            return (
              <div
                key={item.grade}
                id={`grade-select-${item.grade.replace(' ', '-').toLowerCase()}`}
                onClick={() => onChange({ grade: item.grade })}
                className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-emerald-800 text-white border-emerald-900 shadow-md ring-2 ring-amber-400'
                    : 'bg-white hover:bg-emerald-50/70 border-emerald-200 text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-extrabold text-sm">{item.grade}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                    isSelected ? 'bg-amber-400 text-slate-950 border-amber-300' : item.badgeColor
                  }`}>
                    {item.badge}
                  </span>
                </div>
                <div className={`text-xs font-semibold ${isSelected ? 'text-emerald-100' : 'text-slate-700'}`}>
                  {item.label}
                </div>
                <p className={`text-[11px] mt-1 ${isSelected ? 'text-emerald-200' : 'text-slate-500'}`}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Location & Farmer Identity */}
      <div className="p-4 rounded-xl bg-white border border-emerald-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm border-b border-emerald-100 pb-2">
          <MapPin className="w-4 h-4 text-emerald-700" />
          <span>{t.farmLocation} & {t.farmerDetails}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
              {t.selectDistrict} <span className="text-rose-500">*</span>
            </label>
            <select
              id="input-district"
              value={draft.district}
              onChange={(e) => onChange({ district: e.target.value })}
              className="w-full text-xs font-semibold text-emerald-950 bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-2 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            >
              {MAHARASHTRA_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
              {t.talukaVillage} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              id="input-taluka"
              value={draft.taluka}
              onChange={(e) => onChange({ taluka: e.target.value })}
              placeholder="e.g. Lasalgaon / Niphad"
              className="w-full text-xs font-semibold text-emerald-950 bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-2 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
              {t.pincode} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              id="input-pincode"
              maxLength={6}
              value={draft.pincode}
              onChange={(e) => onChange({ pincode: e.target.value })}
              placeholder="e.g. 422306"
              className="w-full text-xs font-semibold text-emerald-950 bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-2 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
              {t.farmerName} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              id="input-farmer-name"
              value={draft.farmerName}
              onChange={(e) => onChange({ farmerName: e.target.value })}
              placeholder="e.g. Ramesh Shinde"
              className="w-full text-xs font-semibold text-emerald-950 bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-2 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
              {t.mobileNumber} <span className="text-rose-500">*</span>
            </label>
            <input
              type="tel"
              id="input-farmer-phone"
              value={draft.farmerPhone}
              onChange={(e) => onChange({ farmerPhone: e.target.value })}
              placeholder="+91 98220 XXXXX"
              className="w-full text-xs font-semibold text-emerald-950 bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-2 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
              {t.aadhaarDigits}
            </label>
            <input
              type="text"
              id="input-farmer-aadhaar"
              maxLength={4}
              value={draft.farmerAadhaarLast4}
              onChange={(e) => onChange({ farmerAadhaarLast4: e.target.value })}
              placeholder="XXXX (e.g. 7821)"
              className="w-full text-xs font-semibold text-emerald-950 bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-2 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            />
          </div>
        </div>
      </div>

      {/* 5. Crop Photo Sample */}
      <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold text-emerald-950 uppercase tracking-wider">
            {t.uploadPhotos}
          </label>
          <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">
            +10% Higher Bids With Visual Verification
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {draft.photos.length > 0 ? (
            <div className="relative group">
              <img
                src={draft.photos[0]}
                alt="Selected crop sample"
                referrerPolicy="no-referrer"
                className="w-24 h-24 object-cover rounded-xl border-2 border-emerald-600 shadow-sm"
              />
              <span className="absolute bottom-1 right-1 bg-emerald-800 text-white text-[9px] font-bold px-1 rounded">
                Verified Sample
              </span>
            </div>
          ) : (
            <div className="w-24 h-24 rounded-xl border-2 border-dashed border-emerald-300 bg-white flex flex-col items-center justify-center text-slate-400 text-xs">
              <Camera className="w-6 h-6 mb-1 text-emerald-600" />
              <span>No photo</span>
            </div>
          )}

          <div className="space-y-1.5">
            <button
              type="button"
              id="btn-apply-sample-photo"
              onClick={() => handleApplyPresetPhoto(draft.crop)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 text-white text-xs font-bold hover:bg-emerald-900 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Auto-Attach {draft.crop} Sample Proof</span>
            </button>
            <p className="text-[11px] text-slate-500">
              High resolution photo improves AI quality grading score and attracts export buyers.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
