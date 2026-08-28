import React from 'react';
import { 
  Sprout, 
  ShieldCheck, 
  Award, 
  Phone, 
  HeartHandshake, 
  Building,
  ExternalLink
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface FooterProps {
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  const t = translations[language];

  return (
    <footer className="bg-emerald-950 text-emerald-100 border-t border-emerald-800 pt-12 pb-8 px-4 sm:px-6 lg:px-8 mt-12">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand & SIH */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center text-white shadow-md">
                <Sprout className="w-6 h-6 text-amber-300" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Agri<span className="text-amber-400 font-extrabold">Connect</span>
              </span>
            </div>
            <p className="text-xs text-emerald-300 leading-relaxed font-medium">
              Farmer Sell & Market Intelligence Portal developed for Smart India Hackathon 2026. Connecting Maharashtra smallholder farmers directly to corporate buyers.
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900 border border-emerald-700 text-amber-300 text-[11px] font-bold">
              <Award className="w-3.5 h-3.5" />
              <span>SIH 2026 Innovation Submission</span>
            </div>
          </div>

          {/* Col 2: Government & APMC Alignments */}
          <div className="space-y-2.5 text-xs">
            <h4 className="font-extrabold uppercase tracking-wider text-white text-xs">
              State & Institutional Tie-ups
            </h4>
            <ul className="space-y-2 text-emerald-300">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Maharashtra State Agri Marketing Board (MSAMB)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>SMART Project (World Bank & Govt of MH)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>WDRA Subsidized Cold Chain Network</span>
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>RBI-Regulated Agri Escrow Settlements</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Key Commodity Hubs */}
          <div className="space-y-2.5 text-xs">
            <h4 className="font-extrabold uppercase tracking-wider text-white text-xs">
              Key Maharashtra Agri Belts
            </h4>
            <ul className="space-y-1.5 text-emerald-300">
              <li>• Lasalgaon & Nashik (Onion, Grapes, Tomato)</li>
              <li>• Latur & Akola (Soybean, Pulses, Cotton)</li>
              <li>• Pune & Ahmednagar (Pomegranate, Vegetables, Wheat)</li>
              <li>• Solapur & Sangli (Turmeric, Sugarcane, Maize)</li>
              <li>• Vashi Navi Mumbai APMC (Terminal Wholesale Hub)</li>
            </ul>
          </div>

          {/* Col 4: Farmer Toll-Free Helplines */}
          <div className="space-y-3 text-xs bg-emerald-900/60 p-4 rounded-2xl border border-emerald-700/50">
            <h4 className="font-extrabold uppercase tracking-wider text-amber-300 text-xs flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" />
              <span>Kisan Helpdesk 24x7</span>
            </h4>
            <div className="space-y-1 text-emerald-200">
              <div>Kisan Call Centre: <strong className="text-white font-mono">1800-180-1551</strong></div>
              <div>AgriConnect Escrow Support: <strong className="text-white font-mono">1800-889-AGRI</strong></div>
              <div>WhatsApp Support: <strong className="text-amber-300 font-mono">+91 98220 00111</strong></div>
            </div>
            <div className="text-[11px] text-emerald-400 pt-1 border-t border-emerald-800">
              Free toll-free assistance available in Marathi, Hindi & English.
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-emerald-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-400">
          <div>
            © 2026 AgriConnect • Smart India Hackathon Project. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-white cursor-pointer">Privacy & Data Security</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">APMC Smart Contract Terms</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">FPO Aggregation Guidelines</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
