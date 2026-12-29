import React from 'react';
import { LiverScene3D } from '../components/3d/LiverScene3D';
import { Activity, ShieldCheck, HeartPulse, Scale, CheckCircle2, ArrowRight, Calendar, Sparkles } from 'lucide-react';

interface LiverHealthProps {
  onNavigate: (path: string) => void;
}

export const LiverHealth: React.FC<LiverHealthProps> = ({ onNavigate }) => {
  return (
    <div className="pt-24 pb-20 bg-[#F7F8F5]">
      {/* Header */}
      <div className="bg-[#071D25] text-[#F7F8F5] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#008F83]/20 border border-[#008F83]/40 text-[#C8AD7F] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Comprehensive Liver Wellness
              </div>
              <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
                Understanding & Protecting Your Liver
              </h1>
              <p className="text-base sm:text-lg text-[#B7E9DC]/80 leading-relaxed font-normal">
                The liver performs over 500 vital biological functions daily. Learn how metabolic factors, dietary choices, and periodic surveillance safeguard your hepatic vitality.
              </p>
            </div>

            <div className="lg:col-span-5 h-[320px] rounded-3xl bg-gradient-to-b from-[#008F83]/20 to-transparent border border-[#008F83]/30 p-2 shadow-2xl">
              <LiverScene3D interactive={true} showOverlayLabels={false} />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 space-y-12">
        {/* Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-7 border border-[#008F83]/15 shadow-xl space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#071D25] text-[#C8AD7F] flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#071D25]">
              Silent Progression Awareness
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Early hepatic fat infiltration (steatosis) rarely produces distinct pain. Routine LFTs, ultrasound, and non-invasive elastography allow early detection.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 border border-[#008F83]/15 shadow-xl space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#008F83] text-white flex items-center justify-center">
              <Scale className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#071D25]">
              Metabolic Interconnection
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Fatty liver is closely linked with insulin resistance, central adiposity, elevated triglycerides, and hypertension. Reversible through holistic care.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 border border-[#008F83]/15 shadow-xl space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#008F83] text-[#C8AD7F] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#071D25]">
              Evidence-Based Reversal
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Gradual 7–10% body weight reduction, Mediterranean-style nutrition, aerobic exercise, and medical supervision can reverse steatohepatitis.
            </p>
          </div>
        </div>

        {/* Action Banner */}
        <div className="bg-[#071D25] rounded-3xl p-8 sm:p-10 border border-[#008F83]/40 shadow-2xl text-white text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-heading font-bold">
            Concerned About Fatty Liver or High Liver Enzymes?
          </h3>
          <p className="text-xs sm:text-sm text-[#B7E9DC]/80 max-w-xl mx-auto leading-relaxed">
            Schedule an in-person clinical assessment and FibroScan review with Dr. Akash Gandotra at Livasa Hospital, Mohali.
          </p>
          <button
            onClick={() => onNavigate('/appointment')}
            className="px-8 py-3.5 rounded-full bg-[#C8AD7F] hover:bg-[#c4923e] text-[#071D25] font-heading font-bold text-xs sm:text-sm shadow-xl transition-all"
          >
            Book Liver Health Consultation
          </button>
        </div>
      </div>
    </div>
  );
};
