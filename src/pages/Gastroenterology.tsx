import React from 'react';
import { SectionLabel } from '../components/common/MotionPrimitives';
import {
  AnimatedGradient,
  MaskedTextReveal,
  CinematicReveal,
  SpotlightCard,
  MagneticButton,
} from '../components/common/LuxuryMotion';
import { ArrowRight, Calendar } from 'lucide-react';

interface GastroenterologyProps {
  onNavigate: (path: string) => void;
}

const CONDITIONS = [
  {
    index: '01',
    title: 'Gastroesophageal Reflux Disease (GERD)',
    desc: 'Chronic heartburn, regurgitation, chest heaviness, and Barrett’s oesophagus surveillance.',
    evaluation: 'Upper GI endoscopy, mucosal staging, impedance pH testing referral when required.',
  },
  {
    index: '02',
    title: 'Peptic Ulcer Disease & H. Pylori',
    desc: 'Gastric and duodenal ulcers caused by Helicobacter pylori or NSAID medications.',
    evaluation: 'Rapid urease test during endoscopy, biopsy histology, targeted eradication therapy.',
  },
  {
    index: '03',
    title: 'Irritable Bowel Syndrome (IBS)',
    desc: 'Chronic abdominal cramping, altered bowel habits (constipation/diarrhoea), and bloating.',
    evaluation: 'Structured evaluation, dietary adaptation, and gut-brain motility management.',
  },
  {
    index: '04',
    title: 'Inflammatory Bowel Disease (IBD)',
    desc: 'Ulcerative colitis and Crohn’s disease requiring long-term monitoring and therapy.',
    evaluation: 'Colonoscopy with ileoscopy, mucosal biopsy, stool biomarkers, targeted treatment.',
  },
  {
    index: '05',
    title: 'Celiac Disease & Malabsorption',
    desc: 'Autoimmune gluten sensitivity leading to villous injury, diarrhoea, or anaemia.',
    evaluation: 'Anti-tTG IgA serology, duodenal biopsy review, tailored gluten-free planning.',
  },
  {
    index: '06',
    title: 'Chronic Constipation & Motility',
    desc: 'Persistent or difficult bowel movements resistant to routine measures.',
    evaluation: 'Colonoscopy screening where indicated, motility review, structured care plan.',
  },
];

export const Gastroenterology: React.FC<GastroenterologyProps> = ({ onNavigate }) => {
  return (
    <div className="pt-20 pb-20 bg-[#F7F8F5] text-[#071D25]">
      <section className="bg-[#071D25] text-[#F7F8F5] py-16 sm:py-20 relative overflow-hidden grain-overlay">
        <AnimatedGradient tone="dark" showContours={false} />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 relative z-10 space-y-4">
          <SectionLabel tone="dark">Digestive Medicine</SectionLabel>
          <MaskedTextReveal
            as="h1"
            triggerOnScroll={false}
            className="font-heading text-[clamp(2.4rem,5vw,4.1rem)] leading-[1.05] font-bold tracking-[-0.028em]"
          >
            Gastroenterology &amp; <span className="italic text-[#C8AD7F]">Gut Care</span>
          </MaskedTextReveal>
          <p className="text-[15.5px] sm:text-[17px] text-[#B7E9DC]/85 max-w-[60ch] leading-relaxed">
            Evidence-based diagnosis and tailored management for upper and lower gastrointestinal
            conditions at Livasa Hospital, Mohali.
          </p>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 pt-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CONDITIONS.map((item, idx) => (
            <CinematicReveal key={item.index} delay={0.05 * idx} className="flex">
              <SpotlightCard className="w-full bg-white border border-[#071D25]/12 hover:border-[#C8AD7F] transition-colors p-7 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-[10.5px] font-bold tracking-[0.22em] text-[#C8AD7F] tabular-nums">
                    {item.index}
                  </p>
                  <h2 className="font-heading text-[25px] leading-[1.16] font-bold tracking-[-0.028em] text-[#071D25]">
                    {item.title}
                  </h2>
                  <p className="text-[14px] text-[#45585F] leading-relaxed">{item.desc}</p>
                  <div className="pt-3 border-t border-[#071D25]/10 text-[13px] text-[#3B4C51]">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#008F83] mb-1">
                      Evaluation Approach
                    </span>
                    {item.evaluation}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('/appointment')}
                  className="link-underline self-start inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#071D25] hover:text-[#008F83] transition-colors group"
                >
                  <span>Book Evaluation</span>
                  <ArrowRight className="w-3.5 h-3.5 editorial-arrow" />
                </button>
              </SpotlightCard>
            </CinematicReveal>
          ))}
        </div>

        <CinematicReveal>
          <div className="bg-[#071D25] text-[#F7F8F5] border-t-2 border-t-[#C8AD7F] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#C8AD7F]">
                OPD Evaluation
              </p>
              <h3 className="font-heading text-[clamp(1.9rem,3vw,2.6rem)] font-bold tracking-[-0.028em] leading-tight">
                Persistent digestive symptoms?
              </h3>
              <p className="text-[14.5px] text-[#B7E9DC]/85 max-w-[54ch]">
                Structured specialist consultation brings clarity on investigations and evidence-led
                treatment.
              </p>
            </div>
            <MagneticButton
              onClick={() => onNavigate('/appointment')}
              className="btn-slide-gold inline-flex items-center gap-2.5 bg-[#C8AD7F] text-[#071D25] font-semibold px-7 py-4 text-[12px] uppercase tracking-[0.14em] shrink-0 self-start lg:self-auto group"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 editorial-arrow" />
            </MagneticButton>
          </div>
        </CinematicReveal>
      </section>
    </div>
  );
};
