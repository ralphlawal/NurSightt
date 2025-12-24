
import React, { useState, useEffect } from 'react';
import { LayoutGrid, TrendingUp, Newspaper, BrainCircuit, Menu, X, ChevronRight, Activity, Zap, Search } from 'lucide-react';
import { ViewType, TrendData, NewsItem } from './types';
import Dashboard from './components/Dashboard';
import TrendsView from './components/TrendsView';
import NewsView from './components/NewsView';
import InsightsView from './components/InsightsView';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutGrid },
    { id: 'trends', name: 'Trend Spotter', icon: TrendingUp },
    { id: 'news', name: 'Live Feed', icon: Newspaper },
    { id: 'insights', name: 'AI Insights', icon: BrainCircuit },
  ];

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return <Dashboard />;
      case 'trends': return <TrendsView />;
      case 'news': return <NewsView />;
      case 'insights': return <InsightsView />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-[#0f0702] text-white">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-72 bg-[#1a0d05] border-r border-[#8b2c00]/20 
        transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-[#8b2c00] rounded-xl flex items-center justify-center shadow-lg shadow-[#8b2c00]/20">
              <Zap className="text-white fill-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">Nursight</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#8b2c00] font-semibold">by NexaCore Labs</p>
            </div>
          </div>

          <nav className="space-y-1">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id as ViewType);
                  setIsSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200
                  ${activeView === item.id 
                    ? 'bg-[#8b2c00] text-white shadow-lg shadow-[#8b2c00]/30' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'}
                `}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.name}</span>
                {activeView === item.id && <ChevronRight size={16} className="ml-auto opacity-60" />}
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="bg-[#8b2c00]/10 border border-[#8b2c00]/20 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Activity size={16} className="text-[#8b2c00]" />
              <span className="text-xs font-bold uppercase text-white">Network Status</span>
            </div>
            <p className="text-[10px] text-gray-400">Connected to Nigerian Market Hub. Syncing live music data...</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-[#8b2c00]/10 flex items-center justify-between px-6 lg:px-10 bg-[#0f0702]/80 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 hover:bg-white/5 rounded-lg text-gray-400"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <h2 className="text-xl font-bold capitalize lg:block hidden">{activeView.replace('-', ' ')}</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative md:block hidden">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Search trends, artists, hashtags..." 
                className="bg-[#1a0d05] border border-white/5 rounded-full py-2.5 pl-10 pr-4 text-sm w-64 focus:outline-none focus:border-[#8b2c00] transition-colors"
              />
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-[#8b2c00]/30 overflow-hidden cursor-pointer hover:border-[#8b2c00] transition-colors">
              <img src="https://picsum.photos/seed/nigeria/200" alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-10 gradient-overlay">
          <div className="max-w-7xl mx-auto h-full">
            {renderView()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
