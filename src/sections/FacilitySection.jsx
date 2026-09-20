import React, { useState } from 'react';
import { Factory, Cpu, Layers, Wrench, Shield, CheckCircle2, ChevronRight, Zap } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ImagePlaceholder from '../components/ImagePlaceholder';
import { companyInfo } from '../data/companyData';

export default function FacilitySection() {
  const [selectedMachine, setSelectedMachine] = useState(companyInfo.machinesList[0]);
  const [activeTab, setActiveTab] = useState("ALL");

  const categories = [
    { id: "ALL", label: "All Machinery" },
    { id: "VMC", label: "CNC / VMC Centers" },
    { id: "EDM", label: "EDM & Wirecut" },
    { id: "CONVENTIONAL", label: "Tool Room Conventional" },
    { id: "MOULDING", label: "Injection Moulding" }
  ];

  const filteredMachines = activeTab === "ALL"
    ? companyInfo.machinesList
    : companyInfo.machinesList.filter(m => m.category === activeTab);

  return (
    <section id="facility" className="py-20 border-b border-border-subtle bg-surface-subtle transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="MANUFACTURING INFRASTRUCTURE // MAYAPURI INDUSTRIAL AREA"
          title="Machine Facilities & Technical Specifications"
          subtitle="Precision CNC vertical machining centers, ZNC spark erosion, wirecut, conventional tool room machines, and injection moulding presses operated by skilled technicians."
        />

        {/* Visual High-Impact Statistics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border-subtle bg-surface border border-border-active mb-12 shadow-xl">
          {companyInfo.stats.map((stat, idx) => (
            <div key={idx} className="p-6 sm:p-8 flex flex-col justify-between group hover:bg-surface-elevated transition-colors">
              <div className="flex justify-between items-start mb-4">
                <span className="font-mono text-[10px] text-brand-red uppercase tracking-wider">
                  {stat.metricRef}
                </span>
                <span className="w-1.5 h-1.5 bg-brand-red opacity-60"></span>
              </div>
              <div>
                <div className="font-display text-4xl sm:text-5xl font-bold uppercase text-text-primary tracking-tight mb-1">
                  {stat.value} {stat.unit && <span className="text-xl sm:text-2xl text-brand-red">{stat.unit}</span>}
                </div>
                <div className="font-mono text-xs text-brand-red uppercase font-semibold mb-1">
                  {stat.label}
                </div>
                <p className="font-sans text-xs text-text-muted">
                  {stat.subtext}
                </p>
              </div>
              <div className="w-full h-0.5 bg-border-subtle mt-6 group-hover:bg-brand-red transition-colors" />
            </div>
          ))}
        </div>

        {/* Machine Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pb-3 border-b border-border-subtle">
          <span className="font-mono text-xs text-text-dim uppercase mr-2 hidden sm:inline">
            FILTER MACHINERY:
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors border ${
                activeTab === cat.id
                  ? 'bg-brand-red border-brand-red text-white font-semibold'
                  : 'bg-surface border-border-subtle text-text-muted hover:text-text-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Main Machine Facilities Showcase Grid with Real Photos & Verified Specs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {filteredMachines.map((machine) => (
            <div
              key={machine.id}
              onClick={() => setSelectedMachine(machine)}
              className={`bg-surface border p-4 flex flex-col justify-between group transition-all duration-200 cursor-pointer ${
                selectedMachine.id === machine.id ? 'border-brand-red shadow-lg' : 'border-border-subtle hover:border-brand-red/60'
              }`}
            >
              <div>
                {/* Machine Real Photo from Canva */}
                <div className="relative mb-3">
                  <ImagePlaceholder
                    label={machine.name}
                    category={machine.badge}
                    aspectRatio="aspect-[4/3]"
                    heightClass="h-44"
                    imageSrc={machine.image}
                    alt={machine.name}
                  />
                </div>

                <div className="flex justify-between items-center font-mono text-[10px] text-text-dim mb-1.5">
                  <span className="text-brand-red font-semibold">{machine.badge}</span>
                  <span className="uppercase">{machine.category}</span>
                </div>

                <h4 className="font-display text-base font-bold uppercase text-text-primary mb-2 group-hover:text-brand-red transition-colors leading-snug">
                  {machine.name}
                </h4>

                <p className="font-sans text-xs text-text-muted leading-relaxed line-clamp-2 mb-4">
                  {machine.desc}
                </p>

                {/* Key Spec Snippets */}
                <div className="bg-surface-subtle p-2.5 border border-border-subtle space-y-1 font-mono text-[11px]">
                  {Object.entries(machine.specs).slice(0, 3).map(([key, val]) => (
                    <div key={key} className="flex justify-between items-center text-text-secondary">
                      <span className="text-text-dim uppercase text-[10px]">{key}:</span>
                      <span className="text-text-primary font-medium">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border-subtle flex justify-between items-center font-mono text-[11px] text-text-dim group-hover:text-brand-red transition-colors">
                <span>INSPECT SPECS</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        {/* Selected Machine Full Specification Inspector Box */}
        {selectedMachine && (
          <div className="bg-surface border border-border-active p-6 sm:p-8 crosshair-corner shadow-2xl mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Machine Image Viewport */}
              <div className="lg:col-span-5">
                <div className="font-mono text-xs text-brand-red uppercase tracking-wider mb-2">
                  // MACHINE VIEWPORT: {selectedMachine.badge}
                </div>
                <ImagePlaceholder
                  label={selectedMachine.name}
                  category={selectedMachine.badge}
                  aspectRatio="aspect-[4/3]"
                  heightClass="h-64 sm:h-80"
                  imageSrc={selectedMachine.image}
                  alt={selectedMachine.name}
                />
              </div>

              {/* Machine Technical Readouts */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-brand-red uppercase mb-1">
                    <span>{selectedMachine.category} SPECIFICATION</span>
                    <span className="text-border-active">|</span>
                    <span className="text-text-dim">ACTIVE IN MAYAPURI PLANT</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-text-primary tracking-tight">
                    {selectedMachine.name}
                  </h3>
                  <p className="font-sans text-sm text-text-muted mt-2 leading-relaxed">
                    {selectedMachine.desc}
                  </p>
                </div>

                {/* Full Spec Table */}
                <div className="pt-2">
                  <div className="font-mono text-xs text-text-dim uppercase tracking-wider mb-2">
                    EXACT SPECIFICATIONS & PARAMETERS (FROM CATALOGUE)
                  </div>
                  <div className="bg-surface-subtle border border-border-subtle divide-y divide-border-subtle font-mono text-xs">
                    {Object.entries(selectedMachine.specs).map(([key, val]) => (
                      <div key={key} className="p-2.5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                        <span className="text-text-dim uppercase text-[11px]">{key}</span>
                        <span className="text-text-primary font-semibold text-right">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Future Machinery & Expansion Plan (from Slide 17 of Canva) */}
        <div className="p-6 bg-surface border border-border-subtle">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border-subtle pb-3 mb-6">
            <div className="flex items-center gap-2 font-mono text-xs text-brand-red uppercase tracking-widest font-semibold">
              <Zap className="w-4 h-4 text-brand-red" />
              <span>NEXT STEPS & FUTURE EXPANSION MACHINERY</span>
            </div>
            <span className="font-mono text-[10px] text-text-dim">
              CAPACITY UPGRADES
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 font-mono text-xs">
            {companyInfo.futurePlanMachines.map((fm, idx) => (
              <div key={idx} className="p-4 bg-surface-subtle border border-border-subtle flex flex-col justify-between">
                <div>
                  <span className="text-brand-red text-[10px] block font-bold mb-1">0{idx + 1} // PLANNED</span>
                  <span className="text-text-primary font-bold block mb-1 uppercase font-display text-sm">{fm.name}</span>
                  <span className="text-text-dim text-[10px] block mb-2">{fm.category}</span>
                  <p className="font-sans text-[11px] text-text-muted leading-relaxed">
                    {fm.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
