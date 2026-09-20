import React from 'react';
import { Layers, ArrowRight, Shield } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

export default function IndustriesSection({ onOpenQuote }) {
  const industries = [
    {
      title: "Industrial Engineering",
      tag: "EQUIPMENT & HOUSINGS",
      desc: "Robust tooling and components for machinery enclosures, mounting plates, and mechanical assemblies."
    },
    {
      title: "Automotive",
      tag: "COMPONENT TOOLING",
      desc: "Dies, moulds, and sheet metal stampings for interior brackets, light fixtures, and exterior trim components."
    },
    {
      title: "Electrical",
      tag: "ENCLOSURES & COVERS",
      desc: "Precision tooling for switchgear components, electrical terminal boxes, conduits, and insulated covers."
    },
    {
      title: "Manufacturing",
      tag: "JOB WORK & PRODUCTION",
      desc: "Batch component supply, contract machining, and custom tool room fabrication for plant operators."
    },
    {
      title: "Consumer Products",
      tag: "MOULDED PRODUCTS",
      desc: "Injection moulds and tooling for durable consumer hardware, utility enclosures, and household items."
    },
    {
      title: "Custom Engineering",
      tag: "BESPOKE SOLUTIONS",
      desc: "Specialized mechanical parts engineered to exact client CAD blueprints and unique operating criteria."
    },
    {
      title: "OEM / Component Development",
      tag: "TIER SUPPLY",
      desc: "End-to-end prototyping and batch manufacturing supporting OEM product lines and assembly plants."
    }
  ];

  return (
    <section id="industries" className="py-20 border-b border-border-subtle bg-surface-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="APPLICATIONS & SECTORS // 07 DOMAINS"
          title="Industries & Application Domains"
          subtitle="Broad manufacturing and tooling domains served across engineering sectors. Readily editable and adaptable to client-specific programs."
        />

        {/* Editable Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
          {industries.map((ind, idx) => (
            <div
              key={idx}
              className="bg-surface border border-border-subtle p-5 flex flex-col justify-between group hover:border-brand-red transition-all duration-200"
            >
              <div>
                <div className="flex justify-between items-center font-mono text-[10px] text-text-dim mb-3">
                  <span>DOMAIN // 0{idx + 1}</span>
                  <span className="text-brand-red uppercase">{ind.tag}</span>
                </div>

                <h3 className="font-display text-base font-semibold uppercase text-text-primary mb-2 group-hover:text-brand-red transition-colors">
                  {ind.title}
                </h3>

                <p className="font-sans text-xs text-text-muted leading-relaxed">
                  {ind.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border-subtle font-mono text-[10px] text-text-dim flex items-center justify-between">
                <span>R.J.I CAPABILITY</span>
                <span className="text-text-secondary group-hover:text-brand-red transition-colors">&rarr;</span>
              </div>
            </div>
          ))}

          {/* Plus Slot for Future Industry Additions */}
          <div className="bg-surface-subtle border border-border-subtle border-dashed p-5 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-xs text-text-dim mb-1">+ ADD MORE INDUSTRIES</span>
            <span className="font-sans text-[11px] text-text-dim">
              Modular structure makes it simple to expand industry applications.
            </span>
          </div>
        </div>

        {/* Note on Authenticity */}
        <div className="p-3 bg-surface border border-border-subtle flex items-center justify-between font-mono text-xs text-text-dim">
          <span>NOTICE: APPLICATION EXAMPLES ARE ILLUSTRATIVE AND CUSTOMIZED PER CONTRACT</span>
          <button 
            onClick={onOpenQuote}
            className="text-brand-red hover:underline uppercase flex items-center gap-1 font-semibold"
          >
            <span>Inquire for your sector</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
