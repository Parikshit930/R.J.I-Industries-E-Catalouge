import React from 'react';

export default function SectionHeader({
  badge = "MODULE",
  title,
  subtitle,
  description,
  align = "left",
  rightElement = null
}) {
  const isCenter = align === "center";

  return (
    <div className={`mb-12 md:mb-16 border-b border-border-subtle pb-6 ${isCenter ? 'text-center' : ''}`}>
      <div className={`flex flex-col ${isCenter ? 'items-center' : 'md:flex-row md:items-end md:justify-between'} gap-4`}>
        <div className="max-w-3xl">
          {/* Index & Badge */}
          <div className={`flex items-center gap-2 font-mono text-[11px] text-brand-red uppercase tracking-widest mb-2.5 ${isCenter ? 'justify-center' : ''}`}>
            <span className="w-1.5 h-1.5 bg-brand-red inline-block"></span>
            <span>{badge}</span>
          </div>

          {/* Main Title */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-semibold uppercase tracking-tight text-text-primary leading-tight">
            {title}
          </h2>

          {/* Subtitle / Description */}
          {(subtitle || description) && (
            <p className="mt-3 text-sm sm:text-base text-text-muted font-sans leading-relaxed max-w-2xl">
              {subtitle || description}
            </p>
          )}
        </div>

        {rightElement && (
          <div className="flex-shrink-0 mt-4 md:mt-0">
            {rightElement}
          </div>
        )}
      </div>
    </div>
  );
}
