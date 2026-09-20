import React, { useState } from 'react';
import { Maximize2, Filter, Image as ImageIcon } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ImagePlaceholder from '../components/ImagePlaceholder';
import { galleryCategories, galleryItems } from '../data/galleryData';

export default function GallerySection({ onOpenLightbox }) {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const filteredItems = activeCategory === "ALL"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 border-b border-border-subtle bg-surface-subtle transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="FACILITY & WORK GALLERY // PHOTOGRAPHIC SHOWCASE"
          title="Company & Tool Room Gallery"
          subtitle="Explore authentic photographs of our Mayapuri Phase-2 plant, HAAS CNC machinery, ZNC EDM, wirecut, custom injection moulds, and manufactured parts."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pb-3 border-b border-border-subtle">
          <div className="flex items-center gap-1.5 font-mono text-xs text-text-dim mr-2 hidden sm:flex">
            <Filter className="w-3.5 h-3.5 text-brand-red" />
            <span>FILTER:</span>
          </div>

          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors border ${
                activeCategory === cat.id
                  ? 'bg-brand-red border-brand-red text-white font-semibold'
                  : 'bg-surface border-border-subtle text-text-muted hover:text-text-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Responsive Grid with Real Photos & Lightbox Interaction */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(item, filteredItems)}
              className="bg-surface border border-border-subtle p-3 flex flex-col justify-between group hover:border-brand-red transition-all duration-200 cursor-pointer crosshair-corner shadow-sm"
            >
              <div className="relative">
                <ImagePlaceholder
                  label={item.title}
                  category={item.categoryLabel}
                  aspectRatio="aspect-[4/3]"
                  heightClass="h-56"
                  imageSrc={item.imagePath}
                  alt={item.title}
                />

                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-void/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <div className="px-3 py-1.5 bg-surface border border-brand-red text-text-primary font-mono text-xs uppercase flex items-center gap-1.5 shadow-lg">
                    <Maximize2 className="w-3.5 h-3.5 text-brand-red" />
                    <span>Enlarge Image</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 px-1">
                <div className="flex justify-between items-center font-mono text-[10px] text-text-dim mb-1">
                  <span className="text-brand-red">{item.meta}</span>
                  <span className="uppercase">{item.categoryLabel}</span>
                </div>
                <h4 className="font-display text-sm font-semibold uppercase text-text-primary group-hover:text-brand-red transition-colors">
                  {item.title}
                </h4>
                <p className="font-sans text-xs text-text-muted mt-1 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
