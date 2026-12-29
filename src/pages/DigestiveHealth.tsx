import React from 'react';
import { DigestiveFlowScene } from '../components/3d/DigestiveFlowScene';
import { Flame, Layers, ShieldCheck, HeartHandshake, ArrowRight, Calendar, Sparkles } from 'lucide-react';

interface DigestiveHealthProps {
  onNavigate: (path: string) => void;
}

export const DigestiveHealth: React.FC<DigestiveHealthProps> = ({ onNavigate }) => {
  return (
    <div className="pt-24 pb-28 lg:pb-20 bg-[#F7F8F5]">
      {/* Header */}
      <div className="bg-[#071D25] text-[#F7F8F5] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#008F83]/20 border border-[#008F83]/40 text-[#C8AD7F] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Gut Physiology & Wellness
          </div>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
            Digestive Health & Gut Equilibrium
          </h1>
          <p className="text-base sm:text-lg text-[#B7E9DC]/80 leading-relaxed font-normal">
            The gastrointestinal tract coordinates digestion, nutrient assimilation, microbiome balance, and immune defense.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 space-y-12">
        {/* Flow Visualizer embed */}
        <div className="bg-[#071D25] p-1 sm:p-6 lg:p-8 rounded-3xl border border-[#008F83]/30 shadow-2xl">
          <DigestiveFlowScene />
        </div>

        {/* Action button */}
        <div className="text-center">
          <button
            onClick={() => onNavigate('/appointment')}
            className="px-8 py-3.5 rounded-full bg-[#008F83] hover:bg-[#071D25] text-white font-heading font-bold text-xs sm:text-sm shadow-xl transition-all inline-flex items-center gap-2"
          >
            <Calendar className="w-4 h-4 text-[#C8AD7F]" />
            <span>Book Digestive Consultation</span>
          </button>
        </div>
      </div>
    </div>
  );
};
