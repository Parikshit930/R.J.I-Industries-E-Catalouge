import React from 'react';
import { ShieldCheck, Award, Layers, Users, FileText, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ImagePlaceholder from '../components/ImagePlaceholder';
import { companyInfo } from '../data/companyData';

export default function QualitySection() {
  return (
    <section id="quality" className="py-20 border-b border-border-subtle bg-surface-subtle transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="OFFICIAL CREDENTIALS // MSME CERTIFIED"
          title="Government Registered Enterprise & Quality Assurance"
          subtitle="Operating as an officially registered enterprise under the Ministry of MSME, Government of India. Dedicated to delivering high-quality products consistently through precision planning and skilled craftsmanship."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Left: Official Certificate Document Viewport */}
          <div className="lg:col-span-6 bg-surface border border-border-active p-4 sm:p-6 crosshair-corner shadow-2xl">
            <div className="flex justify-between items-center font-mono text-[11px] text-text-dim border-b border-border-subtle pb-3 mb-4">
              <span className="flex items-center gap-1.5 text-text-primary font-semibold">
                <FileText className="w-3.5 h-3.5 text-brand-red" />
                <span>GOVERNMENT OF INDIA &bull; MINISTRY OF MSME</span>
              </span>
              <span className="text-brand-red font-mono font-bold">UDYAM VERIFIED</span>
            </div>

            {/* Certificate Preview Card */}
            <div className="relative group overflow-hidden border border-border-subtle bg-surface-subtle p-2">
              <a 
                href={companyInfo.udyam.certificateImg} 
                target="_blank" 
                rel="noopener noreferrer"
                title="Click to view full-resolution certificate"
                className="block relative cursor-zoom-in"
              >
                <img
                  src={companyInfo.udyam.certificateImg}
                  alt="Udyam Registration Certificate - UDYAM-DL-10-0029055 - R.J.I. ENGG. WORKS"
                  className="w-full h-auto max-h-[480px] object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.02] shadow-md bg-white"
                />
                <div className="absolute inset-0 bg-void/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 bg-void/90 border border-brand-red text-white font-mono text-xs uppercase tracking-wider flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-brand-red" />
                    <span>View High-Res Certificate</span>
                  </span>
                </div>
              </a>
            </div>

            {/* Certificate Quick Actions */}
            <div className="mt-4 pt-3 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#22C55E] inline-block animate-pulse"></span>
                <span className="text-text-secondary">Udyam No: <strong className="text-text-primary">{companyInfo.udyam.registrationNumber}</strong></span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={companyInfo.udyam.certificatePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-brand-red hover:bg-brand-red-bright text-white font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 transition-colors chamfer-cut-sm shadow-sm"
                >
                  <FileText className="w-3 h-3" />
                  <span>Download PDF</span>
                </a>

                <a
                  href="https://udyamregistration.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-surface-subtle border border-border-subtle hover:border-brand-red text-text-secondary hover:text-text-primary font-mono text-[11px] uppercase tracking-wider transition-colors"
                >
                  <span>Verify Portal &rarr;</span>
                </a>
              </div>
            </div>

            {/* Teletype Metadata Bar */}
            <div className="mt-3 p-3 bg-surface-subtle border border-border-subtle font-mono text-xs grid grid-cols-2 gap-3">
              <div>
                <span className="text-text-dim text-[10px] block uppercase">ENTERPRISE TYPE</span>
                <span className="text-text-primary font-bold">{companyInfo.udyam.enterpriseType} (Priority Sector Lending)</span>
              </div>
              <div>
                <span className="text-text-dim text-[10px] block uppercase">REGISTRATION DATE</span>
                <span className="text-text-primary font-bold">{companyInfo.udyam.registrationDate}</span>
              </div>
              <div>
                <span className="text-text-dim text-[10px] block uppercase">UDYOG AADHAAR MEMO</span>
                <span className="text-text-secondary">{companyInfo.udyam.udyogAadhaar}</span>
              </div>
              <div>
                <span className="text-text-dim text-[10px] block uppercase">GSTIN RECORD</span>
                <span className="text-text-secondary">{companyInfo.gstin}</span>
              </div>
            </div>
          </div>

          {/* Right: National Industry Classification (NIC) & Quality Protocols */}
          <div className="lg:col-span-6 space-y-6">
            <div className="border-l-2 border-brand-red pl-4">
              <span className="font-mono text-xs text-brand-red uppercase tracking-widest block mb-1">
                // AUTHORIZED INDUSTRIAL CLASSIFICATIONS
              </span>
              <h3 className="font-display text-2xl font-bold uppercase text-text-primary tracking-tight">
                National Industry Classification (NIC)
              </h3>
              <p className="font-sans text-sm text-text-muted mt-2 leading-relaxed">
                Officially sanctioned and registered under Government of India statutory manufacturing categories:
              </p>
            </div>

            {/* NIC Code Cards */}
            <div className="space-y-3 font-mono text-xs">
              {companyInfo.udyam.nicCodes.map((nic, idx) => (
                <div key={idx} className="p-4 bg-surface border border-border-active crosshair-corner">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="px-2 py-0.5 bg-surface-subtle border border-border-subtle text-brand-red font-bold text-[10px] uppercase">
                      NIC CODE: {nic.nic5.split(' - ')[0]}
                    </span>
                    <span className="px-2 py-0.5 bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] text-[10px] font-semibold uppercase">
                      {nic.activity}
                    </span>
                  </div>
                  <div className="text-text-primary font-medium text-xs mt-1 leading-relaxed">
                    {nic.nic5.split(' - ')[1]}
                  </div>
                  <div className="text-[11px] text-text-dim mt-1.5 flex items-center gap-2">
                    <span>{nic.nic2}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quality Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
              <div className="p-3 bg-surface border border-border-subtle">
                <span className="text-brand-red font-bold text-[10px] block uppercase mb-1">PILLAR 01</span>
                <span className="text-text-primary font-bold block mb-1 font-display text-xs uppercase">Priority Quality</span>
                <p className="font-sans text-[11px] text-text-muted leading-relaxed">
                  Rigorous dimensional inspection ensuring zero-defect component ejection and long tool life.
                </p>
              </div>

              <div className="p-3 bg-surface border border-border-subtle">
                <span className="text-brand-red font-bold text-[10px] block uppercase mb-1">PILLAR 02</span>
                <span className="text-text-primary font-bold block mb-1 font-display text-xs uppercase">Workplace Safety</span>
                <p className="font-sans text-[11px] text-text-muted leading-relaxed">
                  Full industrial safety compliance including PPE, safe machine operations, and clean shop floor.
                </p>
              </div>

              <div className="p-3 bg-surface border border-border-subtle">
                <span className="text-brand-red font-bold text-[10px] block uppercase mb-1">PILLAR 03</span>
                <span className="text-text-primary font-bold block mb-1 font-display text-xs uppercase">Master Toolmakers</span>
                <p className="font-sans text-[11px] text-text-muted leading-relaxed">
                  Experienced CNC machinists and master die fitters with 20+ years of hands-on expertise.
                </p>
              </div>

              <div className="p-3 bg-surface border border-border-subtle">
                <span className="text-brand-red font-bold text-[10px] block uppercase mb-1">PILLAR 04</span>
                <span className="text-text-primary font-bold block mb-1 font-display text-xs uppercase">Digital DFM Planning</span>
                <p className="font-sans text-[11px] text-text-muted leading-relaxed">
                  Thorough digital feasibility, draft angle verification, and mould flow planning prior to cutting steel.
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-surface border border-border-active flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-red flex-shrink-0" />
              <div className="text-xs font-mono">
                <span className="text-text-primary font-semibold block">OFFICIAL VERIFICATION NOTICE:</span>
                <span className="text-text-muted text-[11px]">Strictly authentic Government of India Ministry of MSME registration. Certified Micro Enterprise under Udyam Certificate No. <strong>{companyInfo.udyam.registrationNumber}</strong>.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
