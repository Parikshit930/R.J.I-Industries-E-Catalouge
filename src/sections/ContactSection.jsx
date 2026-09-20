import React from 'react';
import { MapPin, Phone, Mail, MessageSquare, Compass, ExternalLink, ShieldCheck, UserCheck } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { companyInfo } from '../data/companyData';

export default function ContactSection() {
  const whatsappUrl = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
    "Hello Anil Kumar / Anurag,\n\nI am contacting you from the R.J.I ENGG. WORKS website to discuss a tooling and engineering requirement.\n\nPlease connect with me."
  )}`;

  return (
    <section id="contact" className="py-20 border-b border-border-subtle bg-surface-subtle transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="LOCATION & CONTACT // MAYAPURI PHASE-2"
          title="Direct Contact & Plant Location"
          subtitle="Direct executive access to Anil Kumar (Prop.), Prashant (CEO), and Anurag (CEO) for plant visits, tooling reviews, and contract manufacturing."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
          
          {/* Left Contact Information Card */}
          <div className="lg:col-span-5 bg-surface border border-border-active p-6 sm:p-8 crosshair-corner space-y-6 shadow-xl">
            <div className="border-l-2 border-brand-red pl-4">
              <span className="font-mono text-xs text-brand-red uppercase tracking-widest block mb-1">
                // REGISTERED INDUSTRIAL FACILITY
              </span>
              <h3 className="font-display text-2xl font-bold uppercase text-text-primary tracking-tight">
                {companyInfo.name}
              </h3>
              <p className="font-mono text-xs text-text-muted mt-1">
                GSTIN: <strong className="text-text-primary">{companyInfo.gstin}</strong> &bull; MSME REGISTERED
              </p>
            </div>

            <div className="space-y-4 font-mono text-xs">
              
              {/* Key Contact Persons */}
              <div className="p-4 bg-surface-subtle border border-border-subtle space-y-2.5">
                <span className="text-text-dim block text-[10px] uppercase font-semibold">
                  EXECUTIVE CONTACT PERSONS
                </span>
                
                {companyInfo.leadership.map((person, idx) => (
                  <div key={idx} className="flex justify-between items-center py-1 border-b border-border-subtle/50 last:border-b-0">
                    <div>
                      <span className="text-text-primary font-bold">{person.name}</span>
                      <span className="text-text-dim text-[10px] ml-1.5 uppercase">({person.role})</span>
                    </div>
                    <a
                      href={`tel:${person.phone.replace(/\s+/g, '')}`}
                      className="text-brand-red font-semibold hover:underline"
                    >
                      {person.phone}
                    </a>
                  </div>
                ))}
              </div>

              {/* Email */}
              <div className="p-4 bg-surface-subtle border border-border-subtle">
                <span className="text-text-dim block text-[10px] uppercase mb-1">
                  OFFICIAL EMAIL INQUIRIES
                </span>
                <div className="flex items-center justify-between">
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="text-text-primary text-sm hover:text-brand-red transition-colors font-semibold"
                  >
                    {companyInfo.email}
                  </a>
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="p-1.5 bg-surface border border-border-subtle hover:border-brand-red text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Exact Address from Canva Presentation */}
              <div className="p-4 bg-surface-subtle border border-border-subtle">
                <span className="text-text-dim block text-[10px] uppercase mb-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-brand-red" />
                  OUR OFFICE & PLANT ADDRESS
                </span>
                <p className="text-text-primary font-sans text-xs leading-relaxed font-medium">
                  {companyInfo.address}
                </p>
                <div className="mt-2 text-[10px] text-brand-red uppercase font-semibold">
                  400 GAJ FACILITY &bull; PHASE-2 MAYAPURI
                </div>
              </div>

            </div>

            {/* Direct Action Buttons Cluster */}
            <div className="pt-4 border-t border-border-subtle grid grid-cols-2 gap-2 font-mono text-xs">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 bg-surface-subtle border border-border-subtle hover:border-[#22C55E] text-text-primary flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#22C55E]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`tel:${companyInfo.phone}`}
                className="py-2.5 px-3 bg-brand-red hover:bg-brand-red-bright text-white flex items-center justify-center gap-1.5 transition-colors chamfer-cut-sm font-semibold shadow-md"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
            </div>

          </div>

          {/* Right Column: Active Google Maps Embed for Mayapuri Industrial Area */}
          <div className="lg:col-span-7 bg-surface border border-border-active p-6 crosshair-corner space-y-4 shadow-xl">
            <div className="flex justify-between items-center font-mono text-xs border-b border-border-subtle pb-3">
              <div className="flex items-center gap-2 text-text-primary font-semibold">
                <MapPin className="w-4 h-4 text-brand-red" />
                <span>PLANT LOCATION // MAYAPURI PHASE-2, NEW DELHI</span>
              </div>
              <span className="text-brand-red text-[10px] uppercase font-mono">LIVE MAP NAVIGATION</span>
            </div>

            {/* Active Embedded Google Map */}
            <div className="relative w-full h-80 sm:h-96 bg-surface-subtle border border-border-subtle overflow-hidden">
              <iframe
                title="R.J.I ENGG. WORKS Location Map"
                src={companyInfo.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter contrast-105"
              />
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 font-mono text-[11px] text-text-dim pt-2 border-t border-border-subtle">
              <span className="text-text-secondary">
                {companyInfo.address}
              </span>
              <a
                href="https://maps.google.com/?q=Mayapuri+Industrial+Area+Phase+II+New+Delhi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-red hover:underline flex items-center gap-1 font-semibold"
              >
                <span>Open in Google Maps App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
