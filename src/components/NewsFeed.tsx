import { useState } from 'react';
import { Clock, Tag, ChevronRight, X, Newspaper, Share2, MessageCircle } from 'lucide-react';
import { NEWS_ARTICLES } from '../data/mockFootballData';
import { NewsArticle } from '../types';
import Markdown from 'react-markdown';

export function NewsFeed() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'cuba' | 'seleccion' | 'legionarios'>('all');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const filteredNews = selectedCategory === 'all'
    ? NEWS_ARTICLES
    : NEWS_ARTICLES.filter(n => n.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Categories Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
            selectedCategory === 'all'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          Todas las Noticias
        </button>

        <button
          onClick={() => setSelectedCategory('seleccion')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
            selectedCategory === 'seleccion'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          🦁 Selección Cuba
        </button>

        <button
          onClick={() => setSelectedCategory('cuba')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
            selectedCategory === 'cuba'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          🇨🇺 Campeonato Nacional
        </button>

        <button
          onClick={() => setSelectedCategory('legionarios')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
            selectedCategory === 'legionarios'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          🌍 Legionarios
        </button>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNews.map((article) => (
          <div
            key={article.id}
            onClick={() => setActiveArticle(article)}
            className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="h-48 overflow-hidden relative bg-slate-100">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold rounded-lg uppercase tracking-wider">
                  {article.category === 'cuba' ? 'Campeonato Cubano' : article.category === 'seleccion' ? 'Selección Nacional' : 'Legionarios'}
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-base leading-snug mb-2 group-hover:text-blue-600 transition-colors">
                  {article.title}
                </h3>

                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {article.subtitle}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">{article.author}</span>
              <span className="font-bold text-blue-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Leer artículo <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Full Article Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-56 -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 mb-6 overflow-hidden relative">
              <img
                src={activeArticle.imageUrl}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
              <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 font-bold rounded-md">
                {activeArticle.category.toUpperCase()}
              </span>
              <span>{activeArticle.date}</span>
              <span>•</span>
              <span>Por {activeArticle.author}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight mb-3">
              {activeArticle.title}
            </h2>

            <p className="text-sm font-semibold text-slate-600 italic mb-6 pb-4 border-b border-slate-100">
              {activeArticle.subtitle}
            </p>

            <div className="markdown-body text-slate-800 text-sm leading-relaxed space-y-3 prose prose-slate max-w-none">
              <Markdown>{activeArticle.contentMarkdown}</Markdown>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-1.5 flex-wrap">
                {activeArticle.tags.map((t, idx) => (
                  <span key={idx} className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-semibold">
                    #{t}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
