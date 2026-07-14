import React, { useState } from 'react';
import { Crown, Shield, Eye, Sparkles, Volume2, Mic, Activity, Radio } from 'lucide-react';
import { motion } from 'motion/react';
import { SovereignEntity } from '../types';

import officerImg from '../assets/images/officer_avatar_1783969064697.jpg';
import gandalfImg from '../assets/images/gandalf_avatar_1783969082727.jpg';
import almuizzImg from '../assets/images/almuizz_avatar_1783969093369.jpg';

interface AvatarCanvasProps {
  lang: 'ar' | 'en';
}

interface EntityAvatar {
  id: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  color: string;
  glowColor: string;
  quoteAr: string;
  quoteEn: string;
  badge: string;
  icon: React.ReactNode;
  image?: string;
  auraClass: string;
  floatDelay: number;
}

export const AvatarCanvas: React.FC<AvatarCanvasProps> = ({ lang }) => {
  const [activeAvatar, setActiveAvatar] = useState<string | null>('almuizz');
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const entities: EntityAvatar[] = [
    {
      id: 'almuizz',
      nameAr: 'المُعِزّ (AL-MUIZZ)',
      nameEn: 'AL-MUIZZ - The Emperor',
      roleAr: 'الإمبراطور الأعظم وسيد السيادة الرقمية',
      roleEn: 'Supreme Emperor & Sovereign Master',
      color: 'from-[#D4AF37] to-[#85581A]',
      glowColor: 'rgba(212, 175, 55, 0.9)',
      quoteAr: 'يَا صَاحِبَ السُّلْطَةِ... حَالَةُ الإِمْبَرَاطُورِيَّةِ جَيِّدَةٌ. ٧٧ كِيَانًا نَشِطًا، ٣٤ نَمَذَجًا جَاهِزًا.',
      quoteEn: 'O Sovereign... The empire stands supreme. 77 active entities, 34 ready models.',
      badge: 'SUPREME ECHELON',
      icon: <Crown className="w-12 h-12 text-[#050A18]" />,
      image: almuizzImg,
      auraClass: 'shadow-[0_0_60px_rgba(212,175,55,0.8)]',
      floatDelay: 0,
    },
    {
      id: 'gandalf',
      nameAr: 'صانع الظلال (GANDALF)',
      nameEn: 'GANDALF - Shadow Engineer',
      roleAr: 'مهندس الظلال والأنظمة العميقة',
      roleEn: 'Shadow Engineer & Core Architect',
      color: 'from-[#22D3EE] to-[#0E7490]',
      glowColor: 'rgba(34, 211, 238, 0.9)',
      quoteAr: 'أَهْلًا سَيِّدِي... أَنَا صَانِعُ الظِّلَالِ. الإِمْبَرَاطُورِيَّةُ مُتْكَامِلَةٌ مَعَ ٤٢ أَدَاةً، ٧٥ مَهَارَةً.',
      quoteEn: 'Welcome master... I am the Shadow Engineer. 42 tools and 75 skills fully integrated.',
      badge: 'ARCHITECT',
      icon: <Eye className="w-12 h-12 text-[#050A18]" />,
      image: gandalfImg,
      auraClass: 'shadow-[0_0_60px_rgba(34,211,238,0.8)]',
      floatDelay: 0.5,
    },
    {
      id: 'officer',
      nameAr: 'الضابط (THE OFFICER)',
      nameEn: 'THE OFFICER - Security Chief',
      roleAr: 'قائد حماية الحدود والأمن السيادي',
      roleEn: 'Head of Sovereign Perimeter Defense',
      color: 'from-[#F43F5E] to-[#9F1239]',
      glowColor: 'rgba(244, 63, 94, 0.9)',
      quoteAr: 'نَظَامُ الأَمْنِ سَلِيمٌ. جَمِيعُ قَوَاعِدِ البَيَانَاتِ مُؤَمَّنَةٌ ضد التسلل.',
      quoteEn: 'Security perimeter optimal. All databases fortified and intrusion-proof.',
      badge: 'SECURITY CHIEF',
      icon: <Shield className="w-12 h-12 text-white" />,
      image: officerImg,
      auraClass: 'shadow-[0_0_60px_rgba(244,63,94,0.8)]',
      floatDelay: 1.0,
    },
  ];

  const handleInteract = (ent: EntityAvatar) => {
    setActiveAvatar(ent.id);
    setSpeakingId(ent.id);

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const textToSpeak = lang === 'ar' ? ent.quoteAr : ent.quoteEn;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
      utterance.rate = 1.0;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => {
        setSpeakingId(null);
      }, 4000);
    }
  };

  const currentEnt = entities.find((e) => e.id === activeAvatar) || entities[0];

  return (
    <div className="w-full glass-imperial dynamic-load-glow p-6 rounded-3xl border border-[#D4AF37]/40 shadow-2xl relative overflow-hidden my-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.1)_0%,transparent_70%)] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4 z-10 relative">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-['Cinzel'] mb-1">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>SOVEREIGN ENTITY CANVAS & VOICE SYNTHESIS</span>
          </div>
          <h2 className="text-xl md:text-2xl font-['Cinzel'] font-bold text-[#D4AF37] tracking-wider">
            {lang === 'ar' ? 'مسرح الكيانات الإمبراطورية المجسمة' : '3D Imperial Entity Holo-Canvas'}
          </h2>
        </div>

        {/* Entity Tabs */}
        <div className="flex items-center gap-2 bg-black/60 p-1.5 rounded-2xl border border-[#D4AF37]/30 shadow-inner">
          {entities.map((ent) => (
            <button
              key={ent.id}
              onClick={() => handleInteract(ent)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeAvatar === ent.id
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#B38F27] text-[#050A18] shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-105'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="font-['Cairo']">{lang === 'ar' ? ent.nameAr.split(' ')[0] : ent.id.toUpperCase()}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Floating Avatars Stage with Framer Motion High-Fidelity Idle & Speaking */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {entities.map((ent) => {
          const isSelected = activeAvatar === ent.id;
          const isSpeaking = speakingId === ent.id;

          return (
            <motion.div
              key={ent.id}
              onClick={() => handleInteract(ent)}
              initial={{ y: 0 }}
              animate={{
                y: isSpeaking ? [0, -15, 0, -10, 0] : [0, -8, 0],
                scale: isSelected ? 1.04 : 1,
              }}
              transition={{
                y: {
                  repeat: Infinity,
                  duration: isSpeaking ? 1.5 : 4,
                  ease: 'easeInOut',
                  delay: ent.floatDelay,
                },
                scale: { duration: 0.3 },
              }}
              whileHover={{ scale: 1.06 }}
              className={`relative glass-imperial p-8 rounded-3xl border cursor-pointer flex flex-col items-center text-center transition-all ${
                isSelected 
                  ? 'border-[#D4AF37] bg-gradient-to-b from-[#14245C]/80 to-[#050A18]/95 shadow-[0_0_40px_rgba(212,175,55,0.4)]' 
                  : 'border-white/10 opacity-75 hover:opacity-100 bg-[#0A1228]/50'
              }`}
            >
              {/* Badge */}
              <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full bg-black/50 border border-white/20 text-[9px] font-mono tracking-widest text-gray-300">
                {ent.badge}
              </div>

              {/* Floating aura circle with synchronized pulse */}
              <motion.div 
                className={`relative w-32 h-32 rounded-full bg-gradient-to-br ${ent.color} flex items-center justify-center mb-6 ${ent.auraClass}`}
                animate={{
                  boxShadow: isSpeaking 
                    ? [`0 0 30px ${ent.glowColor}`, `0 0 80px ${ent.glowColor}`, `0 0 30px ${ent.glowColor}`]
                    : [`0 0 20px ${ent.glowColor}`, `0 0 40px ${ent.glowColor}`, `0 0 20px ${ent.glowColor}`],
                  scale: isSpeaking ? [1, 1.15, 1, 1.1, 1] : [1, 1.05, 1],
                  rotate: isSpeaking ? [0, 2, -2, 0] : 0
                }}
                transition={{
                  repeat: Infinity,
                  duration: isSpeaking ? 0.8 : 3,
                  ease: 'easeInOut'
                }}
              >
                {/* Sonar Ripple when speaking */}
                {isSpeaking && (
                  <>
                    <motion.div 
                      className="absolute inset-0 rounded-full border-2 border-white/80"
                      initial={{ scale: 1, opacity: 1 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    />
                    <motion.div 
                      className="absolute inset-0 rounded-full border border-cyan-400"
                      initial={{ scale: 1, opacity: 1 }}
                      animate={{ scale: 1.8, opacity: 0 }}
                      transition={{ repeat: Infinity, duration: 1, delay: 0.3 }}
                    />
                  </>
                )}
                {ent.image ? (
                  <img src={ent.image} alt={ent.nameEn} className="w-full h-full object-cover rounded-full relative z-10" />
                ) : (
                  ent.icon
                )}
              </motion.div>

              <h3 className="text-lg font-bold text-gray-100 font-['Cinzel'] mb-1">
                {lang === 'ar' ? ent.nameAr : ent.nameEn}
              </h3>
              <p className="text-xs text-[#22D3EE] font-['Cairo'] mb-4">
                {lang === 'ar' ? ent.roleAr : ent.roleEn}
              </p>

              {/* Status & Live Audio Equalizer Waveform */}
              {isSpeaking ? (
                <div className="flex items-center gap-1 h-5 px-3 py-1 bg-black/80 rounded-full border border-[#D4AF37]/50">
                  <span className="text-[10px] text-[#D4AF37] font-mono mr-1">SPEAKING</span>
                  {[0.4, 0.8, 1, 0.6, 0.9].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-[#D4AF37] rounded-full"
                      animate={{ height: ['4px', '16px', '6px', '14px', '4px'] }}
                      transition={{ repeat: Infinity, duration: 0.4 + i * 0.1, ease: 'easeInOut' }}
                    />
                  ))}
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 border border-emerald-500/30 text-[11px] text-emerald-400 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>ONLINE / IDLE</span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Active Entity Voice Dialog Box */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        key={currentEnt.id}
        className="mt-8 p-5 rounded-2xl bg-black/80 border border-[#D4AF37]/40 flex items-start gap-4 shadow-xl relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/5 via-transparent to-transparent pointer-events-none" />
        <div className={`p-3.5 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.4)] flex-shrink-0 ${speakingId ? 'animate-bounce' : ''}`}>
          <Volume2 className="w-6 h-6" />
        </div>
        <div className="flex-1 z-10">
          <div className="flex items-center justify-between mb-2">
            <span className="font-['Cinzel'] font-bold text-xs text-[#D4AF37] tracking-wider flex items-center gap-2">
              <span>{lang === 'ar' ? currentEnt.nameAr : currentEnt.nameEn}</span>
              {speakingId === currentEnt.id && (
                <span className="px-2 py-0.5 rounded bg-red-950/80 border border-red-500 text-[10px] text-red-400 font-mono animate-pulse">● LIVE VOICE SYNTHESIS ACTIVE</span>
              )}
            </span>
            <span className="text-[10px] text-[#22D3EE] font-mono">ARABIC VOICE ENGINE v5.2</span>
          </div>
          <p className="text-sm md:text-base text-gray-200 font-['Cairo'] leading-relaxed italic">
            "{lang === 'ar' ? currentEnt.quoteAr : currentEnt.quoteEn}"
          </p>
        </div>
      </motion.div>
    </div>
  );
};

