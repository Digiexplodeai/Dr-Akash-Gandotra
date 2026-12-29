import React from 'react';
import { EditorialReveal } from '../common/MotionPrimitives';
import { ArrowUpRight } from 'lucide-react';

interface TrustBarProps {
  onNavigate?: (path: string) => void;
}

const PILLARS = [
  {
    code: '01',
    title: 'DM Hepatology',
    desc: 'Super-specialty training at PGIMER, Chandigarh',
    path: '/hepatology',
  },
  {
    code: '02',
    title: 'Advanced Endoscopy',
    desc: 'Diagnostic GI endoscopy & colonoscopy evaluation',
    path: '/endoscopy',
  },
  {
    code: '03',
    title: 'ERCP & EUS',
    desc: 'Minimally invasive biliary & pancreatic care',
    path: '/ercp-eus',
  },
  {
    code: '04',
    title: 'Weight & Metabolic Care',
    desc: 'Fatty liver & endoscopic weight management',
    path: '/liver-health',
  },
];

export const TrustBar: React.FC<TrustBarProps> = ({ onNavigate }) => {
  return (
    <section className="bg-[#EFECE3]/70 border-y border-[#081C2C]/8">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#081C2C]/10">
            {PILLARS.map((pillar) => (
              <button
                key={pillar.code}
                type="button"
                onClick={() => onNavigate?.(pillar.path)}
                className="group text-left py-7 sm:py-8 px-2 sm:px-6 first:sm:pl-0 last:sm:pr-0 hover:bg-white/45 transition-colors flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span className="text-[11px] font-bold tracking-[0.2em] text-[#C6A674] tabular-nums">
                    {pillar.code}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#081C2C]/30 group-hover:text-[#007F80] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-[15.5px] text-[#081C2C] group-hover:text-[#007F80] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-[12.5px] text-[#4A5A67] mt-1 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
