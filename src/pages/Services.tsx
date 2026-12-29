import React from 'react';
import { useCMS } from '../context/CMSContext';
import { Sparkles, ArrowRight, CheckCircle2, Calendar, Stethoscope, Microscope, Activity } from 'lucide-react';

interface ServicesProps {
  onNavigate: (path: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const { services } = useCMS();
  const safeServices = Array.isArray(services) ? services : [];

  return (
    <div className="pt-24 pb-20 bg-[#F7F8F5]">
      {/* Header */}
      <div className="bg-[#071D25] text-[#F7F8F5] py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#008F83]/20 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#008F83]/20 border border-[#008F83]/40 text-[#C8AD7F] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Comprehensive Clinical Suite
          </div>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
            Clinical Services & Procedures
          </h1>
          <p className="text-base sm:text-lg text-[#B7E9DC]/80 leading-relaxed font-normal">
            Specialized consultation, non-invasive diagnostic staging, and advanced therapeutic endoscopy at Livasa Hospital, Mohali.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {safeServices.map((srv) => (
            <div
              key={srv.id}
              className="bg-white rounded-3xl p-8 border border-[#008F83]/15 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#B7E9DC] text-[#008F83] font-mono">
                    {srv.category}
                  </span>
                </div>

                <h3 className="text-2xl font-heading font-bold text-[#071D25]">
                  {srv.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {srv.description}
                </p>

                <div className="space-y-2 pt-2">
                  <div className="text-xs font-heading font-bold text-[#071D25] uppercase tracking-wider">
                    Key Highlights & Indications:
                  </div>
                  <div className="space-y-1.5 text-xs text-gray-700">
                    {(Array.isArray(srv.highlights) ? srv.highlights : []).map((h, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#008F83] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={() => onNavigate('/appointment')}
                  className="px-6 py-2.5 rounded-full bg-[#008F83] hover:bg-[#071D25] text-white text-xs font-semibold shadow-md transition-all flex items-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book for this Service</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
