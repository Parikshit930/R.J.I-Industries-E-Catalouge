import React, { useState } from 'react';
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
  ArrowUpRight,
  ArrowRight,
  Workflow
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { capabilities } from '../data/capabilitiesData';
import { workflowSteps } from '../data/processData';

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

export default function CapabilitiesSection({ onSelectCapability, onOpenQuote }) {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = workflowSteps[activeStep];

  return (
    <section id="capabilities" className="py-12 sm:py-16 border-b border-border-subtle bg-void grid-draft-subtle transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="WORKFLOW & CAPABILITIES // CONCEPT TO PRODUCTION"
          title="Engineering Workflow & Core Capabilities"
          subtitle="From initial concept and 3D CAD mould development to precision tooling, prototyping, and final injection manufacturing."
        />

        {/* 6-Phase Interactive Pipeline Banner */}
        <div className="bg-surface border border-border-active p-4 sm:p-6 mb-10 crosshair-corner shadow-lg">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3 mb-4">
            <div className="flex items-center gap-2 font-mono text-xs text-brand-red font-semibold uppercase tracking-wider">
              <Workflow className="w-4 h-4" />
              <span>END-TO-END INDUSTRIAL WORKFLOW PIPELINE</span>
            </div>
            <span className="font-mono text-[10px] text-text-dim hidden sm:inline">
              SELECT ANY PHASE FOR INSTANT SPECIFICATION
            </span>
          </div>

          {/* Stepper Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-4">
            {workflowSteps.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.step}
                  onClick={() => setActiveStep(idx)}
                  className={`p-2.5 text-left transition-all border font-mono text-xs ${
                    isActive 
                      ? 'bg-surface-elevated border-brand-red shadow-sm' 
                      : 'bg-surface-subtle border-border-subtle hover:border-border-active'
                  }`}
                >
                  <div className="flex justify-between items-center text-[10px] mb-1">
                    <span className={`font-bold ${isActive ? 'text-brand-red' : 'text-text-dim'}`}>
                      {step.step}
                    </span>
                    <span className="text-text-dim text-[9px] uppercase">
                      {step.title}
                    </span>
                  </div>
                  <span className={`block font-semibold text-[11px] truncate ${isActive ? 'text-text-primary' : 'text-text-secondary'}`}>
                    {step.subtitle.split('&')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Phase Summary Bar */}
          <div className="p-3.5 bg-surface-subtle border border-border-subtle flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-start md:items-center gap-2.5">
              <span className="px-2 py-0.5 bg-brand-red text-white font-mono font-bold text-[10px]">
                {currentStep.step} {currentStep.title.toUpperCase()}
              </span>
              <p className="font-sans text-text-secondary leading-snug">
                {currentStep.description}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-border-subtle font-mono text-[11px]">
              <span className="text-text-dim hidden lg:inline">DELIVERABLES:</span>
              <span className="text-text-primary font-semibold">
                {currentStep.keyOutputs.join(' • ')}
              </span>
            </div>
          </div>
        </div>

        {/* 10 Precision Capabilities Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {capabilities.map((cap) => {
            const IconComponent = iconMap[cap.icon] || Settings;

            return (
              <div
                key={cap.id}
                onClick={() => onSelectCapability && onSelectCapability(cap)}
                className="bg-surface border border-border-subtle p-3.5 flex flex-col justify-between group hover:border-brand-red hover:bg-surface-elevated transition-all duration-200 cursor-pointer relative shadow-sm"
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-mono text-[11px] text-brand-red font-bold">
                      {cap.id}
                    </span>
                    <IconComponent className="w-3.5 h-3.5 text-brand-red/80 group-hover:text-brand-red transition-colors" />
                  </div>

                  <h3 className="font-display text-xs font-bold uppercase text-text-primary tracking-tight mb-1 group-hover:text-brand-red transition-colors">
                    {cap.title}
                  </h3>

                  <p className="font-sans text-[11px] text-text-muted leading-tight mb-2 line-clamp-2">
                    {cap.shortDesc}
                  </p>
                </div>

                <div className="pt-2 border-t border-border-subtle flex items-center justify-between font-mono text-[9px] text-text-dim group-hover:text-text-primary transition-colors">
                  <span>{cap.ref}</span>
                  <div className="flex items-center gap-0.5 text-brand-red">
                    <span className="uppercase tracking-wider">Inspect</span>
                    <ArrowUpRight className="w-2.5 h-2.5" />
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
