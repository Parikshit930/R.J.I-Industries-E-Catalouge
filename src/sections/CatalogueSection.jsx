import React, { useState } from 'react';
import { MessageSquare, ExternalLink, Filter, ArrowRight, ShieldCheck } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ImagePlaceholder from '../components/ImagePlaceholder';
import { catalogueCategories, catalogueItems } from '../data/catalogueData';
import { companyInfo } from '../data/companyData';

export default function CatalogueSection({ onSelectItem, onOpenQuote }) {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [isScanning, setIsScanning] = useState(false);

  const handleCategoryChange = (catId) => {
    if (catId === activeCategory) return;
    setIsScanning(true);
    setActiveCategory(catId);
    setTimeout(() => {
      setIsScanning(false);
    }, 200);
  };

  const filteredItems = activeCategory === "ALL"
    ? catalogueItems
    : catalogueItems.filter(item => item.category === activeCategory);

  const getProductWhatsAppUrl = (item) => {
    return `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
      `Hello R.J.I ENGG. WORKS,\n\nI am interested in:\n${item.name} (${item.sku})\n\nI would like to know more about availability, specifications, pricing and development possibilities.\n\nPlease contact me regarding this requirement.`
    )}`;
  };

  return (
    <section id="catalogue" className="py-12 sm:py-16 border-b border-border-subtle bg-void transition-colors duration-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="DIGITAL E-CATALOGUE // MOULDS & COMPONENTS"
          title="Digital Product & Tooling Catalogue"
          subtitle="Explore our verified portfolio of precision plastic injection moulds, core/cavity tooling blocks, chassis components, and automotive mouldings."
        />

        {/* Filter Navigation Tabs & Telemetry Status */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-border-subtle">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 font-mono text-xs text-text-dim mr-2 hidden sm:flex">
              <Filter className="w-3.5 h-3.5 text-brand-red" />
              <span>FILTER:</span>
            </div>

            {catalogueCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-150 border ${
                  activeCategory === cat.id
                    ? 'bg-brand-red border-brand-red text-white font-semibold shadow-md'
                    : 'bg-surface border-border-subtle text-text-muted hover:text-text-primary hover:border-border-bright'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="font-mono text-xs text-text-dim flex items-center gap-2">
            <span className={`w-2 h-2 ${isScanning ? 'bg-amber-400 animate-ping' : 'bg-[#22C55E]'}`} />
            <span className="hidden sm:inline">
              {isScanning ? "RE-CALIBRATING SPECS..." : `DISPLAYING ${filteredItems.length} VERIFIED ENTRIES`}
            </span>
          </div>
        </div>

        {/* Catalogue Cards Grid with Laser Scan Aperture */}
        <div className="relative">
          {/* Laser Scanning Line Sweep */}
          {isScanning && (
            <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden bg-brand-red/5">
              <div className="w-full h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-90 animate-laser-scan shadow-[0_0_15px_rgba(211,47,47,0.8)]" />
            </div>
          )}

          <div 
            key={activeCategory} 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          >
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                style={{ animationDelay: `${index * 50}ms` }}
                className="bg-surface border border-border-subtle flex flex-col justify-between group hover:border-brand-red transition-all duration-200 shadow-sm animate-fadeInUp crosshair-corner"
              >
              {/* Image Viewport Slot with Real Photo */}
              <div className="relative">
                <ImagePlaceholder
                  label={item.name}
                  category={item.categoryLabel}
                  aspectRatio="aspect-video"
                  heightClass="h-48"
                  imageSrc={item.image}
                  alt={item.name}
                  interactive={true}
                  onClick={() => onSelectItem(item)}
                />
              </div>

              {/* Card Content */}
              <div className="p-5 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex justify-between items-center font-mono text-[10px] text-brand-red uppercase mb-2">
                    <span>{item.sku}</span>
                    <span className="text-text-dim border border-border-subtle px-1.5 py-0.5">
                      {item.categoryLabel}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold uppercase text-text-primary tracking-tight mb-2 group-hover:text-brand-red transition-colors">
                    {item.name}
                  </h3>

                  <p className="font-sans text-xs text-text-muted leading-relaxed line-clamp-2 mb-3">
                    {item.shortDesc}
                  </p>

                  {/* Applications Snippet */}
                  <div className="p-2.5 bg-surface-subtle border border-border-subtle mb-4">
                    <span className="block font-mono text-[10px] text-text-dim uppercase">
                      Target Applications
                    </span>
                    <span className="font-sans text-xs text-text-secondary line-clamp-1 mt-0.5">
                      {item.applications}
                    </span>
                  </div>
                </div>

                {/* Card Bottom Actions */}
                <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectItem(item)}
                    className="font-mono text-xs text-text-secondary hover:text-text-primary flex items-center gap-1 transition-colors"
                  >
                    <span>Quick Specs</span>
                    <ExternalLink className="w-3 h-3 text-brand-red" />
                  </button>

                  <a
                    href={getProductWhatsAppUrl(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-brand-red hover:bg-brand-red-bright text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-colors chamfer-cut-sm shadow-sm"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Enquire Now</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>

        {/* Catalogue Footer CTA */}
        <div className="p-6 bg-surface border border-border-active flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="font-mono text-xs text-text-secondary">
            <div className="text-text-primary font-semibold">NEED CUSTOM MOULDING OR JOB WORK NOT LISTED IN THE CATALOGUE?</div>
            <div className="text-text-dim text-[11px] mt-0.5">
              We manufacture custom injection moulds, press tools, and components directly to your 2D/3D CAD specifications.
            </div>
          </div>
          <button
            onClick={onOpenQuote}
            className="px-6 py-2.5 bg-surface-elevated border border-border-active hover:border-brand-red text-text-primary font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <span>Request Custom Tooling Quote</span>
            <ArrowRight className="w-3.5 h-3.5 text-brand-red" />
          </button>
        </div>

      </div>
    </section>
  );
}
