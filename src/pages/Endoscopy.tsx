import React from 'react';
import { EndoscopyTunnelScene } from '../components/3d/EndoscopyTunnelScene';
import { SectionLabel } from '../components/common/MotionPrimitives';
import {
  AnimatedGradient,
  MaskedTextReveal,
  CinematicReveal,
  MagneticButton,
} from '../components/common/LuxuryMotion';
import { CheckCircle2, Calendar, ArrowRight } from 'lucide-react';

interface EndoscopyProps {
  onNavigate: (path: string) => void;
}

const SERVICES = [
  {
    index: '01',
    title: 'Upper GI Endoscopy (Gastroscopy / OGD)',
    desc: 'Close examination of the oesophagus, stomach, and duodenum for ulcers, reflux injury, H. pylori, and targeted biopsies.',
    indications: [
      'Persistent acid reflux or heartburn resistant to medication',
      'Difficulty or pain while swallowing (dysphagia)',
      'Unexplained upper abdominal pain or persistent vomiting',
      'Evaluating anaemia or gastrointestinal bleeding',
    ],
    prep: 'Fasting for 6–8 hours prior to the procedure. Performed with throat spray or short conscious sedation as indicated.',
  },
  {
    index: '02',
    title: 'Diagnostic & Screening Colonoscopy',
    desc: 'Examination of the large intestine (colon) and terminal ileum for polyps, inflammation, or bleeding sources.',
    indications: [
      'Unexplained rectal bleeding or dark stools',
      'Chronic diarrhoea or altered bowel habits',
      'Colorectal screening & polyp surveillance',
      'Evaluation for ulcerative colitis or Crohn’s disease',
    ],
    prep: 'Structured bowel preparation liquid taken beforehand. Performed comfortably under specialist supervision.',
  },
  {
    index: '03',
    title: 'Endoscopic Variceal Ligation (EVL / Banding)',
    desc: 'Therapeutic endoscopy to place rubber bands on enlarged oesophageal varices in portal hypertension.',
    indications: [
      'Primary prevention against variceal bleeding in cirrhosis',
      'Management of active upper GI haemorrhage',
      'Follow-up eradication of oesophageal varices',
    ],
    prep: 'Hospital-based therapeutic protocol with continuous monitoring at Livasa Hospital.',
  },
];

export const Endoscopy: React.FC<EndoscopyProps> = ({ onNavigate }) => {
  return (
    <div className="pt-20 pb-20 bg-[#F7F8F5] text-[#071D25]">
      <section className="bg-[#071D25] text-[#F7F8F5] py-16 sm:py-20 relative overflow-hidden grain-overlay">
        <AnimatedGradient tone="dark" showContours={false} />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <SectionLabel tone="dark">Endoscopy &amp; Optics</SectionLabel>
            <MaskedTextReveal
              as="h1"
              triggerOnScroll={false}
              className="font-heading text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[1.06] font-bold tracking-[-0.028em]"
            >
              Diagnostic &amp; Therapeutic{' '}
              <span className="italic text-[#C8AD7F]">Endoscopy.</span>
            </MaskedTextReveal>
            <p className="text-[15.5px] text-[#B7E9DC]/85 leading-relaxed max-w-[54ch]">
              Minimally invasive mucosal visualisation for accurate evaluation and targeted
              treatment, performed with patient comfort and safety protocols at Livasa Hospital,
              Mohali.
            </p>
          </div>
          <div className="lg:col-span-6 border border-[#F7F8F5]/14 overflow-hidden">
            <EndoscopyTunnelScene className="w-full h-[320px] sm:h-[360px]" />
          </div>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 pt-12 space-y-7">
        {SERVICES.map((p, idx) => (
          <CinematicReveal key={p.index} delay={0.08 * idx}>
            <div className="bg-white border border-[#071D25]/12 p-7 sm:p-10 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-[#071D25]/10">
                <div className="flex items-baseline gap-4">
                  <span className="text-[11px] font-bold tracking-[0.22em] text-[#C8AD7F] tabular-nums">
                    {p.index}
                  </span>
                  <h2 className="font-heading text-[26px] sm:text-[30px] font-bold tracking-[-0.028em] text-[#071D25]">
                    {p.title}
                  </h2>
                </div>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#008F83]">
                  Outpatient / Day Care
                </span>
              </div>

              <p className="text-[15px] text-[#3B4C51] leading-relaxed max-w-[70ch]">{p.desc}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-[#F7F8F5] border border-[#071D25]/8 space-y-2.5">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#008F83]">
                    Common Indications
                  </p>
                  <ul className="space-y-2 text-[13.5px] text-[#3B4C51]">
                    {p.indications.map((ind, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#008F83] shrink-0 mt-0.5" />
                        <span>{ind}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-5 bg-[#F7F8F5] border border-[#071D25]/8 space-y-2.5">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#A68A5C]">
                    Preparation &amp; Comfort
                  </p>
                  <p className="text-[13.5px] text-[#3B4C51] leading-relaxed">{p.prep}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#071D25]/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[12.5px] text-[#45585F]">
                  Specific preparation guidance is confirmed during OPD evaluation.
                </span>
                <MagneticButton
                  onClick={() => onNavigate('/appointment')}
                  className="btn-slide-dark inline-flex items-center gap-2 bg-[#071D25] text-[#F7F8F5] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] group"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#C8AD7F] group-hover:text-[#F7F8F5] transition-colors" />
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 editorial-arrow" />
                </MagneticButton>
              </div>
            </div>
          </CinematicReveal>
        ))}
      </section>
    </div>
  );
};
