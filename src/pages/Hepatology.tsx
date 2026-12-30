import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { initialLiverCareConfig } from '../data/defaultData';
import { DOCTOR_PORTRAIT_PRIMARY, MEDIA, resolveSafeImageUrl } from '../assets/media';
import { SectionLabel } from '../components/common/MotionPrimitives';
import {
  AnimatedGradient,
  MaskedTextReveal,
  CinematicImageReveal,
  CinematicReveal,
  SharedLayoutTabs,
  AnimatedAccordion,
  ChampagneRule,
  MagneticButton,
} from '../components/common/LuxuryMotion';
import { Calendar, Phone, ArrowRight, CheckCircle2 } from 'lucide-react';

interface HepatologyProps {
  onNavigate: (path: string) => void;
}

const SYMPTOMS = [
  {
    index: '01',
    title: 'Persistent Jaundice',
    desc: 'Yellowing of the eyes or skin, often accompanied by dark urine.',
    tag: 'Prompt Review',
  },
  {
    index: '02',
    title: 'Abnormal LFTs',
    desc: 'Elevated ALT, AST, bilirubin, or alkaline phosphatase on blood tests.',
    tag: 'Diagnostic Review',
  },
  {
    index: '03',
    title: 'Fatty Liver on Ultrasound',
    desc: 'Grade 1–3 steatosis needing structured metabolic and fibrosis assessment.',
    tag: 'Preventive Care',
  },
  {
    index: '04',
    title: 'Abdominal Fluid (Ascites)',
    desc: 'Increasing abdominal girth or leg swelling related to portal hypertension.',
    tag: 'Specialist Care',
  },
  {
    index: '05',
    title: 'Unexplained Fatigue',
    desc: 'Ongoing tiredness or reduced appetite with abnormal liver markers.',
    tag: 'Early Evaluation',
  },
  {
    index: '06',
    title: 'Hepatitis B or C',
    desc: 'Chronic viral infection requiring viral load testing and monitoring.',
    tag: 'Viral Care',
  },
];

const CONDITIONS = [
  {
    id: 'c-1',
    title: 'Metabolic Fatty Liver (MASLD)',
    category: 'Metabolic',
    desc: 'Fat accumulation linked with insulin resistance, diabetes, or elevated lipids. Early evaluation helps prevent progressive scarring.',
    tests: 'LFTs, lipid profile, ultrasound, elastography / FibroScan when indicated',
  },
  {
    id: 'c-2',
    title: 'Cirrhosis & Portal Hypertension',
    category: 'Cirrhosis',
    desc: 'Chronic liver scarring that may raise portal vein pressure, leading to ascites or oesophageal varices.',
    tests: 'Upper GI endoscopy screening, portal Doppler, elastography',
  },
  {
    id: 'c-3',
    title: 'Viral Hepatitis B & C',
    category: 'Viral',
    desc: 'Chronic viral liver infections evaluated with quantitative PCR and managed using evidence-based antiviral therapy.',
    tests: 'HBsAg, Anti-HCV, viral DNA / RNA load, fibrosis staging',
  },
  {
    id: 'c-4',
    title: 'Obstructive Jaundice & Biliary Disease',
    category: 'Biliary',
    desc: 'Impaired bile flow caused by bile duct stones, strictures, or ampullary disorders.',
    tests: 'Bilirubin profile, ultrasound, MRCP, ERCP & EUS evaluation',
  },
  {
    id: 'c-5',
    title: 'Alcohol-Related Liver Disease',
    category: 'Metabolic',
    desc: 'Spectrum from steatosis to alcoholic hepatitis requiring abstinence support and structured hepatic care.',
    tests: 'Comprehensive LFTs, clinical severity scores, imaging',
  },
  {
    id: 'c-6',
    title: 'Autoimmune & Cholestatic Conditions',
    category: 'Viral',
    desc: 'Autoimmune hepatitis (AIH), PBC, and PSC managed with targeted immunological evaluation.',
    tests: 'Autoimmune serology panel, IgG levels, MRCP',
  },
];

const CATEGORY_TABS = [
  { id: 'All', label: 'All Liver Care' },
  { id: 'Metabolic', label: 'Metabolic' },
  { id: 'Cirrhosis', label: 'Cirrhosis' },
  { id: 'Viral', label: 'Viral & Autoimmune' },
  { id: 'Biliary', label: 'Biliary' },
];

const PATHWAY = [
  { step: '01', title: 'Consultation', desc: 'Detailed history of symptoms, reports, medications, and metabolic risks.' },
  { step: '02', title: 'Assessment', desc: 'Focused clinical review to determine liver and portal health status.' },
  { step: '03', title: 'Targeted Testing', desc: 'LFTs, viral panels, imaging, or elastography strictly by indication.' },
  { step: '04', title: 'Clear Staging', desc: 'Plain-language explanation of liver findings and reversibility.' },
  { step: '05', title: 'Follow-Up Plan', desc: 'Evidence-based therapy, lifestyle guidance, and ongoing surveillance.' },
];

export const Hepatology: React.FC<HepatologyProps> = ({ onNavigate }) => {
  const { liverCareConfig, doctorProfile, clinicSchedule, siteSettings } = useCMS();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const hero = liverCareConfig?.hero || initialLiverCareConfig.hero;
  const faqsSection =
    liverCareConfig?.faqsSection ||
    (liverCareConfig as { faqSection?: typeof initialLiverCareConfig.faqsSection })?.faqSection ||
    initialLiverCareConfig.faqsSection;
  const faqsList = (faqsSection?.items || initialLiverCareConfig.faqsSection.items).filter(
    (f: { enabled?: boolean }) => f.enabled !== false
  );

  const phone = clinicSchedule?.phone || siteSettings?.primaryPhone || '+91 172 500 0000';
  const hospital = clinicSchedule?.hospitalName || doctorProfile?.hospital || 'Livasa Hospital';
  const doctorSrc = resolveSafeImageUrl(
    doctorProfile?.photos?.about || doctorProfile?.photos?.hero,
    DOCTOR_PORTRAIT_PRIMARY
  );

  const filteredConditions =
    selectedCategory === 'All'
      ? CONDITIONS
      : CONDITIONS.filter((c) => c.category === selectedCategory);

  return (
    <div className="pt-20 pb-20 bg-[#F7F8F5] text-[#071D25]">
      {/* Sharp Architectural Editorial Header matching Phase 8 Palette */}
      <section className="bg-[#071D25] text-[#F7F8F5] py-16 sm:py-20 relative overflow-hidden grain-overlay">
        <AnimatedGradient tone="dark" showContours={false} />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <SectionLabel tone="dark">Hepatology &amp; Liver Care</SectionLabel>
            <MaskedTextReveal
              as="h1"
              triggerOnScroll={false}
              className="font-heading text-[clamp(2.4rem,5vw,4.1rem)] leading-[1.05] font-bold tracking-[-0.028em]"
            >
              {hero.heading || 'Advanced Liver Care & Hepatology'}
            </MaskedTextReveal>
            <p className="text-[15.5px] sm:text-[17px] text-[#B7E9DC]/85 max-w-[58ch] leading-relaxed">
              {hero.description ||
                `Super-specialty evaluation and management of liver, biliary, and portal conditions led by Dr. Akash Gandotra at ${hospital}, Mohali.`}
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <MagneticButton
                onClick={() => onNavigate('/appointment')}
                className="btn-slide-gold inline-flex items-center gap-2.5 bg-[#C8AD7F] text-[#071D25] font-semibold px-7 py-4 text-[12px] uppercase tracking-[0.14em] group"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Liver Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 editorial-arrow" />
              </MagneticButton>
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="link-underline inline-flex items-center gap-2 text-[13px] font-semibold text-[#B7E9DC] hover:text-[#C8AD7F] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C8AD7F]" />
                <span>{phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <CinematicImageReveal className="aspect-[16/11] border border-[#C8AD7F]/28 bg-[#071D25] overflow-hidden">
              <img
                src={MEDIA.liverAnatomyEditorial}
                alt="Editorial illustration of liver and biliary anatomy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </CinematicImageReveal>
          </div>
        </div>
      </section>

      {/* Symptoms Section */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 py-16 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6">
            <SectionLabel index="01">Clinical Triage</SectionLabel>
            <MaskedTextReveal
              as="h2"
              className="font-heading text-[clamp(2rem,3.6vw,3.1rem)] font-bold tracking-[-0.028em] text-[#071D25] mt-3 leading-[1.08]"
            >
              When to consult a <span className="italic text-[#064E47]">liver specialist.</span>
            </MaskedTextReveal>
          </div>
          <p className="lg:col-span-6 text-[15px] text-[#3B4C51] leading-relaxed max-w-[54ch]">
            Because the liver carries no internal pain receptors, early inflammation is often
            silent. Timely evaluation clarifies abnormal blood tests or imaging before scarring
            advances.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-[#071D25]/14">
          {SYMPTOMS.map((item, idx) => (
            <CinematicReveal key={item.index} delay={0.05 * idx}>
              <div className="py-6 border-b border-[#071D25]/14 space-y-2">
                <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.2em]">
                  <span className="text-[#C8AD7F] tabular-nums">{item.index}</span>
                  <span className="text-[#008F83]">{item.tag}</span>
                </div>
                <h3 className="font-heading text-[23px] font-bold tracking-[-0.028em] text-[#071D25]">{item.title}</h3>
                <p className="text-[13.5px] text-[#45585F] leading-relaxed">{item.desc}</p>
              </div>
            </CinematicReveal>
          ))}
        </div>
      </section>

      {/* Conditions Explorer */}
      <section className="bg-[#071D25] text-[#F7F8F5] py-16 relative overflow-hidden grain-overlay">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 space-y-9 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <SectionLabel tone="dark" index="02">
                Hepatology Spectrum
              </SectionLabel>
              <MaskedTextReveal
                as="h2"
                className="font-heading text-[clamp(2rem,3.6vw,3.1rem)] font-bold tracking-[-0.028em] mt-3 leading-[1.08]"
              >
                Liver conditions <span className="italic text-[#C8AD7F]">we manage.</span>
              </MaskedTextReveal>
            </div>
            <SharedLayoutTabs
              tabs={CATEGORY_TABS}
              activeId={selectedCategory}
              onChange={setSelectedCategory}
              layoutId="hepatology-cat-tab"
              tone="dark"
              ariaLabel="Liver condition categories"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredConditions.map((cond) => (
              <div
                key={cond.id}
                className="bg-[#064E47]/45 border border-[#F7F8F5]/14 p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8AD7F]">
                    {cond.category}
                  </p>
                  <h3 className="font-heading text-[24px] font-bold tracking-[-0.028em] text-[#F7F8F5] leading-snug">
                    {cond.title}
                  </h3>
                  <p className="text-[13.5px] text-[#B7E9DC]/82 leading-relaxed">{cond.desc}</p>
                </div>
                <p className="text-[12px] text-[#B7E9DC]/78 border-t border-[#F7F8F5]/12 pt-3">
                  <span className="text-[#C8AD7F] font-semibold">Evaluation: </span>
                  {cond.tests}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinical Pathway + Doctor Credibility */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 py-16 space-y-14">
        <div className="space-y-8">
          <SectionLabel index="03">Structured Pathway</SectionLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 border-t border-[#071D25]/14 pt-6">
            {PATHWAY.map((item, idx) => (
              <CinematicReveal key={item.step} delay={0.05 * idx} className="space-y-2">
                <p className="text-[11px] font-bold tracking-[0.22em] text-[#C8AD7F] tabular-nums">
                  {item.step}
                </p>
                <h3 className="font-heading text-[22px] font-bold tracking-[-0.028em] text-[#071D25]">{item.title}</h3>
                <p className="text-[13px] text-[#45585F] leading-relaxed">{item.desc}</p>
              </CinematicReveal>
            ))}
          </div>
        </div>

        <ChampagneRule />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-[#071D25]/12 border-t-2 border-t-[#C8AD7F] p-7 sm:p-10">
          <div className="lg:col-span-4">
            <div className="aspect-[4/4.6] bg-[#071D25] overflow-hidden">
              <img
                src={doctorSrc}
                alt={doctorProfile.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
          <div className="lg:col-span-8 space-y-4">
            <SectionLabel index="04">Lead Hepatologist</SectionLabel>
            <h2 className="font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-[-0.028em] text-[#071D25]">
              {doctorProfile.name}
            </h2>
            <p className="text-[14.5px] font-semibold text-[#A68A5C]">
              {doctorProfile.qualifications}
            </p>
            <p className="text-[15px] text-[#3B4C51] leading-[1.78] max-w-[60ch]">
              Trained in super-specialty Hepatology at PGIMER Chandigarh, Dr. Gandotra provides
              evidence-based evaluation for fatty liver, cirrhosis, viral hepatitis, and biliary
              disorders at {hospital}, Sector 71, Mohali.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-[13.5px] text-[#071D25]">
              {[
                'DM Hepatology — PGIMER Chandigarh',
                'Fatty Liver & Cirrhosis Management',
                'Therapeutic ERCP & EUS Specialist',
                `${hospital} — OPD Room No. 20`,
              ].map((line) => (
                <div key={line} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#008F83] shrink-0" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Liver FAQs */}
        {faqsList.length > 0 && (
          <div className="max-w-4xl space-y-6">
            <SectionLabel index="05">Liver Care FAQs</SectionLabel>
            <div className="divide-y divide-[#071D25]/14 border-y border-[#071D25]/14">
              {faqsList.map((faq: { id?: string; question: string; answer: string }, idx: number) => (
                <AnimatedAccordion
                  key={faq.id || idx}
                  isOpen={openFaqIdx === idx}
                  onToggle={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                  tone="light"
                  title={faq.question}
                >
                  <p className="text-[14.5px] text-[#3B4C51] leading-relaxed">{faq.answer}</p>
                </AnimatedAccordion>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
