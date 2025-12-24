
import React from 'react';
import { Lightbulb, Rocket, PieChart, Users, ArrowRight } from 'lucide-react';

const InsightsView: React.FC = () => {
  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div>
        <h2 className="text-3xl font-black mb-2">Strategic Intelligence</h2>
        <p className="text-gray-500">Actionable advice powered by the Nursight Core engine.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-[#1a0d05] to-[#2d1408] border border-white/5 rounded-3xl p-8">
          <div className="w-14 h-14 bg-[#8b2c00] rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-[#8b2c00]/20">
            <Lightbulb className="text-white" size={28} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Marketing Blueprint</h3>
          <p className="text-gray-400 mb-8 leading-relaxed">Based on current Afrobeats trajectories, Gen-Z in Lagos is shifting towards "Short-form Authentic" content over high-production ads. Our models suggest a 45% increase in engagement for brand partnerships with mid-tier influencers who use raw Fuji-core aesthetics.</p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="w-2 h-2 rounded-full bg-[#8b2c00]" />
              <p className="text-sm font-medium">Focus on TikTok 'Transitions' using local soundscapes.</p>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="w-2 h-2 rounded-full bg-[#8b2c00]" />
              <p className="text-sm font-medium">Leverage "Street-Hop" slang in ad copy for +12% brand recall.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-[#1a0d05] border border-white/5 rounded-3xl p-6 hover:border-[#8b2c00]/30 transition-all">
            <PieChart className="text-[#8b2c00] mb-4" />
            <h4 className="font-bold mb-2">Segment Growth</h4>
            <p className="text-sm text-gray-500 mb-4">The "Alternative" scene in Abuja is growing 2x faster than expected.</p>
            <button className="text-xs font-black text-[#8b2c00] flex items-center gap-1 group">
              VIEW DATA <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="bg-[#1a0d05] border border-white/5 rounded-3xl p-6 hover:border-[#8b2c00]/30 transition-all">
            <Users className="text-[#8b2c00] mb-4" />
            <h4 className="font-bold mb-2">Audience Shift</h4>
            <p className="text-sm text-gray-500 mb-4">Aged 18-24 are prioritizing lyrical depth over danceable beats.</p>
            <button className="text-xs font-black text-[#8b2c00] flex items-center gap-1 group">
              READ STUDY <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="sm:col-span-2 bg-[#8b2c00]/10 border border-[#8b2c00]/30 rounded-3xl p-8 flex items-center gap-6">
            <div className="shrink-0 w-16 h-16 bg-[#8b2c00] rounded-full flex items-center justify-center">
              <Rocket className="text-white" />
            </div>
            <div>
              <h4 className="text-lg font-bold">Campaign Predictor v3.0</h4>
              <p className="text-sm text-gray-400">Launch a simulation of your next marketing drive to see estimated reach before spending a single Naira.</p>
              <button className="mt-4 px-6 py-2 bg-[#8b2c00] text-white text-xs font-black rounded-full hover:bg-[#6e2200] transition-colors">
                START SIMULATION
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsView;
