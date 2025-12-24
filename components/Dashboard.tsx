
import React, { useState, useEffect, useMemo } from 'react';
import { 
  ArrowUpRight, ArrowDownRight, Music, Share2, Target, Globe, Zap, 
  MapPin, Calculator, TrendingUp, Info, Clock, Radio, Megaphone, 
  Activity, BarChart3, Filter
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart, Bar, Cell 
} from 'recharts';

const MOCK_CHART_DATA = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 700 },
  { name: 'Wed', value: 1200 },
  { name: 'Thu', value: 900 },
  { name: 'Fri', value: 1500 },
  { name: 'Sat', value: 2100 },
  { name: 'Sun', value: 1800 },
];

const FLASH_ALERTS = [
  "🚨 AMAPIANO FUSION UP 42% IN LAGOS ISLAND",
  "🔥 ARTIST 'Seyi Vibez' TRENDING IN NORTHERN NIGERIA",
  "📈 LOGO REDESIGN TRENDS: MINIMALIST AFRO-FUTURISM",
  "📢 AD SPEND SHIFTING TO WHATSAPP CHANNELS IN OYO STATE",
  "🎵 NEW SOUND: 'AFRO-DRILL' GAINING MOMENTUM IN PORT HARCOURT"
];

const LIVE_EVENT_TEMPLATES = [
  { type: 'music', text: "Omah Lay's 'Holy Ghost' hits 10M streams on Audiomack.", icon: Music, color: 'text-blue-400' },
  { type: 'marketing', text: "#NairaExcursion campaign reaches 2M impressions on X.", icon: Megaphone, color: 'text-emerald-400' },
  { type: 'music', text: "New 'Afro-Highlife' playlist curated by Spotify Nigeria.", icon: Radio, color: 'text-purple-400' },
  { type: 'marketing', text: "Coca-Cola Lagos activation sees 15% foot-traffic spike.", icon: Target, color: 'text-rose-400' },
  { type: 'music', text: "Tems announces surprise performance at Muri Okunola Park.", icon: Music, color: 'text-orange-400' },
  { type: 'marketing', text: "MTN Nigeria shifts 20% budget to Creator Economy.", icon: Share2, color: 'text-yellow-400' },
];

const GENRES = ['Afrobeats', 'Amapiano', 'Afro-Drill', 'Street-Hop', 'Gospel-Afro'];
const REGIONS = ['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Kano', 'Diaspora (UK/US)'];

const generateTrendData = (genre: string, region: string) => {
  const base = Math.random() * 500 + 200;
  return Array.from({ length: 12 }, (_, i) => ({
    time: `${i * 2}:00`,
    score: Math.floor(base + Math.random() * 800 * (genre === 'Amapiano' ? 1.5 : 1)),
  }));
};

const StatCard: React.FC<{ title: string, value: string, trend: string, trendUp: boolean, icon: any }> = ({ title, value, trend, trendUp, icon: Icon }) => (
  <div className="bg-[#1a0d05] border border-white/5 rounded-3xl p-6 hover:border-[#8b2c00]/30 transition-all group">
    <div className="flex items-center justify-between mb-4">
      <div className="w-12 h-12 bg-[#8b2c00]/10 rounded-2xl flex items-center justify-center text-[#8b2c00] group-hover:bg-[#8b2c00] group-hover:text-white transition-all">
        <Icon size={24} />
      </div>
      <div className={`flex items-center gap-1 text-sm font-bold ${trendUp ? 'text-emerald-500' : 'text-rose-500'}`}>
        {trendUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {trend}
      </div>
    </div>
    <p className="text-gray-400 text-sm font-medium mb-1 uppercase tracking-wider">{title}</p>
    <h3 className="text-3xl font-bold">{value}</h3>
  </div>
);

const MusicTrendAnalysis: React.FC = () => {
  const [selectedGenre, setSelectedGenre] = useState(GENRES[0]);
  const [selectedRegion, setSelectedRegion] = useState(REGIONS[0]);
  const [data, setData] = useState(generateTrendData(GENRES[0], REGIONS[0]));

  useEffect(() => {
    setData(generateTrendData(selectedGenre, selectedRegion));
  }, [selectedGenre, selectedRegion]);

  return (
    <div className="bg-[#1a0d05] border border-white/5 rounded-[2.5rem] p-8 lg:p-10 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <BarChart3 className="text-[#8b2c00]" size={24} />
            <h3 className="text-2xl font-black tracking-tight">Real-time Music Velocity</h3>
          </div>
          <p className="text-gray-500 text-sm">Monitoring cross-platform momentum for {selectedGenre} in {selectedRegion}.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-black/40 border border-white/5 p-1 rounded-2xl">
            <div className="p-2 text-gray-500">
              <MapPin size={16} />
            </div>
            <select 
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="bg-transparent border-none text-xs font-bold text-gray-300 outline-none pr-4 cursor-pointer"
            >
              {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black text-[#8b2c00] px-3 py-1 bg-[#8b2c00]/10 rounded-full animate-pulse">
            <div className="w-1.5 h-1.5 rounded-full bg-[#8b2c00]" />
            LIVE ANALYSIS
          </div>
        </div>
      </div>

      {/* Genre Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 custom-scrollbar">
        <Filter size={14} className="text-gray-600 shrink-0 mr-2" />
        {GENRES.map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`
              px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border
              ${selectedGenre === genre 
                ? 'bg-[#8b2c00] border-[#8b2c00] text-white shadow-lg shadow-[#8b2c00]/20' 
                : 'bg-white/5 border-white/5 text-gray-500 hover:text-gray-300 hover:border-white/10'}
            `}
          >
            {genre}
          </button>
        ))}
      </div>

      <div className="h-[400px] w-full bg-black/20 rounded-[2rem] p-6 border border-white/5 relative overflow-hidden">
        <div className="absolute top-6 right-8 text-right">
          <p className="text-[10px] font-bold text-gray-500 uppercase">Avg. Hype Score</p>
          <p className="text-2xl font-black text-white">842.5</p>
        </div>

        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorTrend" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b2c00" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#8b2c00" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
            <XAxis 
              dataKey="time" 
              stroke="#444" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false} 
              dy={10} 
              fontFamily="Outfit"
              fontWeight="700"
            />
            <YAxis 
              stroke="#444" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false} 
              fontFamily="Outfit"
              fontWeight="700"
            />
            <Tooltip 
              cursor={{ stroke: '#8b2c00', strokeWidth: 1 }}
              contentStyle={{ 
                backgroundColor: '#1a0d05', 
                border: '1px solid rgba(139, 44, 0, 0.3)', 
                borderRadius: '16px',
                padding: '12px'
              }}
              labelStyle={{ color: '#8b2c00', fontWeight: '800', fontSize: '10px', marginBottom: '4px' }}
              itemStyle={{ color: '#fff', fontSize: '14px', fontWeight: '700' }}
            />
            <Area 
              type="monotone" 
              dataKey="score" 
              stroke="#8b2c00" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#colorTrend)" 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
          <p className="text-[10px] font-black text-gray-500 uppercase mb-2">Peak Engagement</p>
          <p className="text-xl font-bold">14:00 - 18:00</p>
          <p className="text-xs text-emerald-500 mt-1 flex items-center gap-1 font-bold">
            <ArrowUpRight size={12} /> High conversion window
          </p>
        </div>
        <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
          <p className="text-[10px] font-black text-gray-500 uppercase mb-2">Sentiment Index</p>
          <p className="text-xl font-bold">Bullish (82%)</p>
          <p className="text-xs text-gray-400 mt-1 font-medium">Positive social chatter</p>
        </div>
        <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
          <p className="text-[10px] font-black text-gray-500 uppercase mb-2">Market Action</p>
          <p className="text-xl font-bold">Aggressive Buy</p>
          <p className="text-xs text-[#8b2c00] mt-1 font-bold">Recommendation: Invest in Ads</p>
        </div>
      </div>
    </div>
  );
};

const MarketIntelligenceFeed: React.FC = () => {
  const [events, setEvents] = useState<any[]>([]);
  
  useEffect(() => {
    // Initial events
    setEvents([
      { id: 1, ...LIVE_EVENT_TEMPLATES[0], time: 'Just now' },
      { id: 2, ...LIVE_EVENT_TEMPLATES[1], time: '2m ago' },
      { id: 3, ...LIVE_EVENT_TEMPLATES[2], time: '5m ago' },
    ]);

    const interval = setInterval(() => {
      const template = LIVE_EVENT_TEMPLATES[Math.floor(Math.random() * LIVE_EVENT_TEMPLATES.length)];
      const newEvent = {
        id: Date.now(),
        ...template,
        time: 'Just now'
      };
      
      setEvents(prev => [newEvent, ...prev.slice(0, 5)]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#1a0d05] border border-white/5 rounded-3xl p-8 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Activity className="text-[#8b2c00] animate-pulse" size={20} />
          <h3 className="text-xl font-bold">Intelligence Feed</h3>
        </div>
        <div className="px-2 py-0.5 rounded-md bg-[#8b2c00]/20 text-[#8b2c00] text-[10px] font-black animate-pulse">
          LIVE
        </div>
      </div>

      <div className="space-y-4 flex-1 overflow-hidden relative">
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#1a0d05] to-transparent z-10 pointer-events-none" />
        {events.map((event) => (
          <div 
            key={event.id} 
            className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all animate-in slide-in-from-top-4 duration-500"
          >
            <div className={`shrink-0 w-10 h-10 rounded-xl bg-black/40 flex items-center justify-center ${event.color}`}>
              <event.icon size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-200 line-clamp-2 leading-snug">
                {event.text}
              </p>
              <div className="flex items-center gap-1.5 mt-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                <Clock size={10} />
                {event.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ROISimulator: React.FC = () => {
  const [budget, setBudget] = useState(500000);
  const [tier, setTier] = useState('Emerging');
  const [channel, setChannel] = useState('TikTok');

  const calculateReach = () => {
    const multipliers: Record<string, number> = { 'TikTok': 12, 'Instagram': 8, 'X': 5, 'Radio': 15 };
    const tierBonus: Record<string, number> = { 'Emerging': 1.5, 'Established': 0.8, 'Superstar': 0.4 };
    return Math.floor((budget / 100) * multipliers[channel] * tierBonus[tier]);
  };

  return (
    <div className="bg-[#1a0d05] border border-white/5 rounded-3xl p-8 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-6">
        <Calculator className="text-[#8b2c00]" size={20} />
        <h3 className="text-xl font-bold">ROI Simulator</h3>
      </div>
      
      <div className="space-y-4 flex-1">
        <div>
          <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest block mb-2">Campaign Budget (₦)</label>
          <input 
            type="range" 
            min="100000" 
            max="10000000" 
            step="100000"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full accent-[#8b2c00] bg-white/5 h-2 rounded-full appearance-none"
          />
          <div className="text-right text-sm font-bold mt-1 text-orange-200">₦{budget.toLocaleString()}</div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest block mb-2">Artist Tier</label>
            <select 
              value={tier}
              onChange={(e) => setTier(e.target.value)}
              className="w-full bg-[#0f0702] border border-white/10 rounded-xl px-3 py-2 text-xs outline-none focus:border-[#8b2c00]"
            >
              <option>Emerging</option>
              <option>Established</option>
              <option>Superstar</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest block mb-2">Primary Channel</label>
            <select 
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              className="w-full bg-[#0f0702] border border-white/10 rounded-xl px-3 py-2 text-xs outline-none focus:border-[#8b2c00]"
            >
              <option>TikTok</option>
              <option>Instagram</option>
              <option>X</option>
              <option>Radio</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-8 p-4 bg-[#8b2c00]/10 border border-[#8b2c00]/20 rounded-2xl text-center">
        <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Estimated Market Reach</p>
        <div className="text-2xl font-black text-white">{calculateReach().toLocaleString()} <span className="text-[#8b2c00] text-sm">impressions</span></div>
      </div>
    </div>
  );
};

const RegionalHeatmap: React.FC = () => {
  const [activeCity, setActiveCity] = useState('Lagos');
  const cities = [
    { name: 'Lagos', hype: 95, color: '#8b2c00' },
    { name: 'Abuja', hype: 72, color: '#d9480f' },
    { name: 'Port Harcourt', hype: 84, color: '#f76707' },
    { name: 'Ibadan', hype: 58, color: '#fd7e14' },
    { name: 'Kano', hype: 41, color: '#ffa94d' }
  ];

  return (
    <div className="bg-[#1a0d05] border border-white/5 rounded-3xl p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <MapPin className="text-[#8b2c00]" size={20} />
          <h3 className="text-xl font-bold">Regional Hype</h3>
        </div>
        <div className="text-[10px] font-bold text-gray-500 flex items-center gap-1">
          <Info size={12} /> REAL-TIME DATA
        </div>
      </div>

      <div className="space-y-4">
        {cities.map((city) => (
          <div 
            key={city.name} 
            className={`p-4 rounded-2xl cursor-pointer transition-all border ${activeCity === city.name ? 'bg-[#8b2c00]/20 border-[#8b2c00]/50' : 'bg-white/5 border-transparent hover:bg-white/10'}`}
            onClick={() => setActiveCity(city.name)}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-sm">{city.name}</span>
              <span className="text-xs font-bold" style={{ color: city.color }}>{city.hype}% velocity</span>
            </div>
            <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden">
              <div 
                className="h-full transition-all duration-1000" 
                style={{ width: `${city.hype}%`, backgroundColor: city.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Live Ticker */}
      <div className="bg-[#8b2c00] py-3 -mx-6 lg:-mx-10 overflow-hidden relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...FLASH_ALERTS, ...FLASH_ALERTS].map((alert, i) => (
            <span key={i} className="mx-8 text-xs font-black tracking-tighter text-white flex items-center gap-2">
              <Zap size={14} className="fill-white" />
              {alert}
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 40s linear infinite;
          }
        `}</style>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Music Trends" value="1,284" trend="+24%" trendUp={true} icon={Music} />
        <StatCard title="Social Engagement" value="8.4M" trend="+12%" trendUp={true} icon={Share2} />
        <StatCard title="Market Sentiment" value="Positive" trend="Stable" trendUp={true} icon={Globe} />
        <StatCard title="Campaign Reach" value="256K" trend="-3%" trendUp={false} icon={Target} />
      </div>

      {/* New Major Visualization Section */}
      <MusicTrendAnalysis />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-2 bg-[#1a0d05] border border-white/5 rounded-3xl p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp size={18} className="text-[#8b2c00]" />
                <h3 className="text-xl font-bold">Afrobeats Global Momentum</h3>
              </div>
              <p className="text-gray-400 text-sm">Streaming performance across major platforms</p>
            </div>
            <select className="bg-[#0f0702] text-sm border border-white/10 rounded-lg px-3 py-1.5 outline-none focus:border-[#8b2c00]">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_CHART_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b2c00" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b2c00" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#555" fontSize={11} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#555" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a0d05', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="value" stroke="#8b2c00" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-1">
          <ROISimulator />
        </div>
        
        <div className="lg:col-span-1">
          <MarketIntelligenceFeed />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RegionalHeatmap />

        <div className="bg-[#1a0d05] border border-white/5 rounded-3xl p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold">Top Emerging Talent</h3>
            <button className="text-[10px] font-black text-[#8b2c00] hover:underline">VIEW FULL ROSTER</button>
          </div>
          <div className="space-y-6">
            {[
              { name: "Ayra Starr", genre: "Afrosoul", grow: "94%", stats: "3.2M Weekly" },
              { name: "Asake", genre: "Fuji-pop", grow: "88%", stats: "5.1M Weekly" },
              { name: "Odumodublvck", genre: "Afro-drill", grow: "82%", stats: "1.9M Weekly" },
              { name: "Rema", genre: "Afrorave", grow: "79%", stats: "8.4M Weekly" }
            ].map((artist, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-white/5 border border-white/5 group-hover:border-[#8b2c00]/50 transition-all">
                  <img src={`https://picsum.photos/seed/artist${i}/100`} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm">{artist.name}</h4>
                  <p className="text-xs text-gray-500">{artist.genre} • <span className="text-gray-400 font-medium">{artist.stats}</span></p>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end text-[#8b2c00] font-black text-sm">
                    <ArrowUpRight size={14} />
                    {artist.grow}
                  </div>
                  <div className="w-16 h-1 bg-white/5 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-[#8b2c00]" style={{ width: artist.grow }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
