import React from 'react';
import { useCMS } from '../context/CMSContext';
import { Star, ShieldCheck, Sparkles } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const { testimonials } = useCMS();

  return (
    <div className="pt-24 pb-20 bg-[#F7F8F5]">
      {/* Header */}
      <div className="bg-[#071D25] text-[#F7F8F5] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#008F83]/20 border border-[#008F83]/40 text-[#C8AD7F] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Patient Experiences
          </div>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
            Consultation Reflections & Feedback
          </h1>
          <p className="text-base sm:text-lg text-[#B7E9DC]/80 leading-relaxed font-normal">
            Reflecting genuine patient interactions and clinical guidance by Dr. Akash Gandotra at Livasa Hospital, Mohali.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-3xl p-8 border border-[#008F83]/15 shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C8AD7F] text-[#C8AD7F]" />
                  ))}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed italic">
                  "{t.review}"
                </p>
              </div>

              <div className="pt-6 border-t border-gray-100 mt-6 flex items-center justify-between">
                <div>
                  <div className="font-heading font-bold text-sm text-[#071D25]">
                    {t.patientName}
                  </div>
                  <div className="text-xs text-[#008F83] font-medium">
                    {t.conditionCare}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-semibold bg-[#B7E9DC] px-2 py-1 rounded-full">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Verified Care</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
