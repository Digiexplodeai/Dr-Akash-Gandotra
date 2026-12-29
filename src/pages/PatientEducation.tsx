import React from 'react';
import { SymptomEducationTool } from '../components/home/SymptomEducationTool';
import { InteractiveOrganExplorer } from '../components/home/InteractiveOrganExplorer';
import { BookOpen, HelpCircle, ShieldAlert, Sparkles } from 'lucide-react';

interface PatientEducationProps {
  onNavigate: (path: string) => void;
}

export const PatientEducation: React.FC<PatientEducationProps> = ({ onNavigate }) => {
  return (
    <div className="pt-24 pb-20 bg-[#F7F8F5]">
      {/* Header */}
      <div className="bg-[#071D25] text-[#F7F8F5] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#008F83]/20 border border-[#008F83]/40 text-[#C8AD7F] text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            Patient Education Center
          </div>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
            Understanding Your Digestive Health
          </h1>
          <p className="text-base sm:text-lg text-[#B7E9DC]/80 leading-relaxed font-normal">
            Interactive anatomical explorers, non-diagnostic symptom education, and clinical guidelines.
          </p>
        </div>
      </div>

      <div className="space-y-12">
        {/* Symptom tool */}
        <SymptomEducationTool onNavigate={onNavigate} />

        {/* Organ explorer */}
        <InteractiveOrganExplorer onNavigate={onNavigate} />
      </div>
    </div>
  );
};
