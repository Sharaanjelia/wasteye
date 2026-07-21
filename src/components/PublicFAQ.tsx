import React, { useState, useMemo } from 'react';
import { HelpCircle, ChevronDown, Search, Info } from 'lucide-react';
import { FAQItem } from '../types';

interface PublicFAQProps {
  faqList: FAQItem[];
}

export default function PublicFAQ({ faqList }: PublicFAQProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);

  const filteredFAQs = useMemo(() => {
    return faqList.filter((faq) => {
      return faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
             faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
             faq.category.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [faqList, searchQuery]);

  // Group by category for nicer layouts if search is empty
  const groupedFAQs = useMemo(() => {
    const groups: { [key: string]: FAQItem[] } = {};
    faqList.forEach(faq => {
      if (!groups[faq.category]) {
        groups[faq.category] = [];
      }
      groups[faq.category].push(faq);
    });
    return groups;
  }, [faqList]);

  return (
    <div className="bg-slate-50 min-h-screen py-10 font-sans text-slate-700" id="public-faq-page">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <div className="text-center space-y-2 mb-10">
          <h1 className="text-2xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
            Pusat Bantuan & FAQ WastEye
          </h1>
          <p className="text-slate-500 text-xs md:text-sm max-w-lg mx-auto">
            Temukan jawaban cepat seputar cara kerja sensor IoT volume sampah, CCTV pemantau, serta kredensial akun operator.
          </p>
        </div>

        {/* Search bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Cari pertanyaan atau bantuan yang Anda butuhkan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 text-xs md:text-sm bg-white shadow-sm focus:outline-hidden focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/35"
          />
        </div>

        {/* FAQ Accordions rendering */}
        {searchQuery ? (
          /* Search results layout */
          <div className="space-y-4">
            <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block tracking-wider">Hasil Pencarian ({filteredFAQs.length})</span>
            {filteredFAQs.length === 0 ? (
              <p className="text-center py-6 text-slate-400 text-sm">Tidak ada pertanyaan yang sesuai.</p>
            ) : (
              filteredFAQs.map((faq) => {
                const isOpen = activeFaqId === faq.id;
                return (
                  <div key={faq.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
                    <button
                      onClick={() => setActiveFaqId(isOpen ? null : faq.id)}
                      className="w-full flex justify-between items-center p-4 text-left font-semibold text-slate-900 text-xs md:text-sm hover:bg-slate-50 transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <HelpCircle size={16} className="text-emerald-600 shrink-0" />
                        {faq.question}
                      </span>
                      <ChevronDown size={16} className={`transform transition-transform shrink-0 ${isOpen ? 'rotate-180 text-emerald-600' : 'text-slate-400'}`} />
                    </button>
                    {isOpen && (
                      <div className="p-4 bg-slate-50/50 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-150">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        ) : (
          /* Categorized listing layout */
          <div className="space-y-8">
            {Object.keys(groupedFAQs).map((catName) => (
              <div key={catName} className="space-y-3">
                <h3 className="font-display font-bold text-emerald-800 text-sm md:text-base border-b border-emerald-100 pb-1.5 uppercase tracking-wide">
                  FAQ Kategori: {catName}
                </h3>
                
                <div className="space-y-3">
                  {groupedFAQs[catName].map((faq) => {
                    const isOpen = activeFaqId === faq.id;
                    return (
                      <div key={faq.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
                        <button
                          onClick={() => setActiveFaqId(isOpen ? null : faq.id)}
                          className="w-full flex justify-between items-center p-4 text-left font-semibold text-slate-900 text-xs md:text-sm hover:bg-slate-50 transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            <HelpCircle size={16} className="text-emerald-600 shrink-0" />
                            {faq.question}
                          </span>
                          <ChevronDown size={16} className={`transform transition-transform shrink-0 ${isOpen ? 'rotate-180 text-emerald-600' : 'text-slate-400'}`} />
                        </button>
                        {isOpen && (
                          <div className="p-4 bg-slate-50/50 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-150">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-12 bg-slate-900 text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-md">
          <div className="space-y-1">
            <span className="font-bold font-display text-base block">Punya Pertanyaan Spesifik Lainnya?</span>
            <span className="text-xs text-slate-400 leading-relaxed">Tim humas Dinas Lingkungan Hidup Kota Bandung siap memberikan panduan teknis yang Anda butuhkan.</span>
          </div>
          <div className="flex gap-3">
            <span className="font-mono text-emerald-400 font-bold bg-white/10 px-3.5 py-1.5 rounded-xl text-xs md:text-sm flex items-center gap-1">
              <Info size={14} />
              Hotline (022) 7203781
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
