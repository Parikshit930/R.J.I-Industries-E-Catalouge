import React from 'react';
import { ShieldCheck, MessageSquare, Phone, Mail, ArrowUp } from 'lucide-react';
import { companyInfo } from '../data/companyData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Capabilities', href: '#capabilities' },
    { name: 'Engineering Process', href: '#process' },
    { name: 'Machines & Facility', href: '#facility' },
    { name: 'Technology & CAD', href: '#technology' },
    { name: 'E-Catalogue', href: '#catalogue' },
    { name: 'Company Gallery', href: '#gallery' },
    { name: 'Request a Quote', href: '#quote' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <footer className="bg-surface-subtle border-t border-border-subtle pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-border-subtle">
          
          {/* Brand Manifesto */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <div className="border-l-2 border-brand-red pl-3 mb-4">
              <span className="font-display text-2xl font-bold uppercase tracking-tight text-text-primary block">
                {companyInfo.name}
              </span>
              <span className="font-mono text-xs text-brand-red uppercase tracking-widest block mt-0.5">
                ESTABLISHED 2006 &bull; ANIL KUMAR
              </span>
            </div>

            <p className="font-sans text-sm text-text-muted leading-relaxed max-w-md mb-6">
              Precision Engineering. From Concept to Production. Over two decades of specialized expertise in die & mould manufacturing, plastic injection moulding, sheet metal press tooling, prototyping, and precision job work.
            </p>

            {/* MSME & GSTIN Badges */}
            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-surface border border-border-subtle text-xs text-text-secondary">
                <ShieldCheck className="w-4 h-4 text-brand-red" />
                <span>GOVT. OF INDIA &bull; MINISTRY OF MSME</span>
              </div>
              <div className="text-text-dim block">
                UDYAM: <a href={companyInfo.udyam.certificatePdf} target="_blank" rel="noopener noreferrer" className="text-text-primary hover:text-brand-red transition-colors font-semibold">{companyInfo.udyam.registrationNumber}</a>
              </div>
              <div className="text-text-dim block">
                GSTIN: <span className="text-text-secondary">{companyInfo.gstin}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <div className="font-mono text-xs uppercase tracking-widest text-brand-red mb-4">
              // QUICK NAVIGATION
            </div>
            <ul className="space-y-2 font-mono text-xs">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-text-muted hover:text-text-primary transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-brand-red text-[10px]">&gt;</span>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Plant & Address */}
          <div className="lg:col-span-2">
            <div className="font-mono text-xs uppercase tracking-widest text-brand-red mb-4">
              // PLANT LOCATION
            </div>
            <div className="space-y-2 font-mono text-xs text-text-secondary">
              <div className="text-text-dim text-[10px]">REGISTERED WORKS:</div>
              <p className="text-text-muted leading-relaxed text-[11px]">
                {companyInfo.address}
              </p>
              <div className="pt-2">
                <span className="text-text-dim block text-[10px]">FACILITY FOOTPRINT</span>
                <span className="text-text-muted text-[11px]">400 Sq. Yards (Gaj)</span>
              </div>
              <div>
                <span className="text-text-dim block text-[10px]">CORE MACHINERY</span>
                <span className="text-text-muted text-[11px]">HAAS VMC, EDM, Wirecut, 110T Press</span>
              </div>
            </div>
          </div>

          {/* Contact Direct */}
          <div className="lg:col-span-3">
            <div className="font-mono text-xs uppercase tracking-widest text-brand-red mb-4">
              // DIRECT LEADERSHIP
            </div>
            <div className="space-y-3 font-mono text-xs text-text-secondary">
              <div className="p-2.5 bg-surface border border-border-subtle">
                <span className="text-text-dim block text-[9px] uppercase">PROPRIETOR</span>
                <span className="text-text-primary font-medium block">Anil Kumar</span>
                <a href="tel:9818970039" className="text-brand-red hover:underline text-[11px] block mt-0.5">
                  +91 98189 70039
                </a>
              </div>

              <div className="p-2.5 bg-surface border border-border-subtle">
                <span className="text-text-dim block text-[9px] uppercase">MANAGEMENT / ENQUIRIES</span>
                <div className="flex justify-between items-center mt-0.5">
                  <span className="text-text-primary font-medium">Anurag (CEO)</span>
                  <a href={`https://wa.me/${companyInfo.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="text-[#22C55E] hover:underline flex items-center gap-1 text-[11px]">
                    <MessageSquare className="w-3 h-3" />
                    <span>9821191970</span>
                  </a>
                </div>
                <div className="flex justify-between items-center mt-1 pt-1 border-t border-border-subtle/50">
                  <span className="text-text-primary font-medium">Prashant (CEO)</span>
                  <a href="tel:8512022050" className="text-text-secondary hover:text-brand-red text-[11px]">
                    8512022050
                  </a>
                </div>
              </div>

              <div>
                <span className="text-text-dim block text-[10px]">PRIMARY EMAIL</span>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="hover:text-brand-red transition-colors flex items-center gap-1.5 mt-0.5"
                >
                  <Mail className="w-3.5 h-3.5 text-brand-red" />
                  <span>{companyInfo.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-text-dim">
          <div>
            &copy; 2026 {companyInfo.name}. All rights reserved. &bull; Mayapuri Phase-2, New Delhi
          </div>

          <div className="flex items-center gap-4">
            <span className="text-text-dim">
              PRECISION ENGINEERING &bull; DIE & MOULD SOLUTIONS
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 border border-border-subtle hover:border-brand-red hover:text-text-primary text-text-muted transition-colors flex items-center gap-1"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>TOP</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
