import React from 'react';
import { ArrowRight, MessageSquare, ShieldCheck, ChevronDown, Layers, MapPin, Download } from 'lucide-react';
import { companyInfo } from '../data/companyData';
import ImagePlaceholder from '../components/ImagePlaceholder';

export default function HeroSection({ onOpenQuote }) {
  const whatsappUrl = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
    "Hello R.J.I ENGG. WORKS,\n\nI would like to explore your injection mould manufacturing, tooling, and precision engineering services.\n\nPlease connect with me."
  )}`;

  return (
    <section className="relative border-b border-border-subtle bg-void grid-draft-pattern overflow-hidden pt-6 pb-10 lg:py-14 transition-colors duration-200">
      {/* Decorative Red Laser Ambient Glow */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-96 h-96 bg-brand-red/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Industrial Typography & Action Cluster */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Status & Credential Badge */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-surface border border-border-active mb-6 font-mono text-xs shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full bg-brand-red opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 bg-brand-red"></span>
              </span>
              <span className="text-text-secondary tracking-wider uppercase">
                ESTD. 2006 &bull; MAYAPURI INDL. AREA &bull; UDYAM-DL-10-0029055
              </span>
            </div>

            {/* Company Name Micro Label */}
            <div className="font-mono text-xs text-brand-red uppercase tracking-widest font-semibold mb-2">
              // {companyInfo.name} &bull; ANIL KUMAR (PROP.)
            </div>

            {/* Primary Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-text-primary tracking-tight leading-[1.08] mb-6">
              Precision <span className="text-brand-red">Engineering.</span><br />
              From Concept to Production.
            </h1>

            {/* Sub-headline / Narrative from Canva */}
            <p className="font-sans text-base sm:text-lg text-text-muted max-w-2xl leading-relaxed mb-8">
              Specialized in high-tolerance die and mould manufacturing, plastic injection moulding, sheet metal tooling, and contract CNC job work. Delivering quality products consistently through careful planning, skilled labor, and best-in-class machinery.
            </p>

            {/* CTA Cluster */}
            <div className="flex flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto mb-6">
              {/* Primary Quote CTA */}
              <button
                onClick={onOpenQuote}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-brand-red hover:bg-brand-red-bright text-white font-mono text-xs font-semibold uppercase tracking-wider transition-colors chamfer-cut shadow-xl shadow-brand-red/25"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Secondary Catalogue CTA */}
              <a
                href="#catalogue"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-surface border border-border-active hover:border-brand-red text-text-secondary hover:text-text-primary font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <span>Browse E-Catalogue</span>
                <ChevronDown className="w-4 h-4 text-brand-red" />
              </a>

              {/* Download Corporate Profile PDF CTA */}
              <a
                href="/documents/RJI_ENGG_WORKS_Company_Profile.pdf"
                download="RJI_ENGG_WORKS_Company_Profile.pdf"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-surface border border-border-active hover:border-[#22C55E] text-text-secondary hover:text-text-primary font-mono text-xs uppercase tracking-wider transition-colors group"
                title="Download official corporate profile and machinery specifications PDF"
              >
                <Download className="w-3.5 h-3.5 text-[#22C55E] group-hover:scale-110 transition-transform" />
                <span>Company Profile (PDF)</span>
              </a>
            </div>

            {/* WhatsApp Direct Dispatch Card */}
            <div className="w-full max-w-xl p-3.5 bg-surface-subtle border border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-[#22C55E]"></div>
                <div className="flex flex-col">
                  <span className="font-mono text-xs text-text-primary font-medium">
                    Direct Tool Room Dispatch via WhatsApp
                  </span>
                  <span className="font-mono text-[10px] text-text-dim">
                    Anurag (CEO): {companyInfo.formattedPhone} &bull; Anil Kumar: +91 9818970039
                  </span>
                </div>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-surface border border-border-subtle hover:border-[#22C55E] text-[#22C55E] font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat Now</span>
              </a>
            </div>

          </div>

          {/* Right Column: Real Tooling / CAD Viewport from Canva */}
          <div className="lg:col-span-5 relative">
            <div className="bg-surface border border-border-active p-4 sm:p-5 crosshair-corner shadow-2xl">
              
              {/* CAD Viewport Header */}
              <div className="flex justify-between items-center border-b border-border-subtle pb-3 mb-4 font-mono text-[11px]">
                <div className="flex items-center gap-2 text-text-secondary">
                  <Layers className="w-3.5 h-3.5 text-brand-red" />
                  <span>RJI_CAD_VIEWPORT // 3D MOULD EXTRACTION</span>
                </div>
                <span className="text-brand-red font-semibold">SIEMENS NX-10</span>
              </div>

              {/* Real Tooling Photograph from Canva Slide 1 / Cover */}
              <div className="relative">
                <ImagePlaceholder
                  label="RJI DIE & MOULD TOOLING BASE"
                  category="NX / CIMATRON"
                  aspectRatio="aspect-[4/3]"
                  heightClass="h-72 sm:h-80"
                  imageSrc="/images/canva/canva_img_02_-tZRcKp6BLI63t0V_919.jpg"
                  alt="R.J.I ENGG. WORKS Die and Mould Assembly"
                />

                {/* Technical Corner HUD Badges */}
                <div className="absolute bottom-3 left-3 bg-surface/90 backdrop-blur-sm border border-border-subtle p-2 font-mono text-[9px] text-text-dim pointer-events-none hidden sm:block">
                  <div className="text-text-primary font-semibold">C-3/2 MAYAPURI INDL. AREA</div>
                  <div className="text-text-secondary">HAAS VMC &bull; ZNC EDM &bull; WIRECUT</div>
                  <div className="text-brand-red">GSTIN: {companyInfo.gstin}</div>
                </div>
              </div>

              {/* Technical Parameter Cards */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border-subtle mt-3 text-center font-mono">
                <div className="bg-surface-subtle p-2 border border-border-subtle">
                  <span className="block text-[9px] text-text-dim uppercase">CAD Facility</span>
                  <span className="text-xs text-text-primary font-semibold">Siemens NX-10</span>
                </div>
                <div className="bg-surface-subtle p-2 border border-border-subtle">
                  <span className="block text-[9px] text-text-dim uppercase">Mould Tooling</span>
                  <span className="text-xs text-brand-red font-semibold">Cimatron E</span>
                </div>
                <div className="bg-surface-subtle p-2 border border-border-subtle">
                  <span className="block text-[9px] text-text-dim uppercase">Moulding Press</span>
                  <span className="text-xs text-text-primary font-semibold">110T Electronica</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
