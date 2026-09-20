import React, { useState } from 'react';
import { Layers, Crosshair } from 'lucide-react';

/**
 * ImagePlaceholder
 * High-precision industrial blueprint viewport. Automatically renders real photograph
 * when imageSrc exists, and falls back to a CAD drafting layout if unavailable.
 */
export default function ImagePlaceholder({
  label = "INDUSTRIAL CAD VIEWPORT",
  category = "RJI SPEC",
  aspectRatio = "aspect-video",
  imageSrc = null,
  alt = "Industrial Viewport",
  heightClass = "h-64 sm:h-80",
  interactive = false,
  onClick = null
}) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const hasRealImage = imageSrc && !imageError;

  return (
    <div 
      onClick={onClick}
      className={`relative w-full ${aspectRatio} ${heightClass} overflow-hidden bg-surface-subtle border border-border-subtle group ${interactive ? 'cursor-pointer' : ''}`}
    >
      {/* Corner crosshairs */}
      <span className="absolute top-1 left-1.5 font-mono text-[10px] text-brand-red opacity-80 select-none z-10">+</span>
      <span className="absolute top-1 right-1.5 font-mono text-[10px] text-brand-red opacity-80 select-none z-10">+</span>
      <span className="absolute bottom-1 left-1.5 font-mono text-[10px] text-brand-red opacity-80 select-none z-10">+</span>
      <span className="absolute bottom-1 right-1.5 font-mono text-[10px] text-brand-red opacity-80 select-none z-10">+</span>

      {hasRealImage && (
        <img
          src={imageSrc}
          alt={alt}
          onError={() => setImageError(true)}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          loading="lazy"
        />
      )}

      {/* Engineering Blueprint Vector Background (Rendered when no image or image is loading) */}
      {(!hasRealImage || !imageLoaded) && (
        <div className="absolute inset-0 flex flex-col justify-between p-4 grid-draft-subtle bg-surface-subtle">
          {/* Top Telemetry Header */}
          <div className="flex justify-between items-center text-[10px] font-mono text-text-muted border-b border-border-subtle/70 pb-2">
            <div className="flex items-center gap-1.5 text-text-secondary">
              <Layers className="w-3 h-3 text-brand-red" />
              <span className="tracking-widest uppercase">{label}</span>
            </div>
            <span className="px-1.5 py-0.5 bg-surface-elevated text-brand-red border border-border-subtle font-mono text-[9px] uppercase tracking-wider">
              {category}
            </span>
          </div>

          {/* Central Precision Reticle Motif */}
          <div className="self-center my-auto flex flex-col items-center justify-center relative">
            <div className="w-20 h-20 sm:w-24 sm:h-24 border border-border-active border-dashed flex items-center justify-center relative group-hover:border-brand-red transition-colors">
              <div className="w-full h-[1px] bg-brand-red/30"></div>
              <div className="h-full w-[1px] bg-brand-red/30 absolute"></div>
              
              <div className="w-10 h-10 border border-border-subtle rounded-none flex items-center justify-center bg-surface/80 backdrop-blur-sm z-10 group-hover:border-brand-red/60 transition-colors">
                <Crosshair className="w-4 h-4 text-brand-red opacity-80 group-hover:rotate-45 transition-transform duration-500" />
              </div>

              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-surface px-1 text-[8px] font-mono text-text-muted border border-border-subtle uppercase">
                DATUM 0,0
              </div>
            </div>

            <div className="mt-2 text-center">
              <span className="text-xs font-mono tracking-wider text-text-secondary uppercase block font-medium">
                {label}
              </span>
            </div>
          </div>

          {/* Bottom Coordinate Readout */}
          <div className="flex justify-between items-end text-[9px] font-mono text-text-dim border-t border-border-subtle/70 pt-2">
            <div>[X: 1420.50] [Y: 820.10]</div>
            <div className="text-brand-red">RJI TOOLROOM SPEC</div>
            <div>[Z: 640.00]</div>
          </div>
        </div>
      )}

      {/* Subtle border highlight on hover */}
      <div className="absolute inset-0 border border-transparent group-hover:border-brand-red/50 transition-colors pointer-events-none" />
    </div>
  );
}
