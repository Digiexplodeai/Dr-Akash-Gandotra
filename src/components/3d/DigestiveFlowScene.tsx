import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, ArrowRight, Eye } from 'lucide-react';

interface DigestiveFlowSceneProps {
  currentStage?: number;
  onStageChange?: (stage: number) => void;
}

export const DigestiveFlowScene: React.FC<DigestiveFlowSceneProps> = ({
  currentStage = 1,
  onStageChange,
}) => {
  const desktopCanvasRef = useRef<HTMLCanvasElement>(null);
  const mobileCanvasRef = useRef<HTMLCanvasElement>(null);
  const mobileTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeStage, setActiveStage] = useState(currentStage);

  const stages = [
    {
      step: 1,
      title: "Hepatic Synthesis & Filtration",
      subtitle: "The Master Biochemical Engine",
      desc: "Hepatocytes continually filter portal blood, synthesize critical plasma proteins, and produce 800-1000 mL of digestive bile daily.",
      accent: "#007F80"
    },
    {
      step: 2,
      title: "Biliary Conduit & Gallbladder",
      subtitle: "Precision Flow & Concentration",
      desc: "Intrahepatic bile ducts converge into the common hepatic duct, filling the gallbladder where bile is concentrated five-fold until meals trigger its release.",
      accent: "#C6A674"
    },
    {
      step: 3,
      title: "Pancreaticobiliary Junction",
      subtitle: "Enzyme Harmonization",
      desc: "The common bile duct meets the main pancreatic duct at the Ampulla of Vater, releasing lipase, amylase, and proteases to break down lipids and macronutrients.",
      accent: "#007F80"
    },
    {
      step: 4,
      title: "Gastric & Intestinal Barrier",
      subtitle: "Mucosal Integrity & Absorption",
      desc: "A protective mucosal lining guards the stomach and duodenum against gastric acid while the small intestine efficiently absorbs vital micronutrients.",
      accent: "#081C2C"
    },
    {
      step: 5,
      title: "Diagnostic Precision & Monitoring",
      subtitle: "Early Evaluation & Long-term Care",
      desc: "Advanced high-definition endoscopy, ERCP, and elastography allow direct visualization and targeted management of hepatobiliary balance.",
      accent: "#C6A674"
    }
  ];

  useEffect(() => {
    setActiveStage(currentStage);
  }, [currentStage]);

  // Mobile: Auto-scroll active tab into view when activeStage changes
  useEffect(() => {
    const activeEl = mobileTabRefs.current[activeStage];
    if (activeEl) {
      activeEl.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeStage]);

  // DESKTOP Canvas Animation Loop (Unchanged desktop coordinates & logic)
  useEffect(() => {
    const canvas = desktopCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 450);

    // Particle nodes for biological flow simulation
    interface Particle {
      x: number;
      y: number;
      speed: number;
      size: number;
      color: string;
      pathProgress: number;
    }

    const particles: Particle[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: 0,
        y: 0,
        speed: 0.002 + Math.random() * 0.003,
        size: 2 + Math.random() * 3,
        color: Math.random() > 0.4 ? '#C6A674' : '#007F80',
        pathProgress: Math.random(),
      });
    }

    // Desktop Bezier control points
    const getFlowPoint = (t: number) => {
      const p0 = { x: width * 0.75, y: height * 0.2 };
      const p1 = { x: width * 0.65, y: height * 0.4 };
      const p2 = { x: width * 0.35, y: height * 0.55 };
      const p3 = { x: width * 0.45, y: height * 0.85 };

      const u = 1 - t;
      const tt = t * t;
      const uu = u * u;
      const uuu = uu * u;
      const ttt = tt * t;

      const x = uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x;
      const y = uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y;

      return { x, y };
    };

    let time = 0;

    const render = () => {
      // If canvas is hidden or 0-width (e.g. on mobile viewport), pause drawing
      if (canvas.clientWidth === 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Background ambient gradient glow
      const radial = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        20,
        width * 0.5,
        height * 0.5,
        width * 0.6
      );
      radial.addColorStop(0, 'rgba(0, 127, 128, 0.12)');
      radial.addColorStop(0.6, 'rgba(8, 28, 44, 0.04)');
      radial.addColorStop(1, 'transparent');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Main Anatomical Flow Line (Glow)
      ctx.beginPath();
      for (let t = 0; t <= 1; t += 0.01) {
        const pt = getFlowPoint(t);
        if (t === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = 'rgba(0, 127, 128, 0.3)';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Inner pulsating flow stroke
      ctx.beginPath();
      for (let t = 0; t <= 1; t += 0.01) {
        const pt = getFlowPoint(t);
        if (t === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = 'rgba(198, 166, 116, 0.6)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 12]);
      ctx.lineDashOffset = -time * 25;
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Organ Checkpoint Stations
      const stageCheckpoints = [
        { t: 0.05, name: 'Liver Core', label: 'Stage 01' },
        { t: 0.3, name: 'Biliary Ducts', label: 'Stage 02' },
        { t: 0.55, name: 'Pancreas & Duodenum', label: 'Stage 03' },
        { t: 0.8, name: 'Gastric & Gut Axis', label: 'Stage 04' },
        { t: 0.98, name: 'Diagnostic Harmony', label: 'Stage 05' },
      ];

      stageCheckpoints.forEach((cp, idx) => {
        const pt = getFlowPoint(cp.t);
        const isActive = activeStage === idx + 1;

        // Outer glow circle
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isActive ? 18 : 10, 0, Math.PI * 2);
        ctx.fillStyle = isActive ? 'rgba(198, 166, 116, 0.3)' : 'rgba(0, 127, 128, 0.2)';
        ctx.fill();

        // Inner solid node
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isActive ? 8 : 5, 0, Math.PI * 2);
        ctx.fillStyle = isActive ? '#C6A674' : '#007F80';
        ctx.fill();

        // Node label
        ctx.font = isActive ? 'bold 12px "Syne", sans-serif' : '10px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = isActive ? '#F7F5EF' : '#B9E5DF';
        ctx.textAlign = 'left';
        ctx.fillText(cp.name, pt.x + (isActive ? 22 : 16), pt.y + 4);
      });

      // Animate flowing cellular particles
      particles.forEach((p) => {
        p.pathProgress += p.speed;
        if (p.pathProgress > 1) p.pathProgress = 0;

        const pt = getFlowPoint(p.pathProgress);
        const jx = Math.sin(time * 3 + p.pathProgress * 20) * 4;
        const jy = Math.cos(time * 3 + p.pathProgress * 20) * 4;

        ctx.beginPath();
        ctx.arc(pt.x + jx, pt.y + jy, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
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
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeStage]);

  // MOBILE Stage Checkpoints
  const mobileStageCheckpoints = [
    { t: 0.06, name: 'Liver Core', label: 'Stage 01' },
    { t: 0.28, name: 'Biliary Ducts', label: 'Stage 02' },
    { t: 0.52, name: 'Pancreas & Duodenum', label: 'Stage 03' },
    { t: 0.76, name: 'Gastric & Gut Axis', label: 'Stage 04' },
    { t: 0.98, name: 'Diagnostic Harmony', label: 'Stage 05' },
  ];

  // Mobile Bezier curve formula
  const getMobileFlowPoint = (t: number, w: number, h: number) => {
    // Proportional mobile S-curve keeping wide clearances on both sides
    const p0 = { x: w * 0.60, y: h * 0.16 };
    const p1 = { x: w * 0.82, y: h * 0.38 };
    const p2 = { x: w * 0.22, y: h * 0.60 };
    const p3 = { x: w * 0.50, y: h * 0.86 };

    const u = 1 - t;
    const tt = t * t;
    const uu = u * u;
    const uuu = uu * u;
    const ttt = tt * t;

    const x = uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x;
    const y = uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y;

    return { x, y };
  };

  // MOBILE Canvas Animation Loop
  useEffect(() => {
    const canvas = mobileCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const updateDimensions = () => {
      const parent = canvas.parentElement;
      if (!parent) return { w: 320, h: 300 };
      const w = parent.clientWidth || 320;
      const h = parent.clientHeight || 300;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(1, 0, 0, 1, 0, 0); // Reset transform
      ctx.scale(dpr, dpr);
      return { w, h };
    };

    let { w: width, h: height } = updateDimensions();

    // 35 mobile-optimized particles for silky smooth frame rates
    interface MobileParticle {
      speed: number;
      size: number;
      color: string;
      pathProgress: number;
    }

    const mobileParticles: MobileParticle[] = [];
    for (let i = 0; i < 35; i++) {
      mobileParticles.push({
        speed: 0.0022 + Math.random() * 0.0028,
        size: 2 + Math.random() * 2.5,
        color: Math.random() > 0.45 ? '#C6A674' : '#007F80',
        pathProgress: Math.random(),
      });
    }

    let time = 0;

    const renderMobile = () => {
      // Pause drawing if canvas is hidden on desktop viewports
      if (canvas.clientWidth === 0) {
        animationFrameId = requestAnimationFrame(renderMobile);
        return;
      }

      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Ambient radial gradient glow
      const radial = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        15,
        width * 0.5,
        height * 0.5,
        width * 0.55
      );
      radial.addColorStop(0, 'rgba(0, 127, 128, 0.16)');
      radial.addColorStop(0.6, 'rgba(8, 28, 44, 0.06)');
      radial.addColorStop(1, 'transparent');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Main Outer Glow Flow Line
      ctx.beginPath();
      for (let t = 0; t <= 1; t += 0.01) {
        const pt = getMobileFlowPoint(t, width, height);
        if (t === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = 'rgba(0, 127, 128, 0.35)';
      ctx.lineWidth = 5;
      ctx.stroke();

      // Inner pulsating flow line
      ctx.beginPath();
      for (let t = 0; t <= 1; t += 0.01) {
        const pt = getMobileFlowPoint(t, width, height);
        if (t === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = 'rgba(198, 166, 116, 0.75)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 10]);
      ctx.lineDashOffset = -time * 22;
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Checkpoints with mobile-safe label positioning
      mobileStageCheckpoints.forEach((cp, idx) => {
        const pt = getMobileFlowPoint(cp.t, width, height);
        const isActive = activeStage === idx + 1;

        // Outer glow halo
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isActive ? 15 : 8, 0, Math.PI * 2);
        ctx.fillStyle = isActive ? 'rgba(198, 166, 116, 0.35)' : 'rgba(0, 127, 128, 0.22)';
        ctx.fill();

        // Inner solid node
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isActive ? 7 : 4, 0, Math.PI * 2);
        ctx.fillStyle = isActive ? '#C6A674' : '#007F80';
        ctx.fill();

        // Active node border ring
        if (isActive) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 10, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(248, 246, 240, 0.6)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Adaptive label alignment: if node is past 65% width, position label on LEFT to prevent screen edge clipping
        const alignLeft = pt.x > width * 0.65;
        ctx.font = isActive ? 'bold 11px "Syne", sans-serif' : '10px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = isActive ? '#F7F5EF' : '#B9E5DF';
        ctx.textAlign = alignLeft ? 'right' : 'left';
        const labelX = alignLeft ? pt.x - 14 : pt.x + 14;
        ctx.fillText(cp.name, labelX, pt.y + 3.5);
      });

      // Flowing Cellular Particles
      mobileParticles.forEach((p) => {
        p.pathProgress += p.speed;
        if (p.pathProgress > 1) p.pathProgress = 0;

        const pt = getMobileFlowPoint(p.pathProgress, width, height);
        const jx = Math.sin(time * 3 + p.pathProgress * 20) * 3;
        const jy = Math.cos(time * 3 + p.pathProgress * 20) * 3;

        ctx.beginPath();
        ctx.arc(pt.x + jx, pt.y + jy, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 5;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(renderMobile);
    };

    renderMobile();

    const handleMobileResize = () => {
      const dims = updateDimensions();
      width = dims.w;
      height = dims.h;
    };

    window.addEventListener('resize', handleMobileResize);

    return () => {
      window.removeEventListener('resize', handleMobileResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeStage]);

  // Mobile tap on canvas node handler
  const handleMobileCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = mobileCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const w = canvas.parentElement?.clientWidth || 320;
    const h = canvas.parentElement?.clientHeight || 300;

    mobileStageCheckpoints.forEach((cp, idx) => {
      const pt = getMobileFlowPoint(cp.t, w, h);
      const dist = Math.hypot(clickX - pt.x, clickY - pt.y);
      if (dist < 26) {
        setActiveStage(idx + 1);
        onStageChange?.(idx + 1);
      }
    });
  };

  const currentInfo = stages[activeStage - 1] || stages[0];

  return (
    <div className="relative w-full rounded-3xl bg-[#081C2C] border border-[#007F80]/30 overflow-hidden shadow-2xl p-4 sm:p-6 lg:p-8">
      {/* =========================================================================
          DESKTOP & TABLET LAYOUT (>= 768px): 100% PRESERVED & UNCHANGED
          ========================================================================= */}
      <div className="hidden md:block">
        {/* Background canvas for desktop flow */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <canvas ref={desktopCanvasRef} className="w-full h-full" />
        </div>

        {/* Foreground Interactive Content */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch min-h-[480px] lg:min-h-[500px]">
          {/* Left Side: Stage Info Card */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full bg-[#081C2C]/85 backdrop-blur-xl p-6 sm:p-7 rounded-2xl border border-[#007F80]/40 shadow-xl">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#007F80]/20 border border-[#007F80]/40 text-[#C6A674] text-xs font-semibold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Stage 0{currentInfo.step} • {currentInfo.subtitle}
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-[#F7F5EF] leading-tight">
                {currentInfo.title}
              </h3>
              <p className="text-[#B9E5DF]/85 text-sm sm:text-base mt-4 leading-relaxed">
                {currentInfo.desc}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                {stages.map((st) => (
                  <button
                    key={st.step}
                    onClick={() => {
                      setActiveStage(st.step);
                      onStageChange?.(st.step);
                    }}
                    className={`h-2.5 rounded-full transition-all ${
                      activeStage === st.step ? 'w-8 bg-[#C6A674]' : 'w-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Go to stage ${st.step}`}
                  />
                ))}
              </div>

              <button
                onClick={() => {
                  const next = activeStage >= 5 ? 1 : activeStage + 1;
                  setActiveStage(next);
                  onStageChange?.(next);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#007F80] hover:bg-[#007F80] text-white text-xs font-semibold transition-all shadow-md"
              >
                <span>{activeStage >= 5 ? 'Restart Flow' : 'Next Stage'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Side: Visual Flow Annotation & Stage Quick Selector */}
          <div className="lg:col-span-7 flex flex-col justify-end lg:items-end h-full pointer-events-auto">
            {/* Diagram space buffer - keeps upper/mid diagram labels clear */}
            <div className="flex-1 min-h-[100px] pointer-events-none" aria-hidden="true" />

            {/* Narrative card area */}
            <div className="bg-[#081C2C]/70 backdrop-blur-md p-4 rounded-2xl border border-[#007F80]/30 max-w-sm mb-5 shadow-lg">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C6A674] uppercase tracking-wider">
                <Eye className="w-4 h-4 text-[#C6A674]" />
                The Inner Flow Narrative
              </div>
              <p className="text-xs text-[#B9E5DF]/80 mt-1.5 leading-relaxed">
                Follow how nutrients and bile move through the hepatobiliary axis, illustrating why integrated digestive care matters.
              </p>
            </div>

            {/* Stage navigation area */}
            <div className="w-full flex justify-start lg:justify-end">
              <div className="flex flex-wrap lg:flex-nowrap justify-start lg:justify-end gap-2 max-w-full">
                {stages.map((s) => (
                  <button
                    key={s.step}
                    onClick={() => {
                      setActiveStage(s.step);
                      onStageChange?.(s.step);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                      activeStage === s.step
                        ? 'bg-[#C6A674] text-[#081C2C] font-semibold shadow-lg scale-105'
                        : 'bg-[#081C2C]/80 text-[#B9E5DF]/75 hover:bg-[#007F80]/40 border border-[#007F80]/30'
                    }`}
                  >
                    0{s.step}. {s.title.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          MOBILE VIEW ONLY (< 768px): PURPOSE-BUILT CLEAN VERTICAL STACK
          1. Stage Information Card
          2. Flow Visualization
          3. Inner Flow Narrative Card
          4. Stage Navigation Tabs
          Safe bottom spacing preserved, zero overlapping, perfect touch targets
          ========================================================================= */}
      <div className="block md:hidden space-y-6">
        {/* 1. STAGE INFORMATION CARD (Mobile: Compact, auto height, no absolute positioning) */}
        <div className="w-full bg-[#081C2C]/95 backdrop-blur-xl p-4 sm:p-6 rounded-2xl border border-[#007F80]/40 shadow-xl overflow-hidden">
          <div className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-[#007F80]/20 border border-[#007F80]/40 text-[#C6A674] text-[10.5px] sm:text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
            <span className="truncate min-w-0">Stage 0{currentInfo.step} • {currentInfo.subtitle}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-heading font-bold text-[#F7F5EF] leading-tight break-words">
            {currentInfo.title}
          </h3>
          <p className="text-[#B9E5DF]/85 text-xs sm:text-sm mt-3 leading-relaxed break-words">
            {currentInfo.desc}
          </p>

          {/* Controls: Progress Indicators & Restart/Next Button */}
          <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Stages">
              {stages.map((st) => (
                <button
                  key={st.step}
                  onClick={() => {
                    setActiveStage(st.step);
                    onStageChange?.(st.step);
                  }}
                  className={`h-2.5 rounded-full transition-all touch-manipulation ${
                    activeStage === st.step ? 'w-7 bg-[#C6A674]' : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to stage ${st.step}`}
                />
              ))}
            </div>

            <button
              onClick={() => {
                const next = activeStage >= 5 ? 1 : activeStage + 1;
                setActiveStage(next);
                onStageChange?.(next);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-[#007F80] hover:bg-[#007F80] active:scale-95 text-white text-xs font-semibold transition-all shadow-md shrink-0 touch-manipulation"
            >
              <span>{activeStage >= 5 ? 'Restart Flow' : 'Next Stage'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 2. DEDICATED FLOW VISUALIZATION (Mobile: Dedicated 300px viewport, responsive canvas, clear labels) */}
        <div className="relative w-full rounded-2xl bg-[#041713]/95 border border-[#007F80]/30 overflow-hidden shadow-xl p-3 sm:p-4">
          <div className="flex items-center justify-between pb-2 px-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#C6A674] uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#007F80] animate-pulse" />
              Biological Flow Simulation
            </div>
            <span className="text-[10px] text-[#C6A674] font-mono bg-[#007F80]/20 px-2 py-0.5 rounded-full border border-[#007F80]/30">
              Stage 0{activeStage}/05
            </span>
          </div>

          <div className="relative w-full h-[290px] sm:h-[310px] rounded-xl overflow-hidden bg-[#061e19]">
            <canvas
              ref={mobileCanvasRef}
              onClick={handleMobileCanvasClick}
              className="w-full h-full block cursor-pointer touch-manipulation"
            />
          </div>

          <div className="pt-2 px-1 text-center">
            <span className="text-[10px] text-[#B9E5DF]/60">
              Tap any organ node in the diagram to inspect biological flow
            </span>
          </div>
        </div>

        {/* 3. INNER FLOW NARRATIVE CARD (Mobile: Normal document flow, positioned below visualization) */}
        <div className="w-full bg-[#081C2C]/90 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-[#007F80]/30 shadow-lg">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#C6A674] uppercase tracking-wider">
            <Eye className="w-4 h-4 text-[#C6A674] shrink-0" />
            The Inner Flow Narrative
          </div>
          <p className="text-xs sm:text-sm text-[#B9E5DF]/85 mt-2 leading-relaxed">
            Follow how nutrients and bile move through the hepatobiliary axis, illustrating why integrated digestive care matters.
          </p>
        </div>

        {/* 4. STAGE NAVIGATION (Mobile: Horizontal scrollable row, active gold state, swipeable) */}
        <div className="w-full">
          <div className="flex items-center justify-between text-[11px] text-[#B9E5DF]/70 mb-2 px-1">
            <span className="font-semibold uppercase tracking-wider text-[10px] text-[#C6A674]">Stage Progression</span>
            <span className="text-[10px] text-[#B9E5DF]/50">← Swipe to explore →</span>
          </div>

          <div
            className="flex flex-nowrap overflow-x-auto gap-2 py-1 px-0.5 no-scrollbar [-webkit-overflow-scrolling:touch]"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {stages.map((s) => (
              <button
                key={s.step}
                ref={(el) => {
                  mobileTabRefs.current[s.step] = el;
                }}
                onClick={() => {
                  setActiveStage(s.step);
                  onStageChange?.(s.step);
                }}
                className={`shrink-0 px-3.5 py-2 min-h-[44px] rounded-xl text-xs font-medium whitespace-nowrap transition-all touch-manipulation flex items-center gap-1.5 ${
                  activeStage === s.step
                    ? 'bg-[#C6A674] text-[#081C2C] font-bold shadow-lg scale-[1.02]'
                    : 'bg-[#081C2C]/90 text-[#B9E5DF]/80 hover:bg-[#007F80]/40 border border-[#007F80]/30'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${activeStage === s.step ? 'bg-[#081C2C]' : 'bg-[#007F80]'}`} />
                <span>0{s.step}. {s.title.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
