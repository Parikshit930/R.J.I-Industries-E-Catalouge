import React from 'react';
import { Cpu, Terminal, CheckCircle2, Monitor, Layers } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ImagePlaceholder from '../components/ImagePlaceholder';
import { companyInfo } from '../data/companyData';

export default function TechnologySection() {
  return (
    <section id="technology" className="py-20 border-b border-border-subtle bg-void grid-draft-pattern transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="CAD & CAM FACILITY // DIGITAL TOOLING"
          title="CAD / CAM & Computer Integrated Manufacturing"
          subtitle="Advanced digital toolroom utilizing Siemens NX-10, Cimatron E, AutoCAD, and SolidWorks CAM — enabling rapid Core & Cavity extraction, reduced tool lead time, and superior mould quality."
        />

        {/* 4 Core Engineering Tools Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {companyInfo.softwareStack.map((tool, idx) => (
            <div
              key={idx}
              className="bg-surface border border-border-subtle p-6 flex flex-col justify-between crosshair-corner group hover:border-brand-red transition-all duration-200"
            >
              <div>
                <div className="flex justify-between items-center font-mono text-[10px] text-text-dim border-b border-border-subtle pb-3 mb-4">
                  <span className="text-brand-red font-semibold">SUITE 0{idx + 1}</span>
                  <span>DIGITAL CAD / CAM</span>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <Monitor className="w-5 h-5 text-brand-red" />
                  <h3 className="font-display text-lg font-bold uppercase text-text-primary tracking-tight">
                    {tool.name}
                  </h3>
                </div>

                <div className="font-mono text-xs text-text-dim uppercase tracking-wider mb-3">
                  {tool.role}
                </div>

                <p className="font-sans text-xs text-text-muted leading-relaxed mb-6">
                  {tool.description}
                </p>

                {/* Key Capabilities */}
                <div className="space-y-2 pt-4 border-t border-border-subtle font-mono text-xs text-text-secondary">
                  {tool.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-red flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-border-subtle font-mono text-[10px] text-text-dim uppercase">
                ENGINEERING STATUS // ACTIVE WORKSTATION
              </div>
            </div>
          ))}
        </div>

        {/* Real CAD / CAM Screenshots from Canva Slides 6 & 7 */}
        <div className="bg-surface border border-border-active p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 font-mono text-xs border-b border-border-subtle pb-3 mb-6">
            <div className="flex items-center gap-2 text-text-primary">
              <Terminal className="w-4 h-4 text-brand-red" />
              <span className="uppercase font-semibold">ACTUAL CAD / CAM WORKSTATION SCREENSHOTS</span>
            </div>
            <span className="text-brand-red font-mono text-[10px] uppercase">
              SIEMENS NX-10 &bull; CIMATRON E &bull; SOLIDWORKS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Screenshot 1: Part: Chassis in NX-10 */}
            <div className="bg-surface-subtle p-3 border border-border-subtle">
              <div className="flex justify-between items-center font-mono text-[10px] text-text-dim mb-2">
                <span className="text-brand-red font-semibold">NX-10 PART MODELING</span>
                <span>PART: CHASSIS</span>
              </div>
              <ImagePlaceholder
                label="PART: CHASSIS // SIEMENS NX-10"
                category="NX-10 CAD"
                aspectRatio="aspect-video"
                heightClass="h-48"
                imageSrc="/images/canva/canva_img_26_7emm-aChhsLFWS2vL_Gi.png"
                alt="Siemens NX-10 Part Chassis 3D Modeling"
              />
              <p className="font-sans text-xs text-text-muted mt-2">
                Parametric solid modeling of complex chassis geometry with rib structural reinforcement and draft angle verification.
              </p>
            </div>

            {/* Screenshot 2: Core / Cavity Extraction */}
            <div className="bg-surface-subtle p-3 border border-border-subtle">
              <div className="flex justify-between items-center font-mono text-[10px] text-text-dim mb-2">
                <span className="text-brand-red font-semibold">CORE / CAVITY EXTRACTION</span>
                <span>MOULD ARCHITECTURE</span>
              </div>
              <ImagePlaceholder
                label="CORE / CAVITY EXTRACTION"
                category="3D EXTRACTION"
                aspectRatio="aspect-video"
                heightClass="h-48"
                imageSrc="/images/canva/canva_img_33_DDRFaYUJQQa1t4qZctb_.png"
                alt="Core and Cavity Extraction in 3D CAD"
              />
              <p className="font-sans text-xs text-text-muted mt-2">
                Digital extraction of parting lines, shut-offs, and core/cavity inserts to dramatically compress tool design lead times.
              </p>
            </div>

            {/* Screenshot 3: CAM Toolpath Simulation */}
            <div className="bg-surface-subtle p-3 border border-border-subtle">
              <div className="flex justify-between items-center font-mono text-[10px] text-text-dim mb-2">
                <span className="text-brand-red font-semibold">CAM TOOLPATH GENERATION</span>
                <span>CIMATRON E / SOLIDWORKS</span>
              </div>
              <ImagePlaceholder
                label="CAM CNC TOOLPATH SIMULATION"
                category="CAM MILLING"
                aspectRatio="aspect-video"
                heightClass="h-48"
                imageSrc="/images/canva/canva_img_16_6WyOpVfnEDCGFiiJh7fK.png"
                alt="CAM Toolpath Simulation in Cimatron E"
              />
              <p className="font-sans text-xs text-text-muted mt-2">
                Computer-controlled toolpath programming for HAAS VMC and Wirecut machines, guaranteeing microscopic dimensional accuracy.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
