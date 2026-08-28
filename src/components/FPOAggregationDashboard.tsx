import React, { useState } from 'react';
import { 
  FPOBulkLot, 
  FarmerContributor, 
  Language, 
  CropType, 
  QualityGrade 
} from '../types';
import { translations } from '../i18n/translations';
import { MOCK_FPO_POOLS, CROPS_DATA } from '../data/mockAgriData';
import { 
  Users, 
  Plus, 
  Coins, 
  Building2, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowUpRight, 
  Sparkles, 
  TrendingUp, 
  FileSpreadsheet, 
  Percent, 
  Layers, 
  Award,
  Send,
  X
} from 'lucide-react';

interface FPOAggregationProps {
  language: Language;
  onOpenSellWizardForFPO?: () => void;
}

export const FPOAggregationDashboard: React.FC<FPOAggregationProps> = ({
  language,
  onOpenSellWizardForFPO
}) => {
  const t = translations[language];
  const [pools, setPools] = useState<FPOBulkLot[]>(MOCK_FPO_POOLS);
  const [selectedPoolId, setSelectedPoolId] = useState<string>(MOCK_FPO_POOLS[0].id);
  const [showAddContributorModal, setShowAddContributorModal] = useState<boolean>(false);

  // New Contributor Form
  const [newContributorName, setNewContributorName] = useState('');
  const [newContributorVillage, setNewContributorVillage] = useState('');
  const [newContributorPhone, setNewContributorPhone] = useState('');
  const [newContributorTonnage, setNewContributorTonnage] = useState<number>(3.0);
  const [newContributorMoisture, setNewContributorMoisture] = useState<number>(10.5);

  const activePool = pools.find(p => p.id === selectedPoolId) || pools[0];
  const progressPercent = Math.min(100, Math.round((activePool.currentPooledTonnes / activePool.targetLotSizeTonnes) * 100));

  const handleAddContributor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContributorName || !newContributorTonnage) return;

    const newTonnage = Number(newContributorTonnage);
    const updatedPooledTonnes = activePool.currentPooledTonnes + newTonnage;
    const pricePerTon = activePool.minPricePerTon;
    const calculatedPayout = Math.round(newTonnage * pricePerTon);

    const newContrib: FarmerContributor = {
      id: `c-${Date.now()}`,
      name: newContributorName,
      village: newContributorVillage || 'Niphad, Nashik',
      phone: newContributorPhone || '+91 98220 99881',
      allocatedTonnage: newTonnage,
      grade: 'Grade A',
      moisturePercentage: newContributorMoisture,
      bankAccountLast4: Math.floor(1000 + Math.random() * 9000).toString(),
      sharePercentage: Number(((newTonnage / updatedPooledTonnes) * 100).toFixed(1)),
      calculatedPayout,
      status: 'Verified'
    };

    const updatedPools = pools.map(p => {
      if (p.id === activePool.id) {
        const newContributorsList = [...p.contributors, newContrib];
        // Recalculate share percentages
        const total = updatedPooledTonnes;
        const rebalanced = newContributorsList.map(c => ({
          ...c,
          sharePercentage: Number(((c.allocatedTonnage / total) * 100).toFixed(1)),
          calculatedPayout: Math.round(c.allocatedTonnage * p.minPricePerTon)
        }));

        return {
          ...p,
          currentPooledTonnes: total,
          contributors: rebalanced
        };
      }
      return p;
    });

    setPools(updatedPools);
    setShowAddContributorModal(false);
    setNewContributorName('');
    setNewContributorTonnage(3.0);
  };

  const handleSealLotAndBid = () => {
    alert(`Bulk Lot #${activePool.id} (${activePool.currentPooledTonnes} Tonnes) sealed and submitted to Corporate RFP portal for ITC & Reliance Agri Sourcing!`);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-950 text-white rounded-3xl p-6 shadow-xl border border-emerald-500/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-amber-400 text-slate-950 shadow-md">
                <Users className="w-5 h-5" />
              </span>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-white">
                  {t.fpoTitle}
                </h1>
                <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
                  {t.fpoSubtitle}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="btn-add-contributor"
              onClick={() => setShowAddContributorModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Pool Farmer Yield</span>
            </button>
          </div>
        </div>

        {/* Active Corporate RFQ Ticker */}
        <div className="mt-5 pt-4 border-t border-emerald-700/60 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-700/50">
            <div className="text-emerald-300 font-semibold">ITC Agri Corporate Sourcing</div>
            <div className="font-bold text-amber-300 text-sm mt-0.5">₹31,500 / Ton Onion (25T Lot)</div>
            <div className="text-[10px] text-emerald-400">+11% premium over local Mandi rate</div>
          </div>

          <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-700/50">
            <div className="text-emerald-300 font-semibold">Adani Wilmar Solvent RFP</div>
            <div className="font-bold text-amber-300 text-sm mt-0.5">₹52,800 / Ton Soybean (40T Lot)</div>
            <div className="text-[10px] text-emerald-400">Direct factory gate delivery escrow</div>
          </div>

          <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-700/50">
            <div className="text-emerald-300 font-semibold">Haldiram Agro Processing</div>
            <div className="font-bold text-amber-300 text-sm mt-0.5">₹78,000 / Ton Cotton / Turmeric</div>
            <div className="text-[10px] text-emerald-400">100% Escrow deposit confirmed</div>
          </div>
        </div>
      </div>

      {/* 2. Pool Selector & Progress Meter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Active Pool Selector */}
        <div className="lg:col-span-4 space-y-3">
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Active FPO Bulk Aggregation Pools
          </div>

          {pools.map((pool) => {
            const isSelected = pool.id === activePool.id;
            const percent = Math.round((pool.currentPooledTonnes / pool.targetLotSizeTonnes) * 100);

            return (
              <div
                key={pool.id}
                id={`pool-card-${pool.id}`}
                onClick={() => setSelectedPoolId(pool.id)}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-900 text-white border-amber-400 shadow-md ring-2 ring-amber-400/50'
                    : 'bg-white hover:bg-emerald-50/60 border-emerald-200 text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-sm leading-snug">{pool.fpoName}</span>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                    isSelected ? 'bg-amber-400 text-slate-950' : 'bg-emerald-100 text-emerald-900'
                  }`}>
                    {pool.crop}
                  </span>
                </div>

                <div className={`text-xs mt-1 ${isSelected ? 'text-emerald-200' : 'text-slate-600'}`}>
                  Target: <strong>{pool.targetLotSizeTonnes} MT</strong> • Current: <strong className="font-mono text-amber-300">{pool.currentPooledTonnes} MT</strong> ({pool.contributors.length} farmers)
                </div>

                {/* Progress bar */}
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[11px] font-semibold mb-1">
                    <span className={isSelected ? 'text-emerald-200' : 'text-slate-600'}>Lot Completion</span>
                    <span className="font-bold">{percent}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        percent >= 100 ? 'bg-amber-400' : 'bg-emerald-600'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Pool Overview & Contributor Breakdown Table */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Active Pool Summary Card */}
          <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <div className="text-xs text-slate-500 font-medium">FPO Bulk Lot #{activePool.id}</div>
                <h3 className="text-lg font-extrabold text-emerald-950">
                  {activePool.fpoName} ({activePool.crop})
                </h3>
              </div>

              <div className="text-right">
                <div className="text-xs text-slate-500 font-medium">Contract Floor Rate</div>
                <div className="text-xl font-mono font-extrabold text-emerald-900">
                  ₹{activePool.minPricePerTon.toLocaleString('en-IN')} <span className="text-xs font-normal">/MT (₹{activePool.minPricePerTon / 10}/Qtl)</span>
                </div>
              </div>
            </div>

            {/* Metrics Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                <span className="text-slate-500 font-medium">Pooled Volume</span>
                <div className="text-base font-extrabold text-emerald-950 font-mono mt-0.5">
                  {activePool.currentPooledTonnes} / {activePool.targetLotSizeTonnes} MT
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                <span className="text-slate-500 font-medium">Total Lot Valuation</span>
                <div className="text-base font-extrabold text-emerald-950 font-mono mt-0.5">
                  ₹{(activePool.currentPooledTonnes * activePool.minPricePerTon).toLocaleString('en-IN')}
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                <span className="text-slate-500 font-medium">Target Buyer</span>
                <div className="text-xs font-bold text-emerald-950 truncate mt-1">
                  {activePool.corporateBuyerTarget}
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                <span className="text-slate-500 font-medium">Status</span>
                <div className="text-xs font-extrabold text-emerald-800 flex items-center gap-1 mt-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  <span>{activePool.status}</span>
                </div>
              </div>
            </div>

            {/* Seal Lot Button */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-500">
                Deadline for pooling: <strong>{activePool.deadlineDate}</strong>
              </span>
              <button
                type="button"
                id="btn-seal-lot"
                onClick={handleSealLotAndBid}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
              >
                <Send className="w-3.5 h-3.5 text-amber-300" />
                <span>Seal Lot & Submit to Corporate RFP</span>
              </button>
            </div>
          </div>

          {/* Contributor List Table with Automated Split Preview */}
          <div className="bg-white rounded-2xl border border-emerald-200 shadow-xs overflow-hidden">
            <div className="p-4 bg-emerald-50/80 border-b border-emerald-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
                <span className="font-bold text-xs sm:text-sm text-emerald-950 uppercase tracking-wider">
                  {t.contributorTable}
                </span>
              </div>
              <span className="text-xs font-bold text-emerald-800">
                {activePool.contributors.length} Smallholders Contributing
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 text-[11px] uppercase">
                  <tr>
                    <th className="py-2.5 px-4">Farmer Name & Village</th>
                    <th className="py-2.5 px-3">Tonnage</th>
                    <th className="py-2.5 px-3">Moisture</th>
                    <th className="py-2.5 px-3">Pool Share %</th>
                    <th className="py-2.5 px-3">Bank A/C</th>
                    <th className="py-2.5 px-4 text-right">Payout Split (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {activePool.contributors.map((contrib) => (
                    <tr key={contrib.id} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{contrib.name}</div>
                        <div className="text-[11px] text-slate-500">{contrib.village} • {contrib.phone}</div>
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-emerald-900">
                        {contrib.allocatedTonnage} MT
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[11px]">
                          {contrib.moisturePercentage}%
                        </span>
                      </td>
                      <td className="py-3 px-3 font-semibold text-slate-700">
                        {contrib.sharePercentage}%
                      </td>
                      <td className="py-3 px-3 font-mono text-slate-500">
                        ••••{contrib.bankAccountLast4}
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-extrabold text-emerald-900 text-sm">
                        ₹{contrib.calculatedPayout.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Automated Split Guarantee Footer */}
            <div className="p-3 bg-emerald-50/50 border-t border-emerald-100 text-xs text-emerald-900 flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>Automated multi-split: Each farmer's bank account receives direct escrow payout on corporate acceptance.</span>
              </div>
              <span className="font-mono font-bold text-emerald-950">
                Total: ₹{(activePool.currentPooledTonnes * activePool.minPricePerTon).toLocaleString('en-IN')}
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Modal: Add Contributor Farmer Yield */}
      {showAddContributorModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-emerald-300 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2 text-emerald-950 font-bold">
                <Plus className="w-5 h-5 text-emerald-700" />
                <span>Add Farmer Member to {activePool.crop} Bulk Lot</span>
              </div>
              <button
                onClick={() => setShowAddContributorModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddContributor} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Farmer Full Name *</label>
                <input
                  type="text"
                  required
                  value={newContributorName}
                  onChange={(e) => setNewContributorName(e.target.value)}
                  placeholder="e.g. Babanrao Dagdu Patil"
                  className="w-full text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">Village / Taluka</label>
                  <input
                    type="text"
                    value={newContributorVillage}
                    onChange={(e) => setNewContributorVillage(e.target.value)}
                    placeholder="e.g. Pimpalgaon"
                    className="w-full text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    value={newContributorPhone}
                    onChange={(e) => setNewContributorPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">Allocated Tonnage (MT) *</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    max="50"
                    required
                    value={newContributorTonnage}
                    onChange={(e) => setNewContributorTonnage(Number(e.target.value))}
                    className="w-full text-sm font-mono font-bold bg-slate-50 border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">Moisture Score (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="5"
                    max="20"
                    value={newContributorMoisture}
                    onChange={(e) => setNewContributorMoisture(Number(e.target.value))}
                    className="w-full text-sm font-mono font-bold bg-slate-50 border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                <div className="text-slate-600">Calculated Payout at ₹{activePool.minPricePerTon}/MT:</div>
                <div className="text-lg font-mono font-extrabold text-emerald-900 mt-0.5">
                  ₹{Math.round(newContributorTonnage * activePool.minPricePerTon).toLocaleString('en-IN')}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddContributorModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold cursor-pointer shadow-md"
                >
                  Confirm & Allocate to Pool
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
