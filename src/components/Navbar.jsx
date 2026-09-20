import React, { useState, useEffect } from 'react';
import { MessageSquare, Menu, X, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';
import { companyInfo } from '../data/companyData';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ onOpenQuote, onCalibrate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Capabilities', href: '#capabilities' },
    { name: 'Process', href: '#process' },
    { name: 'Machines', href: '#facility' },
    { name: 'Tech & CAD', href: '#technology' },
    { name: 'Catalogue', href: '#catalogue' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const whatsappDirectUrl = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
    "Hello R.J.I ENGG. WORKS,\n\nI would like to enquire about your injection moulds, tooling, and manufacturing capabilities.\n\nPlease get in touch with me."
  )}`;

  return (
    <>
      {/* Top Diagnostic Precision Telemetry Strip */}
      <aside className="w-full bg-surface-subtle border-b border-border-subtle px-4 sm:px-8 py-1 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center font-mono text-[10px] text-text-dim">
          <div className="flex items-center gap-4">
            <button
              onClick={onCalibrate}
              title="Click to run diagnostic catalogue entry animation"
              className="flex items-center gap-1.5 text-text-secondary hover:text-brand-red transition-colors cursor-pointer"
            >
              <span className="w-1.5 h-1.5 bg-brand-red inline-block animate-pulse"></span>
              <span>SYS.STATUS: OPERATIONAL [CALIBRATE]</span>
            </button>
            <span className="text-border-active">|</span>
            <span>ESTD. 2006 // ANIL KUMAR</span>
            <span className="text-border-active hidden lg:inline">|</span>
            <span className="hidden lg:inline flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-brand-red" />
              <span>UDYAM: {companyInfo.udyam.registrationNumber} &bull; GSTIN: {companyInfo.gstin}</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-text-secondary hidden md:inline-flex">
              <MapPin className="w-3 h-3 text-brand-red" />
              MAYAPURI INDL. AREA, NEW DELHI
            </span>
            <span className="text-border-active hidden md:inline">|</span>
            <a 
              href={`tel:${companyInfo.phone}`}
              className="hover:text-brand-red transition-colors flex items-center gap-1 text-text-secondary"
            >
              <span>DIRECT: {companyInfo.formattedPhone}</span>
            </a>
          </div>
        </div>
      </aside>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-void/90 backdrop-blur-md border-b border-border-active shadow-2xl py-2.5'
            : 'bg-void border-b border-border-subtle py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Company Brand Logo */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '#root')}
            className="flex items-center gap-3 group"
          >
            <div className="border-l-2 border-brand-red pl-3 flex flex-col">
              <span className="font-display text-lg sm:text-xl font-bold tracking-tight uppercase text-text-primary group-hover:text-brand-red transition-colors">
                {companyInfo.name}
              </span>
              <span className="font-mono text-[9px] text-text-dim tracking-widest uppercase">
                DIE &bull; MOULD &bull; MANUFACTURING &bull; ESTD 2006
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-mono text-xs uppercase tracking-wider text-text-muted hover:text-text-primary hover:border-b-2 hover:border-brand-red pb-1 transition-all duration-150"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Trailing Action Cluster */}
          <div className="flex items-center gap-2.5">
            {/* Elegant Theme Toggle Button */}
            <ThemeToggle />

            {/* WhatsApp CTA */}
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-bright transition-colors font-mono text-xs"
              title="Chat with Anurag / Anil Kumar on WhatsApp"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#22C55E]" />
              <span>WhatsApp</span>
            </a>

            {/* Primary Quote CTA */}
            <button
              onClick={onOpenQuote}
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand-red text-white hover:bg-brand-red-bright font-mono text-xs font-semibold uppercase tracking-wider transition-colors chamfer-cut-sm shadow-lg shadow-brand-red/20"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-border-subtle text-text-secondary hover:text-text-primary hover:border-brand-red lg:hidden transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[60px] z-40 bg-void/98 backdrop-blur-xl border-b border-border-subtle lg:hidden flex flex-col p-6 animate-fadeIn overflow-y-auto">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3 mb-4">
            <span className="font-mono text-[10px] text-brand-red uppercase tracking-widest">
              // NAVIGATION MENU
            </span>
            <ThemeToggle />
          </div>

          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-display text-lg uppercase tracking-wide text-text-secondary hover:text-brand-red border-b border-border-subtle/50 pb-2 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="mt-6 pt-4 border-t border-border-subtle flex flex-col gap-2.5 font-mono text-xs">
            <div className="text-[10px] text-text-dim">
              MAYAPURI INDL. AREA &bull; GSTIN: {companyInfo.gstin}
            </div>
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-surface border border-border-subtle text-text-primary hover:border-brand-red transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#22C55E]" />
              <span>WhatsApp Direct Enquiry</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-red text-white font-semibold uppercase tracking-wider"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
