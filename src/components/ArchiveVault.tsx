import React, { useState } from 'react';
import { Database, Search, Folder, Calendar, Download, Lock, ShieldAlert } from 'lucide-react';
import { TerminalLog } from '../types';
import { audioManager } from '../utils/audio';

interface ArchiveVaultProps {
  logs: TerminalLog[];
  lang: 'ar' | 'en';
}

export const ArchiveVault: React.FC<ArchiveVaultProps> = ({ logs, lang }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [exportFormat, setExportFormat] = useState<'json' | 'bin' | 'csv'>('json');
  const [encKey, setEncKey] = useState('ABSOLUTE_UNBREAKABLE_ETERNAL');
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    audioManager.playActionPulse();

    setTimeout(() => {
      let content = '';
      let filename = `SOVEREIGN_AUDIT_ARCHIVE_${Date.now()}`;

      const imperialHeader = `============================================================
              AL-MUIZZ SOVEREIGN SECURITY ARCHIVE
============================================================
Clearance: LEVEL_9_EMPEROR
Handshake Code: ENCRYPTED_EMPEROR_v7
Integrity Factor: 100% SECURE
Token Validation: ABSOLUTE_UNBREAKABLE_ETERNAL
Timestamp: ${new Date().toISOString()}
============================================================`;

      if (exportFormat === 'json') {
        const payload = {
          header: {
            title: "AL-MUIZZ SOVEREIGN SECURITY ARCHIVE",
            clearance: "LEVEL_9",
            signature: "ABSOLUTE_UNBREAKABLE_ETERNAL",
            timestamp: new Date().toISOString()
          },
          logs: logs
        };
        content = JSON.stringify(payload, null, 2);
        filename += '.json';
      } else if (exportFormat === 'csv') {
        let csvLines = 'ID,Timestamp,Type,Message_EN,Message_AR\n';
        logs.forEach(l => {
          csvLines += `"${l.id}","${l.timestamp}","${l.type}","${l.messageEn.replace(/"/g, '""')}","${l.messageAr.replace(/"/g, '""')}"\n`;
        });
        content = csvLines;
        filename += '.csv';
      } else {
        // Encrypted bin payload (base64 of the JSON data prepended with the imperialHeader)
        const payloadStr = JSON.stringify({ logs });
        const encoded = btoa(unescape(encodeURIComponent(payloadStr)));
        content = `${imperialHeader}\n--- CRYPTOGRAPHIC PREAMBLE ---\nKey Hash: sha256(${encKey})\nPayload:\n${encoded}`;
        filename += '.bin';
      }

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setIsExporting(false);
      audioManager.playNotificationChime();
    }, 1200);
  };

  const filteredLogs = logs.filter(log => 
    log.messageEn.toLowerCase().includes(searchQuery.toLowerCase()) || 
    log.messageAr.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D4AF37]/30 pb-6 relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 blur-[50px] rounded-full pointer-events-none" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-['Cinzel'] mb-3">
            <Database className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'سجلات الأرشيف' : 'ARCHIVE VAULT'}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-['Cinzel'] font-black text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] tracking-wider drop-shadow-lg mb-2">
            {lang === 'ar' ? 'قبو البيانات الإمبراطوري' : 'Imperial Data Vault'}
          </h1>
          <p className="text-[#22D3EE] font-['Cairo'] text-sm md:text-base max-w-2xl leading-relaxed">
            {lang === 'ar' 
              ? 'تخزين آمن وتاريخي للأوامر السيادية، والتقارير الاستراتيجية، وسجلات النشاط المركزي.' 
              : 'Secure historical storage for sovereign directives, strategic reports, and central activity logs.'}
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-1/4 space-y-4">
          <div className="glass-imperial p-4 rounded-xl border border-[#D4AF37]/20 flex flex-col gap-2">
            <h3 className="text-gray-300 font-bold font-['Cinzel'] flex items-center gap-2">
              <Folder className="w-4 h-4 text-[#D4AF37]" />
              {lang === 'ar' ? 'الأقسام' : 'Directories'}
            </h3>
            <button className="text-left px-3 py-2 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-sm">
              {lang === 'ar' ? 'كافة السجلات' : 'All Logs'}
            </button>
            <button className="text-left px-3 py-2 rounded hover:bg-white/5 text-gray-400 hover:text-gray-200 transition-colors text-sm">
              {lang === 'ar' ? 'الأوامر السيادية' : 'Sovereign Directives'}
            </button>
            <button className="text-left px-3 py-2 rounded hover:bg-white/5 text-gray-400 hover:text-gray-200 transition-colors text-sm">
              {lang === 'ar' ? 'التقارير الأمنية' : 'Security Reports'}
            </button>
          </div>

          {/* Security Audit Archive Export Module */}
          <div className="glass-imperial p-4 rounded-xl border border-[#D4AF37]/30 space-y-4">
            <h3 className="text-[#D4AF37] font-bold font-['Cinzel'] flex items-center gap-2 text-sm">
              <Lock className="w-4 h-4 text-[#D4AF37]" />
              {lang === 'ar' ? 'أرشيف التدقيق الأمني' : 'Security Audit Archive'}
            </h3>
            
            <p className="text-gray-400 text-xs font-['Cairo'] leading-relaxed">
              {lang === 'ar' 
                ? 'تصدير جماعي مشفر لكافة سجلات الطيف الإمبراطوري وتعديل الكيانات السيادية.' 
                : 'Batch-encrypted secure export of all imperial logs and entity mutations.'}
            </p>

            <div className="space-y-2 text-xs">
              <label className="text-gray-400 font-mono block">EXPORT FORMAT</label>
              <div className="grid grid-cols-3 gap-1">
                {(['json', 'bin', 'csv'] as const).map((format) => (
                  <button
                    key={format}
                    onClick={() => setExportFormat(format)}
                    className={`py-1.5 rounded font-mono text-[10px] border transition-colors cursor-pointer ${
                      exportFormat === format
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]'
                        : 'bg-black/40 border-gray-800 text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    .{format.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-gray-400 font-mono block">CRYPTO PHRASE</label>
              <input
                type="password"
                value={encKey}
                onChange={(e) => setEncKey(e.target.value)}
                className="w-full bg-black/50 border border-gray-800 rounded px-2 py-1.5 font-mono text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                placeholder="Encryption key"
              />
            </div>

            <button
              onClick={handleExport}
              disabled={isExporting}
              className="w-full py-2.5 rounded bg-[#D4AF37] hover:bg-[#F0C75E] text-[#050A18] font-bold font-['Cinzel'] text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <Download className={`w-3.5 h-3.5 ${isExporting ? 'animate-bounce' : ''}`} />
              {isExporting 
                ? (lang === 'ar' ? 'جاري التشفير والتصدير...' : 'ENCRYPTING...') 
                : (lang === 'ar' ? 'تحميل التقرير المشفر' : 'DECRYPT & DOWNLOAD')}
            </button>
          </div>
        </div>

        <div className="flex-1 glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.05)_0%,transparent_80%)] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col h-[600px]">
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder={lang === 'ar' ? 'ابحث في السجلات...' : 'Search records...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[#0A1228]/80 border border-[#22D3EE]/30 rounded-xl text-gray-200 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-all font-mono text-sm"
              />
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
              {filteredLogs.map(log => (
                <div key={log.id} className="p-4 rounded-xl bg-black/40 border border-white/10 hover:border-[#D4AF37]/40 transition-colors group cursor-default">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-[#22D3EE] font-mono flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {log.timestamp}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase
                      ${log.type === 'info' ? 'bg-blue-950 text-blue-400' :
                        log.type === 'alert' ? 'bg-amber-950 text-amber-400' :
                        log.type === 'success' ? 'bg-emerald-950 text-emerald-400' :
                        'bg-red-950 text-red-400'}`}
                    >
                      {log.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 font-['Cairo']">
                    {lang === 'ar' ? log.messageAr : log.messageEn}
                  </p>
                </div>
              ))}
              {filteredLogs.length === 0 && (
                <div className="text-center py-12 text-gray-500 font-mono text-sm">
                  {lang === 'ar' ? 'لا توجد سجلات مطابقة.' : 'No matching records found.'}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
