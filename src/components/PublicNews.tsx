import React, { useState, useMemo } from 'react';
import { Search, Calendar, User, Clock, ArrowRight, X, Sparkles } from 'lucide-react';
import { NewsArticle } from '../types';

interface PublicNewsProps {
  newsList: NewsArticle[];
}

export default function PublicNews({ newsList }: PublicNewsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const categories = ['Semua', 'Program DLH', 'Tips', 'Edukasi'];

  const filteredNews = useMemo(() => {
    return newsList.filter((art) => {
      const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            art.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'Semua' || art.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [newsList, searchQuery, selectedCategory]);

  return (
    <div className="bg-slate-50 min-h-screen py-10 font-sans text-slate-700" id="public-news-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-display font-bold text-slate-900 tracking-tight">
            Berita, Pengumuman & Edukasi Warga
          </h1>
          <p className="text-slate-500 text-xs md:text-sm mt-1">
            Dapatkan informasi terkini mengenai kebijakan kebersihan, sosialisasi program dinas, serta tips pemilahan sampah cerdas dari rumah.
          </p>
        </div>

        {/* Filters and Search toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Cari artikel berita..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs md:text-sm bg-slate-50/50"
            />
          </div>
        </div>

        {/* News Grid */}
        {filteredNews.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
            <p className="text-slate-500 text-sm">Tidak ada artikel berita yang cocok dengan kriteria pencarian Anda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((news) => (
              <div 
                key={news.id}
                id={`news-card-${news.id}`}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 bg-slate-200">
                    <img 
                      src={news.image} 
                      alt={news.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 left-3 bg-slate-900/85 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-md backdrop-blur-xs">
                      {news.category}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {news.date}</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {news.readTime}</span>
                    </div>

                    <h3 className="font-display font-extrabold text-slate-900 text-base md:text-lg tracking-tight hover:text-emerald-600 cursor-pointer line-clamp-2">
                      {news.title}
                    </h3>
                    
                    <p className="text-slate-500 text-xs md:text-sm line-clamp-3 leading-relaxed">
                      {news.summary}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => setActiveArticle(news)}
                    id={`news-read-btn-${news.id}`}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 cursor-pointer"
                  >
                    Mulai Membaca
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Expandable Article Modal */}
        {activeArticle && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-slate-200 flex flex-col justify-between">
              
              {/* Modal Header */}
              <div className="p-6 border-b border-slate-150 flex justify-between items-start sticky top-0 bg-white z-10">
                <div>
                  <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-md uppercase border border-emerald-100">
                    {activeArticle.category}
                  </span>
                  <h2 className="font-display font-bold text-base md:text-xl text-slate-950 mt-1">
                    {activeArticle.title}
                  </h2>
                </div>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-4">
                <div className="h-64 rounded-xl overflow-hidden bg-slate-100">
                  <img 
                    src={activeArticle.image} 
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex items-center gap-4 text-xs font-mono text-slate-400 border-b border-slate-100 pb-3">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {activeArticle.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {activeArticle.readTime}</span>
                  <span className="flex items-center gap-1"><User size={12} /> Dinas Lingkungan Hidup</span>
                </div>

                <p className="text-slate-700 text-xs md:text-sm leading-relaxed whitespace-pre-line">
                  {activeArticle.content}
                </p>

                {/* Additional Education Banner */}
                <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 flex gap-3 text-xs leading-relaxed text-emerald-800">
                  <Sparkles size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Mari Menjadi Solusi!</strong>
                    <p className="text-emerald-700 text-[11px]">Warga Bandung yang cerdas adalah warga yang peduli dan melatih pemilahan sampah sejak dari dapur rumah.</p>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-slate-50 border-t border-slate-150 flex justify-end">
                <button
                  onClick={() => setActiveArticle(null)}
                  className="bg-slate-900 hover:bg-slate-950 text-white font-semibold text-xs px-4 py-2 rounded-xl cursor-pointer"
                >
                  Tutup Bacaan
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
