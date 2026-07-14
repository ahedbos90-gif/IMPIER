import React, { useState } from 'react';
import { Database, Search, CheckCircle, Sparkles } from 'lucide-react';

interface VectorViewProps {
  lang: 'ar' | 'en';
}

export const VectorView: React.FC<VectorViewProps> = ({ lang }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<string[]>([
    'Document #842: Imperial Protocol Alpha - 99.8% match',
    'Document #512: Sovereign Entity Coordination Guide - 95.4% match',
    'Document #109: Quantum Ledger Security Standard - 91.2% match',
  ]);
  const [searching, setSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearching(true);
    setTimeout(() => {
      setSearching(false);
      setResults([
        `RAG Search for "${query}": Result #1 (99.1% relevance)`,
        `RAG Search for "${query}": Result #2 (94.7% relevance)`,
        `RAG Search for "${query}": Result #3 (89.5% relevance)`,
      ]);
    }, 1000);
  };

  return (
    <div className="min-h-[calc(100vh-120px)] p-6 bg-gradient-to-b from-[#050A18] via-[#0A1428] to-[#050A18] text-gray-100 space-y-6">
      {/* Header */}
      <div className="glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] text-xs font-['Cinzel'] mb-1">
            <Database className="w-3.5 h-3.5" />
            <span>CHROMAdb VECTOR DATABASE — 991 DOCUMENTS INDEXED</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold text-[#22D3EE]">
            {lang === 'ar' ? 'قاعدة بيانات المتجهات ونظام RAG' : 'Vector Database & RAG System'}
          </h1>
        </div>

        <div className="bg-black/40 px-4 py-2 rounded-xl border border-[#22D3EE]/30 text-center">
          <div className="text-[10px] text-gray-400">Embedding Model</div>
          <div className="text-xs font-mono font-bold text-[#22D3EE]">nomic-embed-text:latest</div>
        </div>
      </div>

      {/* RAG Search Box */}
      <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 space-y-4">
        <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-base">
          {lang === 'ar' ? 'البحث الدلالي في المعرفة الإمبراطورية' : 'Semantic RAG Query Engine'}
        </h3>

        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'ar' ? 'اطرح سؤالاً بحثياً في أرشيف الإمبراطورية...' : 'Query imperial vector knowledge base...'}
            className="flex-1 bg-black/60 border border-[#22D3EE]/40 rounded-xl px-4 py-2 text-xs text-gray-200 focus:outline-none focus:border-[#22D3EE]"
          />
          <button
            type="submit"
            disabled={searching}
            className="px-6 py-2 rounded-xl bg-[#22D3EE] text-[#050A18] font-bold text-xs flex items-center gap-1.5 shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:scale-105 transition-transform"
          >
            <Search className="w-4 h-4" />
            <span>{searching ? 'Searching...' : 'Vector Query'}</span>
          </button>
        </form>

        <div className="space-y-2 pt-2">
          <div className="text-xs text-gray-400 font-['Cairo']">Top Results:</div>
          {results.map((res, i) => (
            <div key={i} className="p-3 rounded-xl bg-black/50 border border-gray-800 text-xs font-mono text-[#22D3EE] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
              <span>{res}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
