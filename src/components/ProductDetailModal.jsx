import React, { useEffect } from 'react';
import { X, MessageSquare, ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import { companyInfo } from '../data/companyData';
import ImagePlaceholder from './ImagePlaceholder';

export default function ProductDetailModal({ item, onClose, onOpenQuote }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  const productWhatsAppUrl = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
    `Hello R.J.I ENGG WORKS,\n\nI am interested in:\n${item.name || item.title}\n\nI would like to know more about availability, specifications, pricing and development possibilities.\n\nPlease contact me regarding this requirement.`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-surface border border-border-active p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh] crosshair-corner"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 border border-border-subtle text-text-muted hover:text-text-primary hover:border-brand-red transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="border-b border-border-subtle pb-4 mb-6">
          <div className="flex items-center gap-2 font-mono text-[11px] text-brand-red uppercase tracking-widest mb-1.5">
            <span>{item.sku || item.code || "RJI SPECIFICATION"}</span>
            <span className="text-border-active">|</span>
            <span className="text-text-muted">{item.category || "CAPABILITY"}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-display font-semibold uppercase text-text-primary">
            {item.name || item.title}
          </h3>
        </div>

        {/* Visual Viewport - only rendered if actual image exists */}
        {(item.image || item.imageSrc) && (
          <div className="mb-6">
            <ImagePlaceholder
              label={item.name || item.title}
              category={item.category || "ENGINEERING"}
              aspectRatio="aspect-video"
              heightClass="h-48 sm:h-60"
              imageSrc={item.image || item.imageSrc}
              alt={item.name || item.title}
            />
          </div>
        )}

        {/* Overview & Applications */}
        <div className="space-y-4 mb-6">
          <div>
            <h4 className="font-mono text-xs text-brand-red uppercase tracking-wider mb-1">
              Description & Engineering Scope
            </h4>
            <p className="text-sm text-text-secondary leading-relaxed font-sans">
              {item.fullDesc || item.description || item.shortDesc}
            </p>
          </div>

          {item.applications && (
            <div>
              <h4 className="font-mono text-xs text-text-muted uppercase tracking-wider mb-1">
                Typical Industrial Applications
              </h4>
              <p className="text-xs sm:text-sm text-text-secondary font-sans">
                {item.applications}
              </p>
            </div>
          )}

          {/* Technical Specifications */}
          {item.specs && (
            <div>
              <h4 className="font-mono text-xs text-brand-red uppercase tracking-wider mb-2">
                Technical Specifications & Tooling Parameters
              </h4>
              <div className="bg-surface-subtle border border-border-subtle divide-y divide-border-subtle font-mono text-xs">
                {Array.isArray(item.specs) ? (
                  item.specs.map((spec, idx) => (
                    <div key={idx} className="p-2.5 flex items-center gap-2 text-text-secondary">
                      <span className="w-1.5 h-1.5 bg-brand-red"></span>
                      <span>{spec}</span>
                    </div>
                  ))
                ) : (
                  Object.entries(item.specs).map(([key, val]) => (
                    <div key={key} className="p-2.5 flex justify-between items-center text-text-secondary">
                      <span className="text-text-dim uppercase">{key}</span>
                      <span className="text-text-primary font-medium">{val}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Actions Cluster */}
        <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              if (onOpenQuote) onOpenQuote();
            }}
            className="px-4 py-2.5 border border-border-subtle hover:border-brand-red text-text-secondary hover:text-text-primary font-mono text-xs uppercase tracking-wider transition-colors"
          >
            Open Quote Form
          </button>

          <a
            href={productWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-brand-red hover:bg-brand-red-bright text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-colors chamfer-cut-sm"
          >
            <MessageSquare className="w-4 h-4 text-white" />
            <span>Enquire on WhatsApp</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
