
import React, { useState, useEffect, useMemo } from 'react';
import { fetchLiveNews, summarizeArticle, generateNewsImage } from '../geminiService';
import { NewsItem } from '../types';
import { 
  Loader2, Globe, Calendar, Tag, ExternalLink, Filter, Plus, 
  Sparkles, X, Image as ImageIcon, Bookmark, BookmarkCheck, Trash2, Wand2
} from 'lucide-react';

const NewsSkeleton: React.FC = () => (
  <div className="bg-[#1a0d05] border border-white/5 rounded-[2rem] flex flex-col animate-pulse overflow-hidden">
    <div className="w-full aspect-video bg-white/5" />
    <div className="p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="bg-white/5 w-8 h-8 rounded-full" />
        <div className="bg-white/5 w-16 h-3 rounded-full" />
      </div>
      <div className="space-y-3">
        <div className="bg-white/10 w-full h-5 rounded-lg" />
        <div className="bg-white/10 w-4/5 h-5 rounded-lg" />
      </div>
      <div className="pt-4 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-white/5 w-5 h-5 rounded-full" />
          <div className="bg-white/5 w-24 h-3 rounded-full" />
        </div>
        <div className="bg-white/5 w-12 h-3 rounded-full" />
      </div>
    </div>
  </div>
);

const NewsView: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [savedArticles, setSavedArticles] = useState<NewsItem[]>([]);
  
  // AI Feature states
  const [summaries, setSummaries] = useState<Record<string, string>>({});
  const [summarizingIds, setSummarizingIds] = useState<Set<string>>(new Set());
  const [generatedImages, setGeneratedImages] = useState<Record<string, string>>({});
  const [generatingImageIds, setGeneratingImageIds] = useState<Set<string>>(new Set());

  const categories = ['all', 'music', 'marketing', 'tech', 'saved'];

  useEffect(() => {
    const loadInitialData = async () => {
      const stored = localStorage.getItem('nursight_read_later');
      if (stored) {
        try {
          setSavedArticles(JSON.parse(stored));
        } catch (e) {
          console.error("Failed to parse saved articles", e);
        }
      }

      try {
        const data = await fetchLiveNews();
        setNews(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    loadInitialData();
  }, []);

  useEffect(() => {
    localStorage.setItem('nursight_read_later', JSON.stringify(savedArticles));
  }, [savedArticles]);

  const handleLoadMore = async () => {
    if (isFetchingMore) return;
    setIsFetchingMore(true);
    try {
      const existingTitles = news.map(item => item.title);
      const nextBatch = await fetchLiveNews(existingTitles);
      const uniqueNextBatch = nextBatch.filter(newItem => 
        !news.some(existingItem => existingItem.id === newItem.id || existingItem.title === newItem.title)
      );
      setNews(prev => [...prev, ...uniqueNextBatch]);
    } catch (err) {
      console.error("Failed to load more news:", err);
    } finally {
      setIsFetchingMore(false);
    }
  };

  const handleSummarize = async (item: NewsItem) => {
    if (summaries[item.id] || summarizingIds.has(item.id)) return;
    setSummarizingIds(prev => new Set(prev).add(item.id));
    try {
      const summary = await summarizeArticle(item.title, item.summary);
      setSummaries(prev => ({ ...prev, [item.id]: summary }));
    } catch (err) {
      console.error("Summarization failed:", err);
    } finally {
      setSummarizingIds(prev => {
        const next = new Set(prev);
        next.delete(item.id);
        return next;
      });
    }
  };

  const handleGenerateImage = async (item: NewsItem) => {
    if (generatingImageIds.has(item.id)) return;
    setGeneratingImageIds(prev => new Set(prev).add(item.id));
    try {
      const imageUrl = await generateNewsImage(item.title);
      setGeneratedImages(prev => ({ ...prev, [item.id]: imageUrl }));
    } catch (err) {
      console.error("Image generation failed:", err);
    } finally {
      setGeneratingImageIds(prev => {
        const next = new Set(prev);
        next.delete(item.id);
        return next;
      });
    }
  };

  const toggleReadLater = (item: NewsItem) => {
    const isAlreadySaved = savedArticles.some(a => a.id === item.id);
    if (isAlreadySaved) {
      setSavedArticles(prev => prev.filter(a => a.id !== item.id));
    } else {
      setSavedArticles(prev => [item, ...prev]);
    }
  };

  const filteredNews = useMemo(() => {
    if (selectedCategory === 'all') return news;
    if (selectedCategory === 'saved') return savedArticles;
    return news.filter(item => 
      item.category?.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [news, savedArticles, selectedCategory]);

  if (isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-4">
        <Loader2 className="animate-spin text-[#8b2c00]" size={40} />
        <p className="font-medium animate-pulse">Sourcing the latest Nigerian buzz...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-white">
            {selectedCategory === 'saved' ? 'Library: Read Later' : 'Market Pulse'}
          </h2>
          <p className="text-gray-500">Live intelligence from the streets of Lagos and beyond.</p>
        </div>
        <div className="flex items-center gap-2 bg-[#8b2c00]/10 px-4 py-2 rounded-full border border-[#8b2c00]/20">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-[#8b2c00]">LIVE SYNC</span>
        </div>
      </div>

      <div className="flex items-center gap-3 overflow-x-auto pb-2 custom-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`
              px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap flex items-center gap-2
              ${selectedCategory === cat 
                ? 'bg-[#8b2c00] text-white shadow-lg border border-[#8b2c00]' 
                : 'bg-[#1a0d05] text-gray-400 border border-white/5 hover:text-white'}
            `}
          >
            {cat === 'saved' && (selectedCategory === 'saved' ? <BookmarkCheck size={14} /> : <Bookmark size={14} />)}
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNews.map((item) => {
          const isSaved = savedArticles.some(a => a.id === item.id);
          const isGeneratingImg = generatingImageIds.has(item.id);
          const displayImage = generatedImages[item.id] || item.imageUrl;

          return (
            <div key={item.id} className="bg-[#1a0d05] border border-white/5 rounded-[2rem] flex flex-col hover:border-[#8b2c00]/30 transition-all group overflow-hidden relative">
              <div className="relative w-full aspect-video overflow-hidden">
                {isGeneratingImg ? (
                  <div className="absolute inset-0 bg-black/80 z-20 flex flex-col items-center justify-center gap-3">
                    <Loader2 className="animate-spin text-[#8b2c00]" size={32} />
                    <p className="text-[10px] font-black uppercase tracking-widest text-[#8b2c00] animate-pulse">Dreaming up visual...</p>
                  </div>
                ) : null}
                
                {displayImage ? (
                  <img 
                    src={displayImage} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${item.id}/600/400`; }}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#8b2c00]/20 to-black flex items-center justify-center">
                    <ImageIcon className="text-[#8b2c00]/40" size={32} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0d05] via-transparent to-transparent opacity-60" />
                
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                  <Tag size={12} className="text-[#8b2c00]" />
                  <span className="text-[10px] font-black uppercase text-white tracking-widest">{item.category || 'General'}</span>
                </div>

                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <button
                    onClick={() => handleGenerateImage(item)}
                    disabled={isGeneratingImg}
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-black/40 text-gray-300 border border-white/10 hover:bg-[#8b2c00] hover:text-white transition-all backdrop-blur-md disabled:opacity-50"
                    title="Generate AI Image"
                  >
                    <Wand2 size={14} className={isGeneratingImg ? 'animate-pulse' : ''} />
                  </button>
                  <button
                    onClick={() => toggleReadLater(item)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all backdrop-blur-md border ${isSaved ? 'bg-[#8b2c00] text-white' : 'bg-black/40 text-gray-300 border-white/10'}`}
                  >
                    {isSaved ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                  </button>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 relative min-h-[200px]">
                <div className="relative flex-1 mb-4">
                  <div className={`transition-all duration-300 ${summaries[item.id] ? 'opacity-0 scale-95 pointer-events-none absolute inset-0' : 'opacity-100'}`}>
                    <h3 className="text-lg font-bold leading-snug mb-3 text-white line-clamp-2">{item.title}</h3>
                    <p className="text-gray-400 text-sm line-clamp-3 leading-relaxed">{item.summary}</p>
                  </div>
                  {summaries[item.id] && (
                    <div className="animate-in zoom-in-95 bg-[#8b2c00]/10 border border-[#8b2c00]/30 p-4 rounded-2xl relative">
                      <button onClick={() => setSummaries(prev => { const n = {...prev}; delete n[item.id]; return n; })} className="absolute -top-2 -right-2 bg-[#8b2c00] text-white p-1 rounded-full"><X size={12} /></button>
                      <h4 className="text-[10px] font-black text-[#8b2c00] uppercase mb-2 flex items-center gap-1"><Sparkles size={10} fill="currentColor" /> Insight</h4>
                      <p className="text-sm text-gray-200 italic">"{summaries[item.id]}"</p>
                    </div>
                  )}
                </div>
                
                <div className="pt-4 mt-auto border-t border-white/5 flex items-center justify-between text-[10px] text-gray-500 font-bold">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full border border-[#8b2c00]/30 overflow-hidden shrink-0">
                      <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${item.source}&backgroundColor=8b2c00`} alt={item.source} className="w-full h-full" />
                    </div>
                    <span className="uppercase tracking-wider">{item.source}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => handleSummarize(item)} className="text-[#8b2c00] uppercase tracking-tighter hover:underline">TL;DR</button>
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-[#8b2c00] hover:underline flex items-center gap-1">LIVE <ExternalLink size={10} /></a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredNews.length > 0 && selectedCategory !== 'saved' && (
        <div className="flex justify-center pt-8">
          <button onClick={handleLoadMore} disabled={isFetchingMore} className="flex items-center gap-3 bg-[#1a0d05] border border-[#8b2c00]/30 hover:bg-[#8b2c00] hover:text-white transition-all px-8 py-4 rounded-2xl text-sm font-bold disabled:opacity-50">
            {isFetchingMore ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />}
            <span>{isFetchingMore ? 'EXPANDING INTELLIGENCE...' : 'LOAD MORE STORIES'}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default NewsView;
