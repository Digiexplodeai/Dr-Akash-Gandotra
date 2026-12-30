import React, { useState } from 'react';
import {
  Activity,
  ShieldCheck,
  HeartPulse,
  Droplets,
  Layers,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Info,
  Stethoscope,
  Scan,
  Compass,
} from 'lucide-react';

interface LiverClinicalHubVisualProps {
  customImage?: string;
  className?: string;
  onBookClick?: () => void;
}

type ActiveTab = 'staging' | 'anatomy' | 'triage';

export const LiverClinicalHubVisual: React.FC<LiverClinicalHubVisualProps> = ({
  customImage,
  className = '',
  onBookClick,
}) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('staging');
  const [selectedStage, setSelectedStage] = useState<number>(0);

  const stages = [
    {
      code: 'F0 - F1',
      title: 'Normal to Mild Fibrosis',
      range: '< 7.0 kPa',
      cap: '< 238 dB/m',
      status: 'Optimal / Early Reversible',
      statusColor: 'text-[#10B981] bg-[#10B981]/15 border-[#10B981]/30',
      description: 'Normal cellular parenchyma or minimal perivenular collagen deposition. Completely reversible with cardiometabolic optimization.',
      action: 'Lifestyle & annual surveillance',
    },
    {
      code: 'F2',
      title: 'Moderate Fibrosis',
      range: '7.0 – 9.5 kPa',
      cap: '238 – 259 dB/m',
      status: 'Moderate Fibrotic Strain',
      statusColor: 'text-[#C6A674] bg-[#C6A674]/15 border-[#C6A674]/30',
      description: 'Fibrous septa extending beyond portal areas without lobular architectural disruption. High potential for histological regression.',
      action: 'Targeted pharmacological therapy',
    },
    {
      code: 'F3',
      title: 'Severe / Bridging Fibrosis',
      range: '9.5 – 12.5 kPa',
      cap: '260 – 290 dB/m',
      status: 'Advanced Pre-Cirrhotic',
      statusColor: 'text-[#F59E0B] bg-[#F59E0B]/15 border-[#F59E0B]/30',
      description: 'Prominent bridging fibrosis disrupting hepatic vascular flow. Requires aggressive etiology suppression to prevent cirrhosis.',
      action: 'Specialist hepatology protocol',
    },
    {
      code: 'F4',
      title: 'Liver Cirrhosis',
      range: '> 12.5 kPa',
      cap: '> 290 dB/m',
      status: 'Compensated / Advanced',
      statusColor: 'text-[#EF4444] bg-[#EF4444]/15 border-[#EF4444]/30',
      description: 'Diffuse nodular regeneration with portal hypertension risk. Active clinical management halts decompensation and bleeding.',
      action: 'EVL variceal surveillance & care',
    },
  ];

  return (
    <div className={`relative w-full max-w-[620px] mx-auto ${className}`}>
      {/* Soft atmospheric depth aura */}
      <div className="absolute -inset-1 bg-gradient-to-tr from-[#007F80]/25 via-[#007F80]/15 to-[#C6A674]/15 rounded-[32px] blur-2xl pointer-events-none opacity-80" />

      {/* Main Clinical Stage Container */}
      <div className="relative rounded-[28px] bg-gradient-to-b from-[#062D26]/95 via-[#04241E]/95 to-[#031A15]/95 border border-[#007F80]/40 p-5 sm:p-7 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] overflow-hidden">
        {/* Subtle grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #B9E5DF 1px, transparent 0)`,
            backgroundSize: '24px 24px',
          }}
        />

        {/* Top Header Row: Clinical Unit & Protocol Badges */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
            </span>
            <div>
              <span className="text-xs font-bold text-white tracking-wide block">
                Hepatology Clinical Intelligence Hub
              </span>
              <span className="text-[10px] text-[#A3C7BD] font-mono">
                Livasa Hospital Mohali • PGIMER Protocols
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#007F80]/20 border border-[#007F80]/40 text-[#C6A674] text-[10px] font-mono font-semibold">
            <Sparkles className="w-3 h-3" />
            <span>Point-of-Care Staging</span>
          </div>
        </div>

        {/* Navigation Selector Tabs */}
        <div className="relative z-10 grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#031612]/80 border border-white/[0.06] mb-5">
          <button
            type="button"
            onClick={() => setActiveTab('staging')}
            className={`py-2 px-2.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'staging'
                ? 'bg-gradient-to-r from-[#C6A674] to-[#E2B768] text-[#081C2C] shadow-md shadow-[#C6A674]/20'
                : 'text-[#D2E2DC]/75 hover:text-white hover:bg-white/[0.04]'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span className="truncate">FibroScan® Staging</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('anatomy')}
            className={`py-2 px-2.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'anatomy'
                ? 'bg-gradient-to-r from-[#C6A674] to-[#E2B768] text-[#081C2C] shadow-md shadow-[#C6A674]/20'
                : 'text-[#D2E2DC]/75 hover:text-white hover:bg-white/[0.04]'
            }`}
          >
            <Scan className="w-3.5 h-3.5" />
            <span className="truncate">Vascular & Anatomy</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('triage')}
            className={`py-2 px-2.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'triage'
                ? 'bg-gradient-to-r from-[#C6A674] to-[#E2B768] text-[#081C2C] shadow-md shadow-[#C6A674]/20'
                : 'text-[#D2E2DC]/75 hover:text-white hover:bg-white/[0.04]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span className="truncate">Clinical Triage</span>
          </button>
        </div>

        {/* TAB 1: FIBROSCAN & LIVER STIFFNESS STAGING */}
        {activeTab === 'staging' && (
          <div className="relative z-10 space-y-4 animate-in fade-in duration-300">
            {/* Live Parameter Meters */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-[#007F80]/30">
                <div className="flex items-center justify-between text-xs text-[#A3C7BD] mb-1">
                  <span>Liver Stiffness (E)</span>
                  <span className="text-[10px] font-mono text-[#C6A674]">Elastography</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-mono font-extrabold text-white">
                    {stages[selectedStage].range.split(' ')[0]}
                  </span>
                  <span className="text-xs font-mono text-[#C6A674]">
                    {stages[selectedStage].range.includes('–') ? stages[selectedStage].range : 'kPa'}
                  </span>
                </div>
                <p className="text-[10px] text-[#A3C7BD]/80 mt-1">
                  Diagnostic range for {stages[selectedStage].code}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-[#007F80]/30">
                <div className="flex items-center justify-between text-xs text-[#A3C7BD] mb-1">
                  <span>Steatosis (CAP)</span>
                  <span className="text-[10px] font-mono text-[#10B981]">Fat Content</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-mono font-extrabold text-white">
                    {stages[selectedStage].cap.split(' ')[0]}
                  </span>
                  <span className="text-xs font-mono text-[#10B981]">dB/m</span>
                </div>
                <p className="text-[10px] text-[#A3C7BD]/80 mt-1">
                  Controlled Attenuation Parameter
                </p>
              </div>
            </div>

            {/* Interactive Stage Selector Tabs */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#D2E2DC]/80 font-medium">
                  Select Fibrosis Stage to Inspect Protocol:
                </span>
                <span className="text-[11px] font-mono text-[#C6A674]">
                  Stage {selectedStage + 1} of 4
                </span>
              </div>

              <div className="grid grid-cols-4 gap-1.5">
                {stages.map((stage, idx) => {
                  const isSelected = selectedStage === idx;
                  return (
                    <button
                      key={stage.code}
                      type="button"
                      onClick={() => setSelectedStage(idx)}
                      className={`py-2 px-1.5 rounded-xl text-center border transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-[#007F80]/30 border-[#C6A674] shadow-lg shadow-[#007F80]/20 scale-[1.02]'
                          : 'bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.06]'
                      }`}
                    >
                      <span
                        className={`block text-[11px] font-bold font-mono ${
                          isSelected ? 'text-[#C6A674]' : 'text-white/80'
                        }`}
                      >
                        {stage.code}
                      </span>
                      <span className="block text-[9px] text-[#A3C7BD] truncate">
                        {stage.range}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Stage Detail Dossier */}
            <div className="p-4 rounded-2xl bg-[#041D18]/90 border border-[#007F80]/40 space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C6A674]" />
                  <span>{stages[selectedStage].title}</span>
                </h4>
                <span
                  className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${stages[selectedStage].statusColor}`}
                >
                  {stages[selectedStage].status}
                </span>
              </div>

              <p className="text-xs text-[#D2E2DC]/85 leading-relaxed">
                {stages[selectedStage].description}
              </p>

              <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-xs">
                <span className="text-[#A3C7BD] text-[11px]">
                  Dr. Gandotra Clinical Approach:
                </span>
                <span className="text-[#C6A674] font-semibold text-[11px] flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                  {stages[selectedStage].action}
                </span>
              </div>
            </div>

            {/* Micro Advantage Strip */}
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center gap-2.5 text-xs text-[#A3C7BD]">
              <Info className="w-4 h-4 text-[#C6A674] shrink-0" />
              <span className="text-[11px] leading-tight">
                Painless 5-minute FibroScan® at Livasa Hospital avoids needle biopsy for over 90% of patients.
              </span>
            </div>
          </div>
        )}

        {/* TAB 2: VASCULAR & HEPATIC ANATOMY DIAGRAM */}
        {activeTab === 'anatomy' && (
          <div className="relative z-10 space-y-4 animate-in fade-in duration-300">
            {customImage ? (
              <div className="relative w-full h-[280px] rounded-2xl overflow-hidden border border-[#007F80]/30">
                <img
                  src={customImage}
                  alt="Liver Anatomy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            ) : (
              <div className="relative w-full aspect-[16/10] max-w-[480px] mx-auto flex items-center justify-center">
                {/* SVG Anatomical Diagram */}
                <svg
                  viewBox="0 0 500 360"
                  className="w-full h-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.6)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="rightLobeGrad2" x1="120" y1="60" x2="380" y2="300" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#A84C3C" />
                      <stop offset="50%" stopColor="#7B2B20" />
                      <stop offset="100%" stopColor="#4A150D" />
                    </linearGradient>

                    <linearGradient id="leftLobeGrad2" x1="280" y1="70" x2="440" y2="230" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#B85545" />
                      <stop offset="60%" stopColor="#822E22" />
                      <stop offset="100%" stopColor="#53160E" />
                    </linearGradient>

                    <linearGradient id="gallbladderGrad2" x1="240" y1="210" x2="270" y2="280" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#34D399" />
                      <stop offset="50%" stopColor="#059669" />
                      <stop offset="100%" stopColor="#064E3B" />
                    </linearGradient>

                    <linearGradient id="portalVeinGrad2" x1="230" y1="230" x2="270" y2="330" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#60A5FA" />
                      <stop offset="100%" stopColor="#1E40AF" />
                    </linearGradient>

                    <linearGradient id="arteryGrad2" x1="260" y1="240" x2="290" y2="320" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#F87171" />
                      <stop offset="100%" stopColor="#991B1B" />
                    </linearGradient>

                    <filter id="hubGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Diaphragmatic Contour Background */}
                  <path
                    d="M 60 70 Q 250 20 440 60"
                    stroke="#007F80"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    opacity="0.3"
                  />

                  {/* Portal Vein Trunk */}
                  <path
                    d="M 245 320 C 245 280 250 250 255 230"
                    stroke="url(#portalVeinGrad2)"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />

                  {/* Hepatic Artery Proper */}
                  <path
                    d="M 270 320 C 270 285 265 260 262 235"
                    stroke="url(#arteryGrad2)"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />

                  {/* Main Right Hepatic Lobe */}
                  <path
                    d="M 120 120 C 130 65 240 50 300 70 C 310 75 320 85 325 100 C 335 130 330 180 320 220 C 310 250 280 270 230 280 C 160 290 80 250 75 190 C 70 140 90 125 120 120 Z"
                    fill="url(#rightLobeGrad2)"
                    stroke="#C6A674"
                    strokeWidth="1.5"
                    strokeOpacity="0.4"
                  />

                  {/* Left Hepatic Lobe */}
                  <path
                    d="M 305 70 C 350 75 420 100 435 140 C 445 170 420 200 370 220 C 330 235 315 220 310 180 C 305 140 300 90 305 70 Z"
                    fill="url(#leftLobeGrad2)"
                    stroke="#10B981"
                    strokeWidth="1.5"
                    strokeOpacity="0.4"
                  />

                  {/* Gallbladder Fundus & Body */}
                  <path
                    d="M 235 240 C 235 225 255 225 255 240 C 255 265 260 290 250 300 C 240 305 230 285 235 240 Z"
                    fill="url(#gallbladderGrad2)"
                    stroke="#34D399"
                    strokeWidth="1.5"
                  />

                  {/* Falciform Ligament Line */}
                  <path
                    d="M 305 70 C 308 120 312 170 315 225"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeDasharray="2 3"
                    opacity="0.5"
                  />

                  {/* Key Anatomical Target Points with Optical Lines */}
                  {/* Point 1: Right Lobe Mass */}
                  <circle cx="160" cy="170" r="5" fill="#C6A674" filter="url(#hubGlow)" />
                  <circle cx="160" cy="170" r="2" fill="#FFFFFF" />

                  {/* Point 2: Left Lobe */}
                  <circle cx="370" cy="150" r="5" fill="#10B981" filter="url(#hubGlow)" />
                  <circle cx="370" cy="150" r="2" fill="#FFFFFF" />

                  {/* Point 3: Porta Hepatis / Portal Vein */}
                  <circle cx="255" cy="270" r="5" fill="#60A5FA" filter="url(#hubGlow)" />
                  <circle cx="255" cy="270" r="2" fill="#FFFFFF" />

                  {/* Point 4: Gallbladder & Biliary Confluence */}
                  <circle cx="245" cy="290" r="4.5" fill="#34D399" filter="url(#hubGlow)" />
                  <circle cx="245" cy="290" r="1.5" fill="#FFFFFF" />
                </svg>

                {/* Overlaid Medical Annotation Tags */}
                <div className="absolute top-2 left-1 bg-[#04241E]/95 border border-[#C6A674]/50 px-2.5 py-1 rounded-lg shadow-lg backdrop-blur-sm">
                  <p className="text-[10px] font-bold text-[#C6A674] uppercase font-mono">
                    Right Hepatic Lobe
                  </p>
                  <p className="text-[9px] text-[#D2E2DC]/80">Primary metabolic & detox mass</p>
                </div>

                <div className="absolute top-2 right-1 bg-[#04241E]/95 border border-[#10B981]/50 px-2.5 py-1 rounded-lg shadow-lg backdrop-blur-sm text-right">
                  <p className="text-[10px] font-bold text-[#10B981] uppercase font-mono">
                    Left Hepatic Lobe
                  </p>
                  <p className="text-[9px] text-[#D2E2DC]/80">Subsegmental arterial flow</p>
                </div>

                <div className="absolute bottom-2 left-1 bg-[#04241E]/95 border border-[#34D399]/50 px-2.5 py-1 rounded-lg shadow-lg backdrop-blur-sm">
                  <p className="text-[10px] font-bold text-[#34D399] uppercase font-mono">
                    Biliary Tree / ERCP Access
                  </p>
                  <p className="text-[9px] text-[#D2E2DC]/80">Common bile duct drainage</p>
                </div>

                <div className="absolute bottom-2 right-1 bg-[#04241E]/95 border border-[#60A5FA]/50 px-2.5 py-1 rounded-lg shadow-lg backdrop-blur-sm text-right">
                  <p className="text-[10px] font-bold text-[#60A5FA] uppercase font-mono">
                    Portal Venous System
                  </p>
                  <p className="text-[9px] text-[#D2E2DC]/80">Cirrhosis pressure surveillance</p>
                </div>
              </div>
            )}

            {/* Micro Callout for Endoscopy Integration */}
            <div className="p-3 rounded-2xl bg-[#041D18]/90 border border-[#007F80]/40 flex items-start gap-2.5">
              <Layers className="w-4 h-4 text-[#C6A674] shrink-0 mt-0.5" />
              <p className="text-[11px] text-[#D2E2DC]/85 leading-relaxed">
                <strong className="text-white font-semibold">Endoscopy & ERCP Dual Capability:</strong> As a DM Hepatologist and Advanced Endoscopist, Dr. Gandotra personally performs EVL variceal banding and biliary ERCP stenting.
              </p>
            </div>
          </div>
        )}

        {/* TAB 3: CLINICAL TRIAGE & WHEN TO CONSULT */}
        {activeTab === 'triage' && (
          <div className="relative z-10 space-y-3.5 animate-in fade-in duration-300">
            <div className="text-xs text-[#D2E2DC]/85">
              <span className="text-[#C6A674] font-bold">Clinical Guidance:</span> The liver lacks sensory nerves in its parenchyma. Consult Dr. Gandotra if you note any of these triggers:
            </div>

            <div className="space-y-2">
              {[
                {
                  title: 'Incidental Elevated LFTs (ALT / AST > 2x)',
                  detail: 'Often picked up on routine executive checkups; indicates active hepatocellular strain.',
                  severity: 'Requires Serology & FibroScan',
                  color: 'text-[#C6A674] bg-[#C6A674]/10 border-[#C6A674]/30',
                },
                {
                  title: 'Grade 1–2 Fatty Liver on Ultrasound',
                  detail: 'Early steatosis easily regresses if staged before progressive fibrosis develops.',
                  severity: 'Reversible Window',
                  color: 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30',
                },
                {
                  title: 'Scleral Jaundice or Dark Tea Urine',
                  detail: 'Direct clinical indicator of impaired bilirubin clearance or ductal obstruction.',
                  severity: 'Urgent Evaluation',
                  color: 'text-[#EF4444] bg-[#EF4444]/10 border-[#EF4444]/30',
                },
                {
                  title: 'Known Hepatitis B / C or Heavy Alcohol Use',
                  detail: 'Periodic surveillance halts progression to cirrhosis and identifies early lesions.',
                  severity: 'Specialist Protocol',
                  color: 'text-[#60A5FA] bg-[#60A5FA]/10 border-[#60A5FA]/30',
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-start justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-white">{item.title}</p>
                    <p className="text-[11px] text-[#A3C7BD] leading-snug">{item.detail}</p>
                  </div>
                  <span
                    className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded-md border shrink-0 ${item.color}`}
                  >
                    {item.severity}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onBookClick}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#C6A674] to-[#E2B768] hover:from-[#c4923e] hover:to-[#C6A674] text-[#042A24] font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Schedule Liver Health Evaluation at Livasa Hospital</span>
              </button>
            </div>
          </div>
        )}

        {/* Bottom Specialist Credentials Footer Bar */}
        <div className="relative z-10 pt-4 mt-5 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-[#A3C7BD]">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span>DM Hepatology • PGIMER Chandigarh</span>
          </div>
          <span className="font-mono text-[#C6A674] text-[10px]">
            OPD Block, Room No. 20 • Sector 71, Mohali
          </span>
        </div>
      </div>
    </div>
  );
};
