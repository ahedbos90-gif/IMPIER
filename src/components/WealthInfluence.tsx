import React, { useState } from 'react';
import { DollarSign, TrendingUp, Globe, Coins, ArrowUpRight, BarChart3, CheckCircle, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WealthInfluenceProps {
  lang: 'ar' | 'en';
}

export const WealthInfluence: React.FC<WealthInfluenceProps> = ({ lang }) => {
  const [coinBalance, setCoinBalance] = useState<number>(12500000000);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [hoveredCommodity, setHoveredCommodity] = useState<string | null>(null);

  const handleExecuteTransfer = () => {
    setCoinBalance((prev) => prev + 500000000);
    setSuccessMsg(lang === 'ar' ? 'تم تحويل 500 مليون عملة معز إلى الخزينة المركزية بنجاح' : 'Successfully transferred 500M Muizz coins to central treasury.');
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  return (
    <div className="min-h-[calc(100vh-120px)] p-6 bg-gradient-to-b from-[#050A18] via-[#0A1428] to-[#050A18] text-gray-100 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-['Cinzel'] mb-1">
            <DollarSign className="w-3.5 h-3.5" />
            <span>IMPERIAL WEALTH & TREASURY PLATFORM</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold text-[#D4AF37]">
            {lang === 'ar' ? 'الثروة والتأثير العالمي الموحد' : 'Wealth & Influence (Treasury)'}
          </h1>
        </div>

        <div className="flex items-center gap-4 bg-black/40 px-4 py-2.5 rounded-xl border border-[#D4AF37]/20">
          <Coins className="w-6 h-6 text-[#D4AF37]" />
          <div>
            <div className="text-[10px] text-gray-400 font-['Cairo']">Imperial Muizz Coin / عملة المعز</div>
            <div className="text-sm font-bold font-mono text-[#D4AF37]">1.25 USD (+0.8% Today)</div>
          </div>
        </div>
      </div>

      {successMsg && (
        <div className="glass-imperial p-4 rounded-xl border border-emerald-500/50 bg-emerald-500/10 text-emerald-300 text-xs font-['Cairo'] flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Top Vault & Ticker Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Treasury Vault Card */}
        <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/40 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="text-xs font-['Cinzel'] text-[#D4AF37] tracking-wider mb-2">SOVEREIGN TREASURY VAULT</div>
            <div className="text-3xl font-bold font-mono text-[#D4AF37] my-3">
              ${(coinBalance / 1000000000).toFixed(2)} Billion
            </div>
            <p className="text-xs text-gray-400 font-['Cairo']">
              {lang === 'ar' ? 'الاحتياطي النقدي والذهب الإمبراطوري المتصل بالبنوك العالمية.' : 'Central reserve and gold liquidity verified via quantum ledger.'}
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#D4AF37]/20 flex justify-between items-center">
            <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +2.5% This Week
            </span>
            <button
              onClick={handleExecuteTransfer}
              className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#050A18] font-bold text-xs hover:bg-[#F3E5AB] transition-all shadow-md"
            >
              {lang === 'ar' ? 'إيداع 500 مليون' : 'Inject 500M'}
            </button>
          </div>
        </div>

        {/* Global Trade Map Card */}
        <div className="lg:col-span-2 glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-base flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#22D3EE]" />
              <span>{lang === 'ar' ? 'شبكة التجارة العالمية والتدفقات السيادية' : 'Global Trade Grid & Economic Corridors'}</span>
            </h3>
            <span className="text-xs text-[#22D3EE] font-mono">77 Entities Connected</span>
          </div>

          <div className="relative w-full h-40 bg-black/60 rounded-xl border border-[#22D3EE]/30 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_80%)]" />
            <div className="text-center z-10 space-y-2">
              <div className="font-['Cinzel'] text-base text-[#D4AF37]">TRIPOLI HUB ⇄ ROME, LONDON, MOSCOW, BEIJING</div>
              <div className="text-xs text-gray-400 font-['Cairo']">Crude Oil, Natural Gas, Gold Bullion & Rare Earth Minerals Pipeline</div>
            </div>
          </div>
        </div>

      </div>

      {/* Commodity Exchange Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { id: 'oil', name: 'LIBYAN CRUDE OIL', price: '$105.40', unit: '/ bbl', trend: '+2.5% Today', raw: '105.40', metric: 'BBL' },
          { id: 'gold', name: 'NATIONAL GOLD RESERVES', price: '$2,250.00', unit: '/ oz', trend: '+1.1% Today (5,000 Tonnes)', raw: '2,250.00', metric: 'OZ' },
          { id: 'minerals', name: 'RARE EARTH MINERALS', price: '450.25', unit: 'Index', trend: '+0.8% Today', raw: '450.25', metric: 'IDX' }
        ].map(item => (
          <div 
            key={item.id} 
            className="glass-imperial p-5 rounded-2xl border border-[#D4AF37]/30 space-y-2 relative overflow-hidden group cursor-pointer"
            onMouseEnter={() => setHoveredCommodity(item.id)}
            onMouseLeave={() => setHoveredCommodity(null)}
          >
            <div className="relative z-10">
              <div className="text-xs font-['Cinzel'] text-[#D4AF37]">{item.name}</div>
              <div className="text-2xl font-bold font-mono text-gray-100">{item.price} <span className="text-xs text-gray-400">{item.unit}</span></div>
              <div className="text-xs text-emerald-400 font-mono">{item.trend}</div>
            </div>

            {/* Holographic blueprint-style diagnostic overlay */}
            <AnimatePresence>
              {hoveredCommodity === item.id && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-0 bg-[#020D1A]/95 border-2 border-[#D4AF37]/70 p-3 flex flex-col justify-between z-20 overflow-hidden font-mono text-[10px] text-[#D4AF37]"
                >
                  {/* Blueprint Grid Background */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.08)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
                  
                  {/* Scanline Effect */}
                  <div className="absolute inset-x-0 h-[2px] bg-[#D4AF37]/25 animate-[scanline_2s_linear_infinite] pointer-events-none" />

                  {/* Cybernetic corners */}
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#D4AF37]" />
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#D4AF37]" />
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#D4AF37]" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#D4AF37]" />

                  <div className="relative z-10 font-bold uppercase tracking-widest text-[8px] text-[#D4AF37] border-b border-[#D4AF37]/30 pb-1 flex justify-between items-center">
                    <span className="truncate max-w-[75%]">{item.name} METADATA</span>
                    <span className="text-emerald-500 animate-pulse flex-shrink-0 text-[7px]">● SYNCED</span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 relative z-10 flex-1 my-1">
                    <div className="bg-black/75 p-1.5 border border-[#D4AF37]/20 rounded flex flex-col justify-center">
                      <span className="text-[6px] text-[#D4AF37]/60 uppercase tracking-wider truncate leading-tight">RAW VAL</span>
                      <span className="text-[9px] font-bold text-gray-100 truncate leading-tight">{item.raw}</span>
                    </div>
                    <div className="bg-black/75 p-1.5 border border-[#D4AF37]/20 rounded flex flex-col justify-center">
                      <span className="text-[6px] text-[#D4AF37]/60 uppercase tracking-wider truncate leading-tight">METRIC</span>
                      <span className="text-[9px] font-bold text-gray-100 truncate leading-tight">{item.metric}</span>
                    </div>
                  </div>

                  <div className="relative z-10 text-[6px] text-[#D4AF37]/50 flex justify-between border-t border-[#D4AF37]/20 pt-1 leading-none">
                    <span>FINANCIAL MESH</span>
                    <span>SECURE SEC</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};
