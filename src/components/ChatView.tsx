import React, { useState } from 'react';
import { Send, Mic, Paperclip, Search, BrainCircuit, Loader2 } from 'lucide-react';

interface ChatViewProps {
  lang: 'ar' | 'en';
}

export const ChatView: React.FC<ChatViewProps> = ({ lang }) => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'system', textAr: 'النظام جاهز. يمكنني البحث في المستندات (RAG)، أو التحدث معك، أو استقبال الملفات.', textEn: 'System ready. I can search documents (RAG), converse, or receive files.', time: '12:00' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    const timeStr = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });

    const newMsg = {
      id: Date.now(),
      sender: 'user',
      textAr: userMsg,
      textEn: userMsg,
      time: timeStr
    };

    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMsg }),
      });

      if (!response.ok) {
        throw new Error('API server returned error');
      }

      const data = await response.json();
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'system',
        textAr: data.textAr || data.textEn,
        textEn: data.textEn || data.textAr,
        time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (error) {
      console.error('Error fetching chat response:', error);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'system',
        textAr: 'تعذر الاتصال بقنوات السيادة الرقمية حالياً. تم تشغيل بروتوكول الأمان المحلي.',
        textEn: 'Unable to connect to sovereign digital channels currently. Safe local protocol enabled.',
        time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 h-full flex flex-col gap-6 animate-fade-in max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-['Cinzel'] text-[#D4AF37] tracking-wider">IMPERIAL CHAT</h2>
          <p className="text-xs text-[#22D3EE] font-['Cairo'] mt-1">نظام المراسلة الإمبراطوري المتكامل</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE] text-xs font-mono">
            <Search className="w-3 h-3" /> RAG ENABLED
          </button>
        </div>
      </div>

      <div className="flex-1 glass-imperial rounded-2xl border border-[#D4AF37]/20 p-4 flex flex-col gap-4 overflow-y-auto">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl p-4 ${msg.sender === 'user' ? 'bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37]' : 'bg-[#0A1228] border border-[#22D3EE]/20 text-gray-300'}`}>
              <div className="flex items-center gap-2 mb-2">
                {msg.sender === 'system' ? <BrainCircuit className="w-4 h-4 text-[#22D3EE]" /> : <div className="w-4 h-4 rounded-full bg-[#D4AF37]" />}
                <span className="text-[10px] uppercase tracking-wider opacity-70 font-mono">{msg.sender}</span>
                <span className="text-[10px] opacity-50 font-mono ml-auto">{msg.time}</span>
              </div>
              <p className={`text-sm leading-relaxed whitespace-pre-line ${lang === 'ar' ? 'font-["Cairo"] text-right' : 'font-["Inter"]'}`}>
                {lang === 'ar' ? msg.textAr : msg.textEn}
              </p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-[80%] rounded-2xl p-4 bg-[#0A1228] border border-[#22D3EE]/20 text-gray-400 flex items-center gap-3">
              <Loader2 className="w-4 h-4 text-[#22D3EE] animate-spin" />
              <span className="text-xs font-['Cairo'] text-right">
                {lang === 'ar' ? 'جاري استدعاء البيانات من الوعي الإمبراطوري الكوني...' : 'Retrieving data from sovereign cosmic consciousness...'}
              </span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="glass-imperial p-2 rounded-2xl border border-[#D4AF37]/30 flex items-center gap-2">
        <button type="button" className="p-3 rounded-xl hover:bg-[#D4AF37]/10 text-gray-400 hover:text-[#D4AF37] transition-colors">
          <Paperclip className="w-5 h-5" />
        </button>
        <button type="button" className="p-3 rounded-xl hover:bg-[#D4AF37]/10 text-gray-400 hover:text-[#D4AF37] transition-colors">
          <Mic className="w-5 h-5" />
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={lang === 'ar' ? 'اكتب رسالتك للإمبراطورية...' : 'Type your message to the Empire...'}
          className="flex-1 bg-transparent border-none focus:outline-none text-gray-200 px-2 font-['Cairo'] text-sm"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        />
        <button type="submit" className="p-3 rounded-xl bg-[#D4AF37] text-[#050A18] hover:bg-[#F0C75E] transition-colors shadow-[0_0_15px_rgba(212,175,55,0.4)]">
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};
