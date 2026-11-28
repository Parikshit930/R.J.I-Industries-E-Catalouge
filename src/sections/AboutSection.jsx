import React from 'react';
import { ShieldCheck, FileText, CheckSquare, Eye, Target, Award, HardHat, Users, Building2, Download, ExternalLink } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ImagePlaceholder from '../components/ImagePlaceholder';
import { companyInfo } from '../data/companyData';

export default function AboutSection() {
  const promiseIcons = [Eye, Target, Award, HardHat];

  return (
    <section id="about" className="py-12 sm:py-16 border-b border-border-subtle bg-surface-subtle transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          badge="PROFILE & CREDENTIALS // ESTD. 2006"
          title="About R.J.I ENGG. WORKS"
          subtitle="Precision die & mould manufacturing, plastic injection moulding, and contract tooling based in Mayapuri Industrial Area, New Delhi."
        />

        {/* 4 Core Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {companyInfo.stats.map((stat, idx) => (
            <div key={idx} className="p-4 bg-surface border border-border-subtle shadow-sm flex flex-col justify-between">
              <span className="font-mono text-[10px] text-brand-red uppercase tracking-wider">{stat.metricRef}</span>
              <div className="my-1">
                <span className="font-display text-2xl sm:text-3xl font-bold uppercase text-text-primary">
                  {stat.value}
                </span>
                {stat.unit && <span className="text-sm font-bold text-brand-red ml-1">{stat.unit}</span>}
              </div>
              <span className="font-mono text-xs text-text-secondary font-medium">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Narrative & MSME Udyam Credentials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          
          {/* Left: Authentic Narrative & Leadership */}
          <div className="lg:col-span-7 space-y-5">
            <div className="border-l-2 border-brand-red pl-4">
              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-text-primary tracking-tight">
                Established 2006 &bull; Mayapuri Phase-2, New Delhi
              </h3>
              <p className="font-mono text-xs text-brand-red uppercase tracking-widest mt-0.5">
                20+ Years of Tool Room & Moulding Mastery &bull; GSTIN: {companyInfo.gstin}
              </p>
            </div>

            <p className="font-sans text-text-secondary text-sm sm:text-base leading-relaxed">
              Founded in 2006 by <strong>Anil Kumar</strong>, <strong className="text-text-primary">R.J.I ENGG. WORKS</strong> operates a dedicated <strong>400 Gaj tool room</strong> in Mayapuri Industrial Area Phase-2. Equipped with HAAS CNC VMCs, Wirecut EDM, ZNC Spark Erosion, and in-house 110T injection moulding presses, we support end-to-end tool development from initial CAD concept to mass production.
            </p>

            {/* Leadership Overview (2 leaders) */}
            <div className="p-3.5 bg-surface border border-border-subtle">
              <div className="flex items-center gap-2 font-mono text-[11px] text-brand-red uppercase tracking-wider mb-2.5">
                <Users className="w-3.5 h-3.5" />
                <span>DIRECT EXECUTIVE LEADERSHIP</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                {companyInfo.leadership.map((leader, lIdx) => (
                  <div key={lIdx} className="p-2.5 bg-surface-subtle border border-border-subtle flex justify-between items-center">
                    <div>
                      <span className="text-text-dim text-[10px] block uppercase">{leader.role}</span>
                      <span className="text-text-primary font-semibold block mt-0.5">{leader.name}</span>
                    </div>
                    <a href={`tel:${leader.phone.replace(/\s+/g, '')}`} className="text-brand-red font-semibold hover:underline text-[11px]">
                      {leader.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Capabilities Checklist */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 font-mono text-xs text-text-secondary pt-1">
              {[
                "Die & Mould Manufacturing",
                "Plastic Injection Moulding",
                "HAAS VMC & CNC Job Work",
                "ZNC EDM & Wirecut Machining",
                "Siemens NX-10 3D CAD/CAM",
                "In-house Mould Trials (110T)"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5 p-1.5 bg-surface border border-border-subtle text-[11px]">
                  <CheckSquare className="w-3.5 h-3.5 text-brand-red flex-shrink-0" />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Right: Official Government MSME Udyam Certificate Card */}
          <div className="lg:col-span-5 bg-surface border border-border-active p-4 sm:p-5 crosshair-corner shadow-xl">
            <div className="flex justify-between items-center font-mono text-[11px] text-text-dim border-b border-border-subtle pb-2.5 mb-3">
              <span className="flex items-center gap-1.5 text-text-primary font-semibold">
                <ShieldCheck className="w-4 h-4 text-brand-red" />
                <span>MSME UDYAM REGISTRATION</span>
              </span>
              <span className="text-[#22C55E] font-bold text-[10px] bg-[#22C55E]/10 px-2 py-0.5 border border-[#22C55E]/30">
                VERIFIED
              </span>
            </div>

            {/* Certificate Preview with Zoom Link */}
            <div className="relative group overflow-hidden border border-border-subtle bg-white p-1">
              <a 
                href={companyInfo.udyam.certificateImg} 
                target="_blank" 
                rel="noopener noreferrer"
                title="Click to view full-resolution certificate"
                className="block relative cursor-zoom-in"
              >
                <img
                  src={companyInfo.udyam.certificateImg}
                  alt="Udyam Registration Certificate - UDYAM-DL-10-0029055"
                  className="w-full h-auto max-h-[220px] object-contain mx-auto transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-void/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-3 py-1.5 bg-void text-white font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 border border-brand-red">
                    <ExternalLink className="w-3 h-3 text-brand-red" />
                    <span>View Certificate</span>
                  </span>
                </div>
              </a>
            </div>

            {/* Key Certificate Details */}
            <div className="mt-3 space-y-1.5 font-mono text-[11px] border-t border-border-subtle pt-2.5">
              <div className="flex justify-between">
                <span className="text-text-dim">REG. NUMBER:</span>
                <strong className="text-text-primary">{companyInfo.udyam.registrationNumber}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-text-dim">ENTERPRISE:</span>
                <span className="text-text-secondary">{companyInfo.udyam.enterpriseType} (Manufacturing)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-dim">NIC CODES:</span>
                <span className="text-text-primary font-semibold">22207 (Plastics) &bull; 33190 (Equip.)</span>
              </div>
            </div>

            {/* Download Buttons */}
            <div className="mt-3.5 pt-2.5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2">
              <a
                href={companyInfo.companyProfilePdf}
                download="RJI_ENGG_WORKS_Company_Profile.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface border border-border-active hover:border-brand-red text-text-primary font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors shadow-sm"
              >
                <Download className="w-3 h-3 text-brand-red" />
                <span>Company Profile</span>
              </a>

              <a
                href={companyInfo.udyam.certificatePdf}
                download="RJI_Engg_Works_Udyam_Registration_Certificate.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-red hover:bg-brand-red-bright text-white font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors shadow-sm"
              >
                <Download className="w-3 h-3" />
                <span>MSME Certificate</span>
              </a>
            </div>

          </div>

        </div>

        {/* Trusted Clients Strip (Condensed & Visual) */}
        <div className="p-4 bg-surface border border-border-subtle mb-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border-subtle pb-2.5 mb-3">
            <div className="flex items-center gap-2 font-mono text-[11px] text-brand-red uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              <span>TRUSTED BY INDUSTRY PARTNERS & CLIENTS</span>
            </div>
            <span className="font-mono text-[10px] text-text-dim">AUTOMOTIVE &bull; ELECTRICAL &bull; PACKAGING</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {companyInfo.clients.slice(0, 5).map((client, cIdx) => (
              <div key={cIdx} className="p-2.5 bg-surface-subtle border border-border-subtle text-center">
                <span className="font-display text-xs font-bold uppercase text-text-primary block truncate">
                  {client.name}
                </span>
                <span className="font-mono text-[9px] text-text-dim uppercase tracking-wider block mt-0.5">
                  {client.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Guiding Pillars (Vision, Mission, Quality, Safety) */}
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-brand-red uppercase tracking-widest mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>CORE COMMITMENTS // GUIDING PILLARS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {companyInfo.promises.map((promise, pIdx) => {
              const IconComp = promiseIcons[pIdx] || Award;
              return (
                <div
                  key={pIdx}
                  className="bg-surface border border-border-subtle p-4 flex flex-col justify-between group hover:border-brand-red transition-all duration-200"
                >
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-mono text-[10px] text-brand-red font-bold px-1.5 py-0.5 bg-surface-subtle border border-border-subtle">
                        {promise.num}
                      </span>
                      <IconComp className="w-4 h-4 text-brand-red" />
                    </div>

                    <h4 className="font-display text-sm font-bold uppercase text-text-primary mb-1">
                      {promise.title}
                    </h4>

                    <p className="font-sans text-[11px] text-text-muted leading-relaxed">
                      {promise.desc}
                    </p>
                  </div>
                  <div className="w-full h-0.5 bg-border-subtle mt-3 group-hover:bg-brand-red transition-colors" />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
