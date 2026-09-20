import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronRight, Layers, Workflow } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { workflowSteps } from '../data/processData';

export default function ProcessSection({ onOpenQuote }) {
  const [activeStep, setActiveStep] = useState(0);
  const current = workflowSteps[activeStep];

  return (
    <section id="process" className="py-20 border-b border-border-subtle bg-surface-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="WORKFLOW PIPELINE // 06 PHASES"
          title="From Concept to Production"
          subtitle="One of our major core strengths: taking client ideas through meticulous engineering, 3D mould development, tooling, prototyping, and final manufacturing."
        />

        {/* Desktop Horizontal Interactive Timeline Tabs */}
        <div className="hidden lg:grid grid-cols-6 border border-border-active bg-surface mb-8">
          {workflowSteps.map((step, idx) => {
            const isActive = idx === activeStep;

            return (
              <button
                key={step.step}
                onClick={() => setActiveStep(idx)}
                className={`p-4 text-left transition-all duration-200 border-r border-border-subtle last:border-r-0 relative ${
                  isActive ? 'bg-surface-elevated border-b-2 border-b-brand-red' : 'hover:bg-surface-subtle'
                }`}
              >
                {/* Step indicator pip */}
                <div className="flex items-center justify-between font-mono text-xs mb-2">
                  <span className={`font-bold ${isActive ? 'text-brand-red' : 'text-text-dim'}`}>
                    {step.step}
                  </span>
                  <span className="text-[10px] text-text-dim">
                    {step.phase.split('//')[1]}
                  </span>
                </div>

                <div className={`font-display text-sm font-semibold uppercase tracking-tight ${
                  isActive ? 'text-text-primary' : 'text-text-muted'
                }`}>
                  {step.title}
                </div>

                {isActive && (
                  <div className="absolute -top-1 left-0 right-0 h-0.5 bg-brand-red" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Stage Detailed Inspection Matrix */}
        <div className="bg-surface border border-border-active p-6 sm:p-8 crosshair-corner shadow-2xl mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-brand-red uppercase tracking-widest">
                <span className="px-2 py-0.5 bg-surface-subtle border border-border-subtle font-semibold">
                  PHASE {current.step}
                </span>
                <span className="text-border-active">|</span>
                <span className="text-text-muted">{current.subtitle}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-bold uppercase text-text-primary tracking-tight">
                {current.step}. {current.title}
              </h3>

              <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed">
                {current.description}
              </p>

              {/* Key Outputs Checklist */}
              <div className="pt-4 border-t border-border-subtle">
                <div className="font-mono text-xs text-text-dim uppercase tracking-wider mb-3">
                  DELIVERABLES & TECHNICAL CHECKPOINTS
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                  {current.keyOutputs.map((out, oIdx) => (
                    <div key={oIdx} className="flex items-center gap-2 text-text-secondary bg-surface-subtle p-2 border border-border-subtle">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-red flex-shrink-0" />
                      <span>{out}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Meta & Navigation */}
            <div className="lg:col-span-5 bg-surface-subtle border border-border-subtle p-6 flex flex-col justify-between h-full space-y-6">
              <div>
                <div className="font-mono text-xs text-brand-red uppercase tracking-widest mb-2">
                  TOOLING CONTEXT
                </div>
                <div className="font-sans text-sm text-text-secondary leading-relaxed">
                  {current.toolingContext}
                </div>
              </div>

              <div className="p-3 bg-surface border border-border-subtle font-mono text-xs">
                <div className="text-text-dim text-[10px] uppercase">R.J.I ENGINEERING STRENGTH</div>
                <div className="text-text-primary mt-0.5 font-medium">Concept &rarr; 3D &rarr; Tool &rarr; Production</div>
              </div>

              {/* Step Navigation Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-border-subtle">
                <button
                  onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : workflowSteps.length - 1))}
                  className="px-3 py-1.5 border border-border-subtle hover:border-brand-red text-text-muted hover:text-text-primary font-mono text-xs uppercase"
                >
                  &larr; Prev
                </button>

                <span className="font-mono text-xs text-text-dim">
                  0{activeStep + 1} / 0{workflowSteps.length}
                </span>

                <button
                  onClick={() => setActiveStep((prev) => (prev + 1) % workflowSteps.length)}
                  className="px-3 py-1.5 border border-border-subtle hover:border-brand-red text-text-muted hover:text-text-primary font-mono text-xs uppercase"
                >
                  Next &rarr;
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* Mobile Vertical Flow Timeline */}
        <div className="lg:hidden space-y-3 font-mono">
          <div className="text-xs text-text-dim uppercase tracking-wider mb-2">
            TAP ANY STAGE TO INSPECT:
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {workflowSteps.map((step, idx) => (
              <button
                key={step.step}
                onClick={() => setActiveStep(idx)}
                className={`p-3 text-left border transition-colors ${
                  idx === activeStep 
                    ? 'border-brand-red bg-surface-elevated text-text-primary' 
                    : 'border-border-subtle bg-surface text-text-muted'
                }`}
              >
                <span className="text-brand-red text-xs block font-bold">{step.step}</span>
                <span className="text-xs uppercase font-medium">{step.title}</span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
