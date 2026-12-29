import React from 'react';
import { Activity, ShieldCheck, HeartPulse, Droplets } from 'lucide-react';

interface AnatomicalLiverVisualProps {
  customImage?: string;
  className?: string;
}

export const AnatomicalLiverVisual: React.FC<AnatomicalLiverVisualProps> = ({
  customImage,
  className = '',
}) => {
  return (
    <div className={`relative w-full max-w-[560px] mx-auto ${className}`}>
      {/* Background soft ambient radial aura */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#007F80]/15 via-[#007F80]/10 to-[#C6A674]/08 rounded-3xl blur-2xl pointer-events-none" />

      {/* Main Medical Stage Container */}
      <div className="relative rounded-3xl bg-[#032B25]/80 border border-[#007F80]/30 p-6 sm:p-8 backdrop-blur-md shadow-2xl overflow-hidden">
        {/* Subtle decorative grid overlay */}
        <div 
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #FFFFFF 1px, transparent 0)`,
            backgroundSize: '24px 24px'
          }}
        />

        {/* Top Badge: Clinical Specialty Tag */}
        <div className="flex items-center justify-between border-b border-[#007F80]/20 pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
            <span className="text-[11px] font-mono tracking-widest text-[#93C5BD] uppercase">
              Hepatobiliary Anatomy & Circulation
            </span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#007F80]/20 text-[#C6A674] border border-[#007F80]/30 font-medium">
            PGIMER Protocol
          </span>
        </div>

        {/* Visual Content: Custom Image OR High-Definition Medical Anatomical Illustration */}
        <div className="relative flex items-center justify-center min-h-[300px] sm:min-h-[340px]">
          {customImage ? (
            <div className="relative w-full h-[320px] rounded-2xl overflow-hidden border border-[#007F80]/30">
              <img
                src={customImage}
                alt="Liver Anatomy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          ) : (
            <div className="relative w-full max-w-[440px] aspect-[4/3] flex items-center justify-center">
              {/* Anatomical SVG Diagram */}
              <svg
                viewBox="0 0 500 380"
                className="w-full h-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.5)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Gradients for hepatic lobes */}
                  <linearGradient id="rightLobeGrad" x1="120" y1="60" x2="380" y2="300" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#9C4435" />
                    <stop offset="50%" stopColor="#7B2B20" />
                    <stop offset="100%" stopColor="#53160E" />
                  </linearGradient>

                  <linearGradient id="leftLobeGrad" x1="280" y1="70" x2="440" y2="230" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A84C3C" />
                    <stop offset="60%" stopColor="#822E22" />
                    <stop offset="100%" stopColor="#5D1910" />
                  </linearGradient>

                  <linearGradient id="gallbladderGrad" x1="240" y1="210" x2="270" y2="280" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2E9E68" />
                    <stop offset="50%" stopColor="#1C7449" />
                    <stop offset="100%" stopColor="#0E4A2C" />
                  </linearGradient>

                  <linearGradient id="portalVeinGrad" x1="230" y1="230" x2="270" y2="330" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#4A80D4" />
                    <stop offset="100%" stopColor="#204A8E" />
                  </linearGradient>

                  <linearGradient id="hepaticArteryGrad" x1="260" y1="240" x2="290" y2="320" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#E24C4C" />
                    <stop offset="100%" stopColor="#9E1B1B" />
                  </linearGradient>

                  <linearGradient id="bileDuctGrad" x1="250" y1="220" x2="270" y2="310" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#84CC16" />
                    <stop offset="100%" stopColor="#4D7C0F" />
                  </linearGradient>

                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Inferior Vena Cava (Posterior) */}
                <path
                  d="M245 40 Q252 80 254 130 Q255 170 250 210 L275 210 Q278 160 276 110 Q274 70 268 40 Z"
                  fill="#366099"
                  opacity="0.8"
                />

                {/* Main Right Hepatic Lobe */}
                <path
                  d="M140 100 C80 130 50 180 60 230 C70 280 120 305 180 300 C230 295 260 270 270 230 C275 190 260 140 230 100 C195 65 165 80 140 100 Z"
                  fill="url(#rightLobeGrad)"
                  stroke="#BA6353"
                  strokeWidth="1.5"
                  strokeOpacity="0.4"
                />

                {/* Falciform Ligament Line */}
                <path
                  d="M230 85 Q245 150 250 220"
                  stroke="#E8C5BD"
                  strokeWidth="2.5"
                  strokeDasharray="4 2"
                  opacity="0.6"
                />

                {/* Left Hepatic Lobe */}
                <path
                  d="M235 90 C265 75 330 80 390 115 C440 145 455 180 430 210 C405 235 340 230 280 225 C255 220 240 180 235 90 Z"
                  fill="url(#leftLobeGrad)"
                  stroke="#C46E5F"
                  strokeWidth="1.5"
                  strokeOpacity="0.4"
                />

                {/* Anatomical Contours & Shading Highlights */}
                <path
                  d="M90 200 Q120 150 170 120"
                  stroke="#F3A698"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.3"
                />
                <path
                  d="M280 120 Q340 130 380 150"
                  stroke="#F3A698"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.25"
                />

                {/* Gallbladder (Inferior to right lobe) */}
                <path
                  d="M225 240 C215 255 210 275 220 290 C230 305 250 305 260 295 C270 285 265 265 250 245 Z"
                  fill="url(#gallbladderGrad)"
                  stroke="#4ADE80"
                  strokeWidth="1.2"
                  strokeOpacity="0.6"
                />

                {/* Hepatic Portal Vein (Blue) */}
                <path
                  d="M235 245 Q225 285 220 335 L238 338 Q245 295 255 260 Z"
                  fill="url(#portalVeinGrad)"
                  stroke="#60A5FA"
                  strokeWidth="1"
                  strokeOpacity="0.7"
                />

                {/* Hepatic Artery (Red) */}
                <path
                  d="M255 245 Q265 285 270 335 L282 332 Q278 290 268 255 Z"
                  fill="url(#hepaticArteryGrad)"
                  stroke="#F87171"
                  strokeWidth="1"
                  strokeOpacity="0.7"
                />

                {/* Common Bile Duct (Green) */}
                <path
                  d="M245 250 Q252 290 250 335 L258 335 Q260 295 255 255 Z"
                  fill="url(#bileDuctGrad)"
                  stroke="#A3E635"
                  strokeWidth="1"
                  strokeOpacity="0.7"
                />

                {/* Diagnostic Overlay Lines & Pinpoints */}
                {/* Right Lobe Indicator */}
                <circle cx="150" cy="180" r="4.5" fill="#C6A674" filter="url(#glow)" />
                <circle cx="150" cy="180" r="1.5" fill="#FFFFFF" />
                <path d="M150 180 L110 140 L45 140" stroke="#C6A674" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" />

                {/* Left Lobe Indicator */}
                <circle cx="340" cy="160" r="4.5" fill="#10B981" filter="url(#glow)" />
                <circle cx="340" cy="160" r="1.5" fill="#FFFFFF" />
                <path d="M340 160 L380 120 L455 120" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" />

                {/* Porta Hepatis (Triad) Indicator */}
                <circle cx="250" cy="270" r="5" fill="#38BDF8" filter="url(#glow)" />
                <circle cx="250" cy="270" r="2" fill="#FFFFFF" />
                <path d="M250 270 L300 310 L445 310" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" />

                {/* Gallbladder Indicator */}
                <circle cx="240" cy="290" r="4" fill="#4ADE80" filter="url(#glow)" />
                <circle cx="240" cy="290" r="1.5" fill="#FFFFFF" />
                <path d="M240 290 L180 340 L70 340" stroke="#4ADE80" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" />
              </svg>

              {/* HTML Callout Overlays placed optically around the container */}
              {/* Callout 1: Right Hepatic Lobe */}
              <div className="absolute top-4 left-0 sm:left-2 bg-[#042A24]/90 border border-[#C6A674]/40 backdrop-blur-md px-2.5 py-1.5 rounded-lg shadow-lg">
                <p className="text-[10px] font-bold text-[#C6A674] uppercase tracking-wide">Right Hepatic Lobe</p>
                <p className="text-[9px] text-[#B9E5DF]/80">Primary metabolic & detox mass</p>
              </div>

              {/* Callout 2: Left Lobe & Segments */}
              <div className="absolute top-2 right-0 sm:right-2 bg-[#042A24]/90 border border-[#10B981]/40 backdrop-blur-md px-2.5 py-1.5 rounded-lg shadow-lg text-right">
                <p className="text-[10px] font-bold text-[#10B981] uppercase tracking-wide">Left Lobe (Segments II & III)</p>
                <p className="text-[9px] text-[#B9E5DF]/80">Subsegmental arterial supply</p>
              </div>

              {/* Callout 3: Gallbladder & Ducts */}
              <div className="absolute bottom-2 left-0 sm:left-2 bg-[#042A24]/90 border border-[#4ADE80]/40 backdrop-blur-md px-2.5 py-1.5 rounded-lg shadow-lg">
                <p className="text-[10px] font-bold text-[#4ADE80] uppercase tracking-wide">Biliary Tree & Gallbladder</p>
                <p className="text-[9px] text-[#B9E5DF]/80">ERCP stone/stricture access</p>
              </div>

              {/* Callout 4: Porta Hepatis / Inflow */}
              <div className="absolute bottom-4 right-0 sm:right-2 bg-[#042A24]/90 border border-[#38BDF8]/40 backdrop-blur-md px-2.5 py-1.5 rounded-lg shadow-lg text-right">
                <p className="text-[10px] font-bold text-[#38BDF8] uppercase tracking-wide">Portal Venous System</p>
                <p className="text-[9px] text-[#B9E5DF]/80">Cirrhosis pressure surveillance</p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Educational Strip: 3 Clinical Pillars */}
        <div className="grid grid-cols-3 gap-2 pt-5 mt-4 border-t border-[#007F80]/20 text-center">
          <div className="p-2.5 rounded-xl bg-[#083830]/70 border border-[#007F80]/20">
            <div className="flex items-center justify-center gap-1 text-[#C6A674] mb-1">
              <Activity className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold">FibroScan®</span>
            </div>
            <p className="text-[9px] text-[#C2D8D1]">Stiffness & Steatosis</p>
          </div>

          <div className="p-2.5 rounded-xl bg-[#083830]/70 border border-[#007F80]/20">
            <div className="flex items-center justify-center gap-1 text-[#10B981] mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold">Hemodynamics</span>
            </div>
            <p className="text-[9px] text-[#C2D8D1]">Portal Flow Doppler</p>
          </div>

          <div className="p-2.5 rounded-xl bg-[#083830]/70 border border-[#007F80]/20">
            <div className="flex items-center justify-center gap-1 text-[#38BDF8] mb-1">
              <Droplets className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold">Biliary Tree</span>
            </div>
            <p className="text-[9px] text-[#C2D8D1]">MRCP & ERCP Staging</p>
          </div>
        </div>
      </div>
    </div>
  );
};
