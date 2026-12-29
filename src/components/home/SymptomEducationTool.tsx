import React, { useState } from 'react';
import { EditorialReveal, SectionLabel } from '../common/MotionPrimitives';
import { Check, ArrowRight, Info } from 'lucide-react';

interface SymptomEducationToolProps {
  onNavigate: (path: string) => void;
}

const SYMPTOMS = [
  { id: 'reflux', label: 'Frequent heartburn or acid reflux', area: 'Gastroenterology', route: '/gastroenterology' },
  { id: 'bloating', label: 'Persistent bloating or indigestion', area: 'Digestive Health', route: '/digestive-health' },
  { id: 'liver', label: 'Fatty liver or elevated LFTs on report', area: 'Hepatology', route: '/hepatology' },
  { id: 'jaundice', label: 'Yellowing of eyes or dark urine', area: 'Urgent Liver / Biliary Review', route: '/ercp-eus' },
  { id: 'swallow', label: 'Difficulty swallowing food', area: 'Upper GI Endoscopy', route: '/endoscopy' },
  { id: 'bowel', label: 'Ongoing change in bowel habits', area: 'Lower GI Evaluation', route: '/conditions' },
  { id: 'pain', label: 'Recurrent upper abdominal pain', area: 'Gastro & Biliary Review', route: '/conditions' },
  { id: 'weight', label: 'Metabolic health & weight concerns', area: 'Weight Management', route: '/appointment' },
];

export const SymptomEducationTool: React.FC<SymptomEducationToolProps> = ({ onNavigate }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const selectedItems = SYMPTOMS.filter((s) => selected.includes(s.id));

  return (
    <section className="py-24 lg:py-28 bg-[#EFECE3]/55 text-[#081C2C] border-y border-[#081C2C]/8">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <EditorialReveal className="lg:col-span-5 space-y-5">
            <SectionLabel>Symptom Awareness Guide</SectionLabel>
            <h2 className="font-serif text-[clamp(1.95rem,3.4vw,2.9rem)] leading-[1.14] font-normal">
              Preparing questions for{' '}
              <span className="italic text-[#007F80]">your consultation.</span>
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#4A5A67]">
              Select any concerns you are experiencing to see which specialist pathway is typically
              most relevant to discuss at your visit.
            </p>
            <p className="text-[12px] text-[#4A5A67]/85 flex items-start gap-2 pt-2">
              <Info className="w-4 h-4 text-[#007F80] mt-0.5 shrink-0" />
              <span>
                This educational checklist does not diagnose medical conditions. For severe pain,
                bleeding, fever, or sudden jaundice, seek prompt in-person care.
              </span>
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SYMPTOMS.map((item) => {
                const active = selected.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-pressed={active}
                    className={`text-left p-4 rounded-2xl border flex items-center gap-3.5 transition-all ${
                      active
                        ? 'bg-[#081C2C] text-[#F7F5EF] border-[#081C2C]'
                        : 'bg-white text-[#081C2C] border-[#081C2C]/10 hover:border-[#007F80]/40'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-[#C6A674] border-[#C6A674] text-[#081C2C]'
                          : 'border-[#081C2C]/25'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                    </span>
                    <span className="text-[13.5px] font-medium leading-snug">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {selectedItems.length > 0 && (
              <div className="rounded-2xl bg-white border border-[#007F80]/25 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#007F80]">
                    Suggested Discussion Areas
                  </p>
                  <p className="text-[14.5px] font-semibold text-[#081C2C] mt-1">
                    {Array.from(new Set(selectedItems.map((s) => s.area))).join(' · ')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/appointment')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#007F80] hover:bg-[#081C2C] text-[#F7F5EF] px-6 py-3 text-[13.5px] font-semibold transition-colors shrink-0"
                >
                  Book OPD Visit
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};
