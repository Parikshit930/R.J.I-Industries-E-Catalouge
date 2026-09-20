import React from 'react';
import { ShieldCheck, Factory, History, CheckSquare, Eye, Target, Award, HardHat, Users } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ImagePlaceholder from '../components/ImagePlaceholder';
import { companyInfo } from '../data/companyData';

export default function AboutSection() {
  const promiseIcons = [Eye, Target, Award, HardHat];

  return (
    <section id="about" className="py-20 border-b border-border-subtle bg-surface-subtle transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          badge="COMPANY PROFILE // ABOUT US"
          title="About R.J.I ENGG. WORKS"
          subtitle="Aiming to become the best die and mould manufacturer in India over the next decade. Consistently delivering high-quality injection mould components through meticulous engineering and master toolmakers."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Left: Authentic Company Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="border-l-2 border-brand-red pl-4">
              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-text-primary tracking-tight">
                Established 2006 &bull; Mayapuri Phase-2, New Delhi
              </h3>
              <p className="font-mono text-xs text-brand-red uppercase tracking-widest mt-1">
                20+ Years of Tool Room & Moulding Mastery
              </p>
            </div>

            <p className="font-sans text-text-secondary text-base leading-relaxed">
              Established in 2006, <strong className="text-text-primary">R.J.I ENGG. WORKS</strong> (RJI Die) manufactures all forms of best quality injection mould components, stamping press tools, and precision job work. Operating from our approximately <strong>400 Gaj facility</strong> at <strong>C-3/2 Phase-2, Mayapuri Industrial Area, New Delhi</strong>, we are an official Government Registered enterprise under <strong>MSME (GSTIN: {companyInfo.gstin})</strong>.
            </p>

            <p className="font-sans text-text-secondary text-base leading-relaxed">
              We commit to delivering high-quality products consistently through careful engineering planning, skilled labor, and best-in-class machinery. Our facility is equipped with state-of-the-art CNC Vertical Machining Centers (HAAS VF2-YT, HAAS VF1), ZNC Spark Erosion EDM, Electronica Wirecut, universal milling, precision surface grinders, heavy lathes, and a dedicated 110T Electronica injection moulding press for in-house mould trials.
            </p>

            {/* Leadership Overview */}
            <div className="p-4 bg-surface border border-border-subtle">
              <div className="flex items-center gap-2 font-mono text-xs text-brand-red uppercase tracking-wider mb-3">
                <Users className="w-3.5 h-3.5" />
                <span>EXECUTIVE LEADERSHIP TEAM</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                {companyInfo.leadership.map((leader, lIdx) => (
                  <div key={lIdx} className="p-2.5 bg-surface-subtle border border-border-subtle">
                    <span className="text-text-dim text-[10px] block uppercase">{leader.role}</span>
                    <span className="text-text-primary font-semibold block mt-0.5">{leader.name}</span>
                    <span className="text-brand-red text-[11px] block mt-1">{leader.phone}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Operational Strengths Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-mono text-xs text-text-secondary">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-brand-red flex-shrink-0" />
                <span>Die & Mould Manufacturing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-brand-red flex-shrink-0" />
                <span>Thermoplastic Injection Moulding</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-brand-red flex-shrink-0" />
                <span>HAAS VMC & CNC Job Work</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-brand-red flex-shrink-0" />
                <span>ZNC Spark EDM & Wirecut Machining</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-brand-red flex-shrink-0" />
                <span>Core / Cavity Extraction (Siemens NX-10)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-brand-red flex-shrink-0" />
                <span>T-0 In-house Trial Sample Approvals</span>
              </div>
            </div>

          </div>

          {/* Right: Real Tool Room Photo from Canva Slide 3 */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-surface border border-border-active p-4 crosshair-corner shadow-xl">
              <div className="flex justify-between items-center font-mono text-[11px] text-text-dim border-b border-border-subtle pb-2 mb-3">
                <span>RJI TOOL ROOM FACILITY</span>
                <span className="text-brand-red">MAYAPURI INDL. AREA</span>
              </div>

              <ImagePlaceholder
                label="TOOL ROOM MACHINERY & ASSEMBLY"
                category="RJI FACILITY"
                aspectRatio="aspect-[4/3]"
                heightClass="h-64 sm:h-72"
                imageSrc="/images/canva/canva_img_35_f4207de6-4c57-419c-a.png"
                alt="R.J.I ENGG. WORKS Tool Room and Machining Facility"
              />

              <div className="mt-3 p-3 bg-surface-subtle border border-border-subtle flex items-center justify-between font-mono text-xs">
                <div>
                  <span className="text-text-dim block text-[10px]">REGISTERED LOCATION</span>
                  <span className="text-text-primary font-medium">Mayapuri Phase-2, New Delhi</span>
                </div>
                <div className="text-right">
                  <span className="text-text-dim block text-[10px]">FACILITY FOOTPRINT</span>
                  <span className="text-brand-red font-semibold">{companyInfo.stats[3].value} {companyInfo.stats[3].unit}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* RJI Promises: Vision, Mission, Quality, Safety (from Slide 4 of Canva) */}
        <div className="border-t border-border-subtle pt-12 mb-16">
          <div className="flex items-center gap-2 font-mono text-xs text-brand-red uppercase tracking-widest mb-6">
            <Award className="w-4 h-4" />
            <span>RJI CORE PROMISES // GUIDING PILLARS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyInfo.promises.map((promise, pIdx) => {
              const IconComp = promiseIcons[pIdx] || Award;
              return (
                <div
                  key={pIdx}
                  className="bg-surface border border-border-subtle p-6 flex flex-col justify-between group hover:border-brand-red transition-all duration-200"
                >
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-mono text-xs text-brand-red font-bold px-2 py-0.5 bg-surface-subtle border border-border-subtle">
                        {promise.num}
                      </span>
                      <IconComp className="w-5 h-5 text-brand-red group-hover:scale-110 transition-transform" />
                    </div>

                    <h4 className="font-display text-lg font-bold uppercase text-text-primary mb-2 group-hover:text-brand-red transition-colors">
                      {promise.title}
                    </h4>

                    <p className="font-sans text-xs text-text-muted leading-relaxed">
                      {promise.desc}
                    </p>
                  </div>

                  <div className="w-full h-0.5 bg-border-subtle mt-6 group-hover:bg-brand-red transition-colors" />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
