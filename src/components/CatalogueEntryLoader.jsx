import React, { useState, useEffect } from 'react';
import { Cpu, ShieldCheck, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { companyInfo } from '../data/companyData';

export default function CatalogueEntryLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [stageText, setStageText] = useState("INITIALIZING SYSTEM DIAGNOSTICS...");
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const stages = [
      { at: 12, text: "CALIBRATING HAAS VF2-YT & VF1 VMC AXES..." },
      { at: 35, text: "INITIALIZING WIRECUT & ZNC EDM SPARK EROSION..." },
      { at: 58, text: "VERIFYING SIEMENS NX & CIMATRON 3D TOOLING..." },
      { at: 78, text: "SYNCHRONIZING UDYAM-DL-10-0029055 CREDENTIALS..." },
      { at: 92, text: "LOADING DIGITAL PRODUCT & DIE SPECIFICATIONS..." },
      { at: 100, text: "CATALOGUE READY // SYSTEM ENGAGED" }
    ];

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => {
              if (onComplete) onComplete();
            }, 600);
          }, 300);
          return 100;
        }

        // Random organic mechanical step increments
        const increment = Math.floor(Math.random() * 8) + 4;
        const next = Math.min(prev + increment, 100);

        const currentStage = stages.find(s => next >= s.at && prev < s.at);
        if (currentStage) {
          setStageText(currentStage.text);
        }

        return next;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 300);
  };

  return (
    <aside 
      aria-label="Catalogue Entry System Calibration"
      className={`fixed inset-0 z-[100] bg-void flex flex-col justify-between p-6 sm:p-12 transition-all duration-700 ease-in-out select-none ${
        isExiting 
          ? 'opacity-0 -translate-y-8 pointer-events-none scale-95' 
          : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Background CAD Grid Pattern & Reticle Lines */}
      <div className="absolute inset-0 grid-draft-pattern opacity-60 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-void via-transparent to-void pointer-events-none" />

      {/* Top Header Telemetry */}
      <header className="relative z-10 flex justify-between items-start font-mono text-[10px] sm:text-xs text-text-dim border-b border-border-subtle pb-4">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 bg-brand-red inline-block animate-ping" />
          <span className="text-text-primary font-semibold tracking-wider uppercase">
            RJI.SYS.INIT // v2.6.4
          </span>
          <span className="text-border-active hidden sm:inline">|</span>
          <span className="hidden sm:inline">MAYAPURI INDL. AREA, PHASE-2</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden md:inline">UDYAM: {companyInfo.udyam.registrationNumber}</span>
          <button
            onClick={handleSkip}
            className="px-3 py-1 bg-surface-subtle border border-border-subtle hover:border-brand-red text-text-muted hover:text-text-primary transition-colors uppercase font-mono text-[10px] tracking-wider"
          >
            SKIP [ESC] &rarr;
          </button>
        </div>
      </header>

      {/* Center Cinematic Calibration Core */}
      <main className="relative z-10 max-w-xl mx-auto w-full my-auto flex flex-col items-center text-center py-8">
        
        {/* Animated Rotating Radar / Spindle Ring */}
        <div className="relative w-28 h-28 sm:w-36 sm:h-36 mb-8 flex items-center justify-center">
          {/* Outer Crosshair Ring */}
          <div className="absolute inset-0 border border-border-bright/40 rounded-full animate-spin" style={{ animationDuration: '12s' }}>
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-brand-red" />
          </div>
          {/* Inner Reverse Ring */}
          <div className="absolute inset-3 border border-dashed border-brand-red/60 rounded-full animate-spin" style={{ animationDuration: '8s', animationDirection: 'reverse' }} />
          {/* Center Hub */}
          <div className="w-16 h-16 bg-surface-elevated border border-border-active flex items-center justify-center shadow-xl crosshair-corner">
            <Cpu className="w-7 h-7 text-brand-red animate-pulse" />
          </div>
        </div>

        {/* Company Title & Heritage */}
        <div className="space-y-1 mb-6">
          <div className="font-mono text-xs text-brand-red uppercase tracking-widest font-semibold flex items-center justify-center gap-2">
            <span>PRECISION TOOL ROOM CALIBRATION</span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-text-primary">
            {companyInfo.name}
          </h1>
          <p className="font-mono text-xs text-text-dim tracking-wider uppercase">
            DIE &bull; MOULD &bull; MANUFACTURING &bull; ESTD. 2006
          </p>
        </div>

        {/* Diagnostic Progress Readout Box */}
        <div className="w-full bg-surface border border-border-active p-5 crosshair-corner shadow-2xl space-y-4">
          
          <div className="flex justify-between items-center font-mono text-xs">
            <span className="text-text-dim uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-brand-red" />
              <span>DIAGNOSTIC STATUS</span>
            </span>
            <span className="text-text-primary font-bold text-sm">
              [{String(progress).padStart(3, '0')}%]
            </span>
          </div>

          {/* Laser Progress Track */}
          <div className="relative w-full h-1.5 bg-surface-subtle border border-border-subtle overflow-hidden">
            <div 
              className="h-full bg-brand-red transition-all duration-100 ease-out shadow-[0_0_12px_rgba(211,47,47,0.9)]"
              style={{ width: `${progress}%` }}
            />
            {/* Moving Laser Scanner Glow Head */}
            <div 
              className="absolute top-0 bottom-0 w-8 bg-white/70 blur-[2px] -translate-x-full transition-all duration-100"
              style={{ left: `${progress}%` }}
            />
          </div>

          {/* Real-time Subsystem Status Message */}
          <div className="flex items-center justify-between font-mono text-[11px] text-text-secondary pt-1">
            <div className="flex items-center gap-2 truncate">
              {progress === 100 ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] flex-shrink-0" />
              ) : (
                <span className="w-1.5 h-1.5 bg-brand-red inline-block animate-ping flex-shrink-0" />
              )}
              <span className="truncate">{stageText}</span>
            </div>
            <span className="text-text-dim hidden sm:inline ml-2 flex-shrink-0">
              PORT: 3000
            </span>
          </div>

        </div>

        {/* Footnote Assurance */}
        <div className="mt-6 flex items-center gap-2 text-text-dim font-mono text-[10px]">
          <ShieldCheck className="w-3.5 h-3.5 text-brand-red" />
          <span>GOVT. OF INDIA MSME REGISTERED &bull; ZERO-DEFECT QUALITY</span>
        </div>

      </main>

      {/* Bottom Technical Telemetry Coordinate Strip */}
      <footer className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-2 font-mono text-[10px] text-text-dim border-t border-border-subtle pt-4">
        <div>
          <span>TOOLING FACILITY: 400 SQ. YARDS &bull; 8 CORE PRODUCTION MACHINES</span>
        </div>
        <div className="flex items-center gap-4">
          <span>COORDINATES: 28.6276° N, 77.1082° E</span>
          <span className="text-border-active">|</span>
          <span>DIRECT DISPATCH: +91 9821191970</span>
        </div>
      </footer>
    </aside>
  );
}
