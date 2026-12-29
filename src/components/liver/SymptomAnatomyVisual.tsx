import React from 'react';
import { AlertCircle, Eye, ShieldAlert, Sparkles } from 'lucide-react';

interface SymptomAnatomyVisualProps {
  customImage?: string;
  className?: string;
}

export const SymptomAnatomyVisual: React.FC<SymptomAnatomyVisualProps> = ({
  customImage,
  className = '',
}) => {
  return (
    <div className={`relative w-full max-w-[500px] mx-auto ${className}`}>
      {/* Glow highlight */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#007F80]/15 to-[#C6A674]/10 rounded-3xl blur-xl pointer-events-none" />

      <div className="relative rounded-3xl bg-white border border-[#E2D9C8] p-6 sm:p-7 shadow-xl overflow-hidden">
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-[#EFE9DF] pb-3.5 mb-5">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#C25E40]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#043A32]">
              Diagnostic Anatomy Insight
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#7C8B85] bg-[#F7F4EE] px-2.5 py-1 rounded-full border border-[#E2D9C8]">
            Right Upper Quadrant (RUQ)
          </span>
        </div>

        {/* Custom Image or Anatomical Quadrant SVG */}
        <div className="relative flex items-center justify-center min-h-[260px] py-2">
          {customImage ? (
            <div className="relative w-full h-[260px] rounded-2xl overflow-hidden border border-[#E2D9C8]">
              <img
                src={customImage}
                alt="Liver Quadrant Anatomy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="relative w-full aspect-[5/4] max-w-[380px]">
              <svg
                viewBox="0 0 400 320"
                className="w-full h-full drop-shadow-md"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Torso Contour Silhouette */}
                <path
                  d="M100 40 C140 30 260 30 300 40 C320 70 330 140 325 210 C320 280 280 310 200 310 C120 310 80 280 75 210 C70 140 80 70 100 40 Z"
                  fill="#F7F5EF"
                  stroke="#D8CFBF"
                  strokeWidth="2"
                />

                {/* Rib Cage Contours */}
                <path d="M120 90 Q200 130 280 90" stroke="#E2D9C8" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M110 120 Q200 160 290 120" stroke="#E2D9C8" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M105 150 Q200 190 295 150" stroke="#E2D9C8" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M115 180 Q200 215 285 180" stroke="#E2D9C8" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M130 210 Q200 235 270 210" stroke="#E2D9C8" strokeWidth="2.5" strokeLinecap="round" />

                {/* Subcostal Margin Arch */}
                <path
                  d="M140 220 C180 180 220 180 260 220"
                  stroke="#007F80"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  opacity="0.7"
                />

                {/* Liver Position in RUQ (Right Hypochondrium) */}
                <path
                  d="M130 110 C180 90 250 100 270 130 C275 160 260 185 240 195 C200 215 150 200 130 180 C110 160 115 130 130 110 Z"
                  fill="#993B2C"
                  fillOpacity="0.85"
                  stroke="#7A281B"
                  strokeWidth="2"
                />

                {/* Glisson Capsule Margin (Sensitive to stretch) */}
                <path
                  d="M126 106 C178 86 254 96 274 126 C279 158 264 189 242 200 C202 220 148 204 126 184 C104 164 110 128 126 106 Z"
                  stroke="#C6A674"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                />

                {/* Sclera & Systemic Marker 1: Jaundice */}
                <g transform="translate(290, 70)">
                  <circle cx="0" cy="0" r="16" fill="#FFFBEB" stroke="#C6A674" strokeWidth="2" />
                  <circle cx="0" cy="0" r="7" fill="#F59E0B" />
                  <circle cx="0" cy="0" r="3" fill="#1F2937" />
                </g>
                <path d="M290 86 L290 120 L270 135" stroke="#C6A674" strokeWidth="1.5" strokeDasharray="2 2" />

                {/* Marker 2: RUQ Fullness / Glisson Stretch */}
                <g transform="translate(110, 160)">
                  <circle cx="0" cy="0" r="14" fill="#FEF2F2" stroke="#EF4444" strokeWidth="2" />
                  <circle cx="0" cy="0" r="5" fill="#EF4444" className="animate-ping opacity-75" />
                  <circle cx="0" cy="0" r="4" fill="#B91C1C" />
                </g>
                <path d="M124 160 L145 165" stroke="#EF4444" strokeWidth="1.5" />

                {/* Marker 3: Portal Vein & Ascites Area */}
                <g transform="translate(200, 240)">
                  <circle cx="0" cy="0" r="14" fill="#F0FDF4" stroke="#007F80" strokeWidth="2" />
                  <circle cx="0" cy="0" r="4" fill="#007F80" />
                </g>
                <path d="M200 226 L200 200" stroke="#007F80" strokeWidth="1.5" />
              </svg>

              {/* Callout Overlays */}
              <div className="absolute top-2 right-2 bg-white/95 border border-[#C6A674] rounded-lg px-2.5 py-1 text-right shadow-md">
                <span className="text-[10px] font-bold text-[#B45309] block">Scleral Icterus</span>
                <span className="text-[9px] text-[#556B64]">Bilirubin &gt; 2.5–3.0 mg/dL</span>
              </div>

              <div className="absolute top-24 left-1 bg-white/95 border border-[#EF4444]/60 rounded-lg px-2.5 py-1 shadow-md">
                <span className="text-[10px] font-bold text-[#DC2626] block">Capsular Stretch</span>
                <span className="text-[9px] text-[#556B64]">Dull ache under right ribs</span>
              </div>

              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white/95 border border-[#007F80]/60 rounded-lg px-3 py-1 text-center shadow-md whitespace-nowrap">
                <span className="text-[10px] font-bold text-[#043A32] block">Splanchnic Fluid Stasis</span>
                <span className="text-[9px] text-[#556B64]">Portal hypertension & ascites</span>
              </div>
            </div>
          )}
        </div>

        {/* Clinical Note Box */}
        <div className="mt-4 rounded-2xl bg-[#043A32]/05 border border-[#043A32]/10 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#C25E40] shrink-0 mt-0.5" />
            <div className="text-xs text-[#2A4740] leading-relaxed">
              <span className="font-semibold text-[#043A32] block mb-0.5">
                Why Liver Disease Stays Silent:
              </span>
              The liver parenchyma lacks sensory pain receptors. Pain is only perceived when 
              the liver swells against its outer capsule (Glisson’s capsule) or when portal pressure causes fluid buildup. 
              Routine specialist biochemical evaluation is essential for early diagnosis.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
