import React from 'react';
import { 
  Lightbulb, 
  Cpu, 
  Box, 
  Layers, 
  Wrench, 
  Compass, 
  Shapes, 
  ShieldAlert, 
  Settings, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { capabilities } from '../data/capabilitiesData';

const iconMap = {
  Lightbulb,
  Cpu,
  Box,
  Layers,
  Wrench,
  Compass,
  Shapes,
  ShieldAlert,
  Settings,
  CheckCircle2
};

export default function CapabilitiesSection({ onSelectCapability }) {
  return (
    <section id="capabilities" className="py-20 border-b border-border-subtle bg-void grid-draft-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="CAPABILITIES MATRIX // 10 DISCIPLINES"
          title="Engineered Capabilities & Tooling Scope"
          subtitle="Comprehensive in-house tooling, engineering, and manufacturing capabilities built to serve demanding B2B industrial clients."
        />

        {/* 10 Precision Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {capabilities.map((cap) => {
            const IconComponent = iconMap[cap.icon] || Settings;

            return (
              <div
                key={cap.id}
                onClick={() => onSelectCapability && onSelectCapability(cap)}
                className="bg-surface border border-border-subtle p-5 flex flex-col justify-between group hover:border-brand-red hover:bg-surface-elevated transition-all duration-200 cursor-pointer relative crosshair-corner"
              >
                {/* Top Number & Inline Icon */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-mono text-xs text-brand-red font-bold tracking-wider">
                      {cap.id}
                    </span>
                    <IconComponent className="w-4 h-4 text-brand-red/80 group-hover:text-brand-red transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-base font-semibold uppercase text-text-primary tracking-tight mb-2 group-hover:text-brand-red transition-colors">
                    {cap.title}
                  </h3>

                  {/* Short Description */}
                  <p className="font-sans text-xs text-text-muted leading-relaxed mb-2.5">
                    {cap.shortDesc}
                  </p>

                  {/* Detailed Engineering Context */}
                  <p className="font-sans text-[11px] text-text-dim leading-relaxed mb-4">
                    {cap.details}
                  </p>
                </div>

                {/* Bottom Trigger */}
                <div className="pt-3 border-t border-border-subtle flex items-center justify-between font-mono text-[10px] text-text-dim group-hover:text-text-primary transition-colors">
                  <span>{cap.ref}</span>
                  <div className="flex items-center gap-1 text-brand-red">
                    <span className="uppercase text-[9px] tracking-wider">Inspect</span>
                    <ArrowUpRight className="w-3 h-3 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
