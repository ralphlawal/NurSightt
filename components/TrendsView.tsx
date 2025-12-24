
import React, { useState, useEffect, useMemo } from 'react';
import { Search, Sparkles, Loader2, ExternalLink, ShieldCheck, Heart, Trash2, Clock, BarChart3, FilterX, X, Share2, Check, AlertCircle } from 'lucide-react';
import { getTrendAnalytics } from '../geminiService';
import { PredictionResult } from '../types';

const TrendsView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [savedSearchQuery, setSavedSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [savedTrends, setSavedTrends] = useState<PredictionResult[]>([]);
  const [shareSuccess, setShareSuccess] = useState(false);

  // Load saved trends on mount
  useEffect(() => {
    const stored = localStorage.getItem('nursight_saved_trends');
    if (stored) {
      try {
        setSavedTrends(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse saved trends", e);
      }
    }
  }, []);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('nursight_saved_trends', JSON.stringify(savedTrends));
  }, [savedTrends]);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await getTrendAnalytics(query);
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(
        err.message?.includes('API_KEY') 
          ? "Intelligence engine authentication failed. Please check system configurations." 
          : "We encountered a hiccup while analyzing the streets. Please try again or refine your query."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFavorite = () => {
    if (!result) return;
    
    const isSaved = savedTrends.some(t => t.trendName === result.trendName);
    if (isSaved) {
      setSavedTrends(prev => prev.filter(t => t.trendName !== result.trendName));
    } else {
      const trendToSave = { 
        ...result, 
        id: crypto.randomUUID(), 
        savedAt: Date.now() 
      };
      setSavedTrends(prev => [trendToSave, ...prev]);
    }
  };

  const handleShare = async () => {
    if (!result) return;

    const shareText = `🚀 Nursight Trend Alert: ${result.trendName}\n📈 Confidence: ${result.confidence}%\n\nForecast: ${result.forecast}\n\nAnalyzed via Nursight AI (NexaCore Labs)`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Nursight Analysis: ${result.trendName}`,
          text: shareText,
          url: window.location.href,
        });
      } catch (err) {
        console.debug("Share cancelled or failed", err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareText);
        setShareSuccess(true);
        setTimeout(() => setShareSuccess(false), 2000);
      } catch (err) {
        console.error("Clipboard failed", err);
      }
    }
  };

  const removeSavedTrend = (id: string) => {
    setSavedTrends(prev => prev.filter(t => t.id !== id));
  };

  const loadSavedTrend = (trend: PredictionResult) => {
    setError(null);
    setResult(trend);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isCurrentResultSaved = result ? savedTrends.some(t => t.trendName === result.trendName) : false;

  // Memoized filtered saved trends
  const filteredSavedTrends = useMemo(() => {
    if (!savedSearchQuery.trim()) return savedTrends;
    const lowerQuery = savedSearchQuery.toLowerCase();
    return savedTrends.filter(t => 
      t.trendName.toLowerCase().includes(lowerQuery) || 
      t.forecast.toLowerCase().includes(lowerQuery) ||
      t.reasoning.toLowerCase().includes(lowerQuery)
    );
  }, [savedTrends, savedSearchQuery]);

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      <div className="bg-[#8b2c00] rounded-[3rem] p-10 lg:p-16 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/20 rounded-full blur-[60px] translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <Sparkles className="mx-auto mb-6 text-orange-200" size={48} />
          <h2 className="text-4xl lg:text-5xl font-black mb-6 leading-tight">Spot the Next Big Wave</h2>
          <p className="text-orange-100/80 text-lg mb-10">Use Nursight AI to predict performance of any artist, song, or marketing hashtag in the Nigerian space.</p>
          
          <form onSubmit={handleAnalyze} className="relative">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. 'Amapiano vs Fuji fusion in 2025' or 'Nike Lagos campaign'"
              className="w-full bg-white text-black rounded-2xl py-5 px-6 pr-20 text-lg font-medium shadow-2xl focus:outline-none placeholder:text-gray-400"
            />
            <button 
              type="submit"
              disabled={isLoading}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#8b2c00] text-white p-3 rounded-xl hover:bg-[#6e2200] transition-colors disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="animate-spin" /> : <Search />}
            </button>
          </form>
        </div>
      </div>

      {error && (
        <div className="mx-auto max-w-4xl animate-in slide-in-from-top-4 duration-300">
          <div className="bg-rose-500/10 border border-rose-500/30 rounded-3xl p-6 flex items-start gap-4">
            <div className="shrink-0 w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-500">
              <AlertCircle size={20} />
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-bold text-rose-200 mb-1">Analysis Halted</h4>
              <p className="text-rose-200/70 text-sm leading-relaxed">{error}</p>
              <button 
                onClick={handleAnalyze}
                className="mt-4 text-[10px] font-black uppercase tracking-widest text-rose-500 hover:text-rose-400 transition-colors"
              >
                Retry Search
              </button>
            </div>
            <button 
              onClick={() => setError(null)}
              className="text-rose-500/40 hover:text-rose-500 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in slide-in-from-top-6 duration-500">
          <div className="bg-[#1a0d05] border border-[#8b2c00]/20 rounded-3xl p-8 relative">
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="text-[#8b2c00]" />
              <h3 className="text-2xl font-bold">Predictive Forecast</h3>
              <div className="ml-auto flex items-center gap-3">
                <button 
                  onClick={handleShare}
                  className={`p-2 rounded-full transition-all relative ${shareSuccess ? 'bg-emerald-500/20 text-emerald-500' : 'bg-white/5 text-gray-400 hover:text-white'}`}
                  title="Share Analysis"
                >
                  {shareSuccess ? <Check size={20} className="animate-in zoom-in" /> : <Share2 size={20} />}
                  {shareSuccess && (
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[10px] px-2 py-1 rounded font-bold animate-in slide-in-from-bottom-2">
                      COPIED
                    </span>
                  )}
                </button>
                <button 
                  onClick={toggleFavorite}
                  className={`p-2 rounded-full transition-all ${isCurrentResultSaved ? 'bg-rose-500/20 text-rose-500' : 'bg-white/5 text-gray-400 hover:text-white'}`}
                  title={isCurrentResultSaved ? "Remove from Favorites" : "Add to Favorites"}
                >
                  <Heart size={20} fill={isCurrentResultSaved ? "currentColor" : "none"} />
                </button>
                <div className="bg-[#8b2c00]/20 text-[#8b2c00] px-4 py-1 rounded-full text-xs font-black uppercase">
                  {result.confidence}% Confidence
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-[#8b2c00] font-bold uppercase text-[10px] tracking-widest mb-2">Trend Identity</h4>
                <p className="text-xl font-bold">{result.trendName}</p>
              </div>
              
              <div>
                <h4 className="text-[#8b2c00] font-bold uppercase text-[10px] tracking-widest mb-2">Executive Summary</h4>
                <p className="text-gray-300 leading-relaxed">{result.forecast}</p>
              </div>

              <div>
                <h4 className="text-[#8b2c00] font-bold uppercase text-[10px] tracking-widest mb-2">Market Reasoning</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{result.reasoning}</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1a0d05] border border-white/5 rounded-3xl p-8">
            <h3 className="text-xl font-bold mb-6">Verified Grounding Sources</h3>
            <div className="space-y-4">
              {result.sources.length > 0 ? result.sources.map((source, idx) => (
                <a 
                  key={idx} 
                  href={source.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all group"
                >
                  <span className="font-medium text-gray-300 group-hover:text-white line-clamp-1">{source.title}</span>
                  <ExternalLink size={16} className="text-[#8b2c00] shrink-0" />
                </a>
              )) : (
                <div className="text-center py-10 text-gray-500">
                  <p>AI generated based on internal database patterns.</p>
                </div>
              )}
            </div>

            <div className="mt-8 p-6 bg-[#8b2c00]/5 border border-[#8b2c00]/10 rounded-2xl">
              <h4 className="text-sm font-bold mb-2">Market Tip</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Trends in Lagos move 40% faster than other regions. Early adoption of these insights could yield 3x higher ROI if executed within the next 14 days.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Saved Trends Section */}
      {savedTrends.length > 0 && (
        <div className="pt-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#8b2c00]/10 rounded-2xl flex items-center justify-center text-[#8b2c00]">
                <Heart size={24} fill="currentColor" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Saved Insights</h3>
                <p className="text-gray-500 text-sm">Your library of predictive reports</p>
              </div>
            </div>

            {/* Sub-search for saved trends with Clear button */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="relative w-full md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input 
                  type="text" 
                  value={savedSearchQuery}
                  onChange={(e) => setSavedSearchQuery(e.target.value)}
                  placeholder="Search saved reports..."
                  className="w-full bg-[#1a0d05] border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:border-[#8b2c00] transition-colors"
                />
              </div>
              {savedSearchQuery && (
                <button 
                  onClick={() => setSavedSearchQuery('')}
                  className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-wider text-gray-400 hover:text-white hover:bg-[#8b2c00]/20 hover:border-[#8b2c00]/40 transition-all flex items-center gap-2 shrink-0 animate-in fade-in zoom-in-95"
                >
                  <X size={14} />
                  <span>Clear Filter</span>
                </button>
              )}
            </div>
          </div>

          {filteredSavedTrends.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSavedTrends.map((trend) => (
                <div 
                  key={trend.id} 
                  className="bg-[#1a0d05] border border-white/5 rounded-[2rem] p-6 hover:border-[#8b2c00]/30 transition-all group relative cursor-pointer flex flex-col"
                  onClick={() => loadSavedTrend(trend)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-[#8b2c00]/10 px-3 py-1 rounded-full text-[10px] font-bold text-[#8b2c00] uppercase tracking-wider">
                      {trend.confidence}% Match
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        if (trend.id) removeSavedTrend(trend.id);
                      }}
                      className="p-2 text-gray-500 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  <h4 className="text-lg font-bold mb-2 group-hover:text-[#8b2c00] transition-colors line-clamp-1">{trend.trendName}</h4>
                  <p className="text-gray-400 text-sm line-clamp-2 mb-6 leading-relaxed flex-1">{trend.forecast}</p>
                  
                  <div className="flex items-center justify-between text-[10px] text-gray-500 font-bold uppercase tracking-widest pt-4 border-t border-white/5">
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> 
                      {new Date(trend.savedAt || Date.now()).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1 text-[#8b2c00]">
                      <BarChart3 size={12} /> 
                      View Report
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-[#1a0d05] border border-dashed border-white/10 rounded-[2rem]">
              <FilterX className="mx-auto text-gray-600 mb-4" size={40} />
              <p className="text-gray-400 font-medium">No results found for "{savedSearchQuery}"</p>
              <button 
                onClick={() => setSavedSearchQuery('')}
                className="mt-2 text-[#8b2c00] text-sm font-bold hover:underline"
              >
                Clear search filter
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TrendsView;
