import React, { useEffect, useState } from 'react';
import { Crown, Bell, X, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';

export interface SovereignNotification {
  id: string;
  titleAr: string;
  titleEn: string;
  messageAr: string;
  messageEn: string;
  type: 'alert' | 'success' | 'info' | 'sovereign';
  timestamp: string;
  progress?: number;
}

interface SovereignNotificationToastProps {
  notifications: SovereignNotification[];
  onDismiss: (id: string) => void;
  lang: 'ar' | 'en';
}

export const SovereignNotificationToast: React.FC<SovereignNotificationToastProps> = ({ notifications, onDismiss, lang }) => {
  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-20 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {notifications.map((notif) => (
        <div
          key={notif.id}
          className="pointer-events-auto glass-imperial p-4 rounded-2xl border-2 border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.35)] bg-[#050A18]/95 backdrop-blur-xl animate-fade-in relative overflow-hidden group"
        >
          {/* Subtle gold scanning laser beam */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent animate-pulse" />
          
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] flex-shrink-0 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
              {notif.type === 'alert' ? (
                <ShieldAlert className="w-5 h-5 text-amber-400 animate-pulse" />
              ) : notif.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : (
                <Crown className="w-5 h-5 text-[#D4AF37]" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="font-['Cinzel'] font-bold text-xs text-[#D4AF37] tracking-wider truncate">
                  {lang === 'ar' ? notif.titleAr : notif.titleEn}
                </span>
                <span className="text-[10px] text-gray-400 font-mono">{notif.timestamp}</span>
              </div>
              <p className="text-xs text-gray-300 font-['Cairo'] leading-relaxed">
                {lang === 'ar' ? notif.messageAr : notif.messageEn}
              </p>
              
              {notif.progress !== undefined && (
                <div className="mt-3 w-full bg-[#050A18] rounded-full h-1.5 border border-[#D4AF37]/20 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-[#D4AF37] to-[#22D3EE] h-1.5 rounded-full transition-all duration-500 relative" 
                    style={{ width: `${Math.min(100, Math.max(0, notif.progress))}%` }}
                  >
                    <div className="absolute inset-0 bg-white/30 animate-pulse" />
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => onDismiss(notif.id)}
              className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
              title="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
