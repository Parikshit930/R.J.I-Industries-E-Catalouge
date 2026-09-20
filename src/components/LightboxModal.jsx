import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import ImagePlaceholder from './ImagePlaceholder';

export default function LightboxModal({ item, items, onClose, onSelect }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item]);

  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % items.length;
    onSelect(items[nextIdx]);
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + items.length) % items.length;
    onSelect(items[prevIdx]);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void/95 backdrop-blur-lg animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-surface border border-border-active p-6 shadow-2xl flex flex-col crosshair-corner"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex justify-between items-center border-b border-border-subtle pb-3 mb-4 font-mono text-xs">
          <div className="flex items-center gap-2 text-text-secondary">
            <span className="text-brand-red font-semibold">{item.meta || "RJI GALLERY"}</span>
            <span className="text-border-active">|</span>
            <span className="uppercase text-text-muted">{item.categoryLabel || item.category}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-text-dim text-[11px]">
              {currentIndex + 1} OF {items.length}
            </span>
            <button
              onClick={onClose}
              className="p-1 border border-border-subtle text-text-muted hover:text-text-primary hover:border-brand-red transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Viewport */}
        <div className="relative w-full overflow-hidden bg-void border border-border-subtle mb-4">
          <ImagePlaceholder
            label={item.title}
            category={item.categoryLabel || item.category}
            aspectRatio="aspect-video"
            heightClass="h-72 sm:h-96 md:h-[450px]"
            imageSrc={item.imagePath || item.placeholderPath}
            alt={item.title}
          />

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-void/80 border border-border-subtle hover:border-brand-red text-text-primary transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-void/80 border border-border-subtle hover:border-brand-red text-text-primary transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Caption & Metadata */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-2 border-t border-border-subtle">
          <div>
            <h4 className="font-display text-base font-semibold uppercase text-text-primary">
              {item.title}
            </h4>
            <p className="text-xs text-text-muted font-sans mt-0.5 max-w-xl">
              {item.description}
            </p>
          </div>
          
          <div className="flex items-center gap-3 font-mono text-[10px]">
            {item.pdfPath && (
              <a
                href={item.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-brand-red hover:bg-brand-red-bright text-white uppercase font-semibold tracking-wider transition-colors chamfer-cut-sm shadow-sm"
              >
                Download Official PDF
              </a>
            )}
            <span className="text-text-dim uppercase tracking-wider">
              {item.meta || item.categoryLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
