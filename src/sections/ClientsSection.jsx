import React from 'react';
import { Building2, Plus, Handshake } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { companyInfo } from '../data/companyData';

export default function ClientsSection() {
  return (
    <section id="clients" className="py-20 border-b border-border-subtle bg-void transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="OUR ESTEEMED PARTNERS // CLIENT NETWORK"
          title="Our Esteemed Partners"
          subtitle="Trusted by industry leaders in automotive, electrical, automation, and plastics manufacturing — with many more partnerships growing across India."
        />

        {/* Partners Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
          {companyInfo.clients.map((client, idx) => (
            <div
              key={idx}
              className="p-5 border border-border-subtle bg-surface hover:border-brand-red text-text-primary flex flex-col items-center justify-center text-center transition-all duration-200 min-h-[140px] group shadow-sm"
            >
              <div className="w-10 h-10 bg-surface-subtle border border-border-subtle flex items-center justify-center mb-3 group-hover:border-brand-red text-brand-red transition-colors">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-display text-sm font-bold uppercase tracking-tight text-text-primary group-hover:text-brand-red transition-colors block">
                {client.name}
              </span>
              <span className="font-mono text-[10px] text-text-dim uppercase tracking-wider mt-1 block">
                {client.tag}
              </span>
            </div>
          ))}

          {/* "... and many more to come" card from Canva Slide 16 */}
          <div className="p-5 border border-dashed border-border-active bg-surface-subtle flex flex-col items-center justify-center text-center min-h-[140px]">
            <Handshake className="w-6 h-6 text-brand-red mb-2" />
            <span className="font-display text-sm font-bold uppercase tracking-tight text-text-primary">
              ... & Many More to Come
            </span>
            <span className="font-mono text-[10px] text-text-dim uppercase tracking-wider mt-1">
              EXPANDING NATIONWIDE
            </span>
          </div>
        </div>

        <div className="text-center font-mono text-xs text-text-dim">
          <span>// VERIFIED PARTNER RELATIONS FROM OFFICIAL COMPANY PORTFOLIO</span>
        </div>

      </div>
    </section>
  );
}
