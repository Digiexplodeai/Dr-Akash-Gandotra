import React, { useEffect, useRef, useState } from 'react';
import { Eye, Layers, Sparkles, Sliders, CheckCircle2, Shield } from 'lucide-react';

interface EndoscopyTunnelSceneProps {
  className?: string;
}

export const EndoscopyTunnelScene: React.FC<EndoscopyTunnelSceneProps> = ({
  className = "w-full h-[400px]"
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imagingMode, setImagingMode] = useState<'HD_WHITE' | 'NBI_VASCULAR'>('HD_WHITE');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [activeCheckpoint, setActiveCheckpoint] = useState<number>(0);

  const checkpoints = [
    { title: "Esophageal-Gastric Junction (Z-Line)", note: "Assessment for reflux esophagitis & mucosal integrity." },
    { title: "Gastric Antrum & Mucosal Folds", note: "Inspection for gastritis, H. pylori signs, or ulcerations." },
    { title: "Duodenal Bulb & Major Papilla", note: "Clear visualization of ampullary orifice and villous patterns." },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 500);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    let frame = 0;
    const ringCount = 14;

    const render = () => {
      frame += 0.025;
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Dark futuristic medical viewport background
      ctx.fillStyle = '#081C2C';
      ctx.fillRect(0, 0, width, height);

      // Tunnel concentric rings simulating endoscopic lumen travel
      for (let i = ringCount; i >= 1; i--) {
        const progress = ((i + (frame % 1)) / ringCount);
        const radius = Math.pow(progress, 1.8) * (Math.min(width, height) * 0.58) * zoomLevel;

        // Color tone depends on imaging mode (HD White vs NBI Vascular filter)
        let strokeColor: string;
        let fillColor: string;

        if (imagingMode === 'NBI_VASCULAR') {
          // NBI uses blue & green light to emphasize microvascular mucosal patterns
          strokeColor = `rgba(0, 127, 128, ${0.15 + (1 - progress) * 0.6})`;
          fillColor = `rgba(0, 127, 128, ${0.03 + (1 - progress) * 0.08})`;
        } else {
          // High-definition warm neutral mucosal light
          strokeColor = `rgba(198, 166, 116, ${0.12 + (1 - progress) * 0.45})`;
          fillColor = `rgba(248, 246, 240, ${0.015 + (1 - progress) * 0.04})`;
        }

        // Circular lumen ring
        ctx.beginPath();
        // Subtle organic undulation
        const wave = Math.sin(frame * 2 + i * 0.6) * 4;
        ctx.arc(centerX + wave, centerY, Math.max(0, radius), 0, Math.PI * 2);
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = progress > 0.7 ? 2.5 : 1.2;
        ctx.fillStyle = fillColor;
        ctx.fill();
        ctx.stroke();

        // High resolution diagnostic crosshair grid near center
        if (i === 1) {
          ctx.beginPath();
          ctx.moveTo(centerX - 24, centerY);
          ctx.lineTo(centerX + 24, centerY);
          ctx.moveTo(centerX, centerY - 24);
          ctx.lineTo(centerX, centerY + 24);
          ctx.strokeStyle = imagingMode === 'NBI_VASCULAR' ? 'rgba(0, 127, 128, 0.8)' : 'rgba(198, 166, 116, 0.8)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Optical beam particles
      const pCount = 18;
      for (let p = 0; p < pCount; p++) {
        const ang = (p / pCount) * Math.PI * 2 + frame * 0.2;
        const dist = 30 + ((frame * 20 + p * 15) % (width * 0.35));
        const px = centerX + Math.cos(ang) * dist;
        const py = centerY + Math.sin(ang) * dist;

        ctx.beginPath();
        ctx.arc(px, py, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = imagingMode === 'NBI_VASCULAR' ? '#007F80' : '#C6A674';
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [imagingMode, zoomLevel]);

  return (
    <div className={`relative rounded-3xl bg-[#081C2C] border border-[#007F80]/30 overflow-hidden shadow-2xl ${className}`}>
      {/* Canvas */}
      <canvas ref={canvasRef} className="w-full h-full" />

      {/* Top HUD bar */}
      <div className="absolute top-4 inset-x-4 flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-2 bg-[#081C2C]/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#007F80]/30 text-xs text-[#F7F5EF]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-mono font-semibold">HD-OPTICAL STREAM</span>
          <span className="text-gray-400">|</span>
          <span className="text-[#C6A674]">{imagingMode === 'HD_WHITE' ? 'White Light HD' : 'NBI Vascular Filter'}</span>
        </div>

        {/* Mode Toggle Switcher */}
        <div className="flex items-center gap-1.5 bg-[#081C2C]/85 backdrop-blur-md p-1 rounded-xl border border-[#007F80]/30 text-xs">
          <button
            onClick={() => setImagingMode('HD_WHITE')}
            className={`px-3 py-1 rounded-lg transition-all ${
              imagingMode === 'HD_WHITE' ? 'bg-[#C6A674] text-[#081C2C] font-bold shadow-md' : 'text-gray-300 hover:text-white'
            }`}
          >
            HD White Light
          </button>
          <button
            onClick={() => setImagingMode('NBI_VASCULAR')}
            className={`px-3 py-1 rounded-lg transition-all ${
              imagingMode === 'NBI_VASCULAR' ? 'bg-[#007F80] text-white font-bold shadow-md' : 'text-gray-300 hover:text-white'
            }`}
          >
            NBI Mode
          </button>
        </div>
      </div>

      {/* Bottom Checkpoint Station */}
      <div className="absolute bottom-4 inset-x-4 flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#081C2C]/90 backdrop-blur-lg p-3.5 rounded-2xl border border-[#007F80]/40 text-xs text-white">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#007F80]/20 text-[#C6A674]">
            <Eye className="w-4 h-4" />
          </div>
          <div>
            <div className="font-heading font-semibold text-[#F7F5EF]">
              {checkpoints[activeCheckpoint].title}
            </div>
            <div className="text-[11px] text-[#B9E5DF]/80">
              {checkpoints[activeCheckpoint].note}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {checkpoints.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCheckpoint(idx)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                activeCheckpoint === idx ? 'bg-[#007F80] text-white' : 'bg-white/10 text-gray-400 hover:text-white'
              }`}
            >
              Lumen 0{idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
