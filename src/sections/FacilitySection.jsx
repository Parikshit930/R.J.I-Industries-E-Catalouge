import React, { useState } from 'react';
import { Factory, Cpu, Layers, Wrench, Shield, CheckCircle2, Monitor, ChevronRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ImagePlaceholder from '../components/ImagePlaceholder';
import { companyInfo } from '../data/companyData';

export default function FacilitySection() {
  const [activeMainTab, setActiveMainTab] = useState("MACHINES"); // "MACHINES" or "SOFTWARE"
  const [activeMachineCategory, setActiveMachineCategory] = useState("ALL");
  const [selectedMachine, setSelectedMachine] = useState(companyInfo.machinesList[0]);

  const categories = [
    { id: "ALL", label: "All Machinery" },
    { id: "VMC", label: "CNC / VMC Centers" },
    { id: "TURNING", label: "CNC Turning Centres" },
    { id: "EDM", label: "EDM & Wirecut" },
    { id: "CONVENTIONAL", label: "Tool Room Conventional" },
    { id: "MOULDING", label: "Injection Moulding" }
  ];

  const filteredMachines = activeMachineCategory === "ALL"
    ? companyInfo.machinesList
    : companyInfo.machinesList.filter(m => m.category === activeMachineCategory);

  return (
    <section id="facility" className="py-12 sm:py-16 border-b border-border-subtle bg-surface-subtle transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="MANUFACTURING INFRASTRUCTURE // MAYAPURI INDUSTRIAL AREA"
          title="Plant Machinery & CAD/CAM Facility"
          subtitle="400 Gaj precision toolroom equipped with HAAS VMCs, ZNC EDM, wirecut, 110T injection moulding press, and advanced Siemens NX & Cimatron workstations."
        />

        {/* Primary View Toggle: Shopfloor Machines vs CAD/CAM Software */}
        <div className="flex items-center justify-between border-b border-border-subtle pb-3 mb-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveMainTab("MACHINES")}
              className={`px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all border ${
                activeMainTab === "MACHINES"
                  ? "bg-brand-red border-brand-red text-white font-bold shadow-sm"
                  : "bg-surface border-border-subtle text-text-muted hover:text-text-primary"
              }`}
            >
              Shopfloor Machinery ({companyInfo.machinesList.length})
            </button>
            <button
              onClick={() => setActiveMainTab("SOFTWARE")}
              className={`px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all border ${
                activeMainTab === "SOFTWARE"
                  ? "bg-brand-red border-brand-red text-white font-bold shadow-sm"
                  : "bg-surface border-border-subtle text-text-muted hover:text-text-primary"
              }`}
            >
              CAD / CAM Workstations ({companyInfo.softwareStack.length})
            </button>
          </div>

          <span className="font-mono text-[10px] text-text-dim hidden sm:inline">
            400 GAJ FACILITY &bull; 20 SKILLED OPERATORS &bull; MAYAPURI PHASE-2
          </span>
        </div>

        {/* VIEW 1: SHOPFLOOR MACHINERY */}
        {activeMainTab === "MACHINES" && (
          <div>
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveMachineCategory(cat.id);
                    const matched = cat.id === "ALL" ? companyInfo.machinesList[0] : companyInfo.machinesList.find(m => m.category === cat.id);
                    if (matched) setSelectedMachine(matched);
                  }}
                  className={`px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors border ${
                    activeMachineCategory === cat.id
                      ? "bg-surface-elevated border-brand-red text-text-primary font-semibold"
                      : "bg-surface border-border-subtle text-text-dim hover:text-text-secondary"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Split Screen: Machine Selector on Left + Detailed Inspector on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Machine Cards List */}
              <div className="lg:col-span-5 space-y-2 max-h-[500px] overflow-y-auto pr-1">
                {filteredMachines.map((machine) => {
                  const isSelected = selectedMachine.id === machine.id;
                  return (
                    <div
                      key={machine.id}
                      onClick={() => setSelectedMachine(machine)}
                      className={`p-3 border transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? "bg-surface-elevated border-brand-red shadow-sm"
                          : "bg-surface border-border-subtle hover:border-border-active"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-brand-red font-bold">{machine.id}</span>
                          <span className="font-display text-sm font-bold uppercase text-text-primary">
                            {machine.name}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-text-dim block mt-0.5">
                          {machine.type} &bull; {machine.make}
                        </span>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? "text-brand-red translate-x-1" : "text-text-dim"}`} />
                    </div>
                  );
                })}
              </div>

              {/* Active Machine Inspection Details */}
              <div className="lg:col-span-7 bg-surface border border-border-active p-5 crosshair-corner shadow-xl">
                <div className="flex justify-between items-center border-b border-border-subtle pb-3 mb-4 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-brand-red" />
                    <span className="text-text-primary font-bold">{selectedMachine.name}</span>
                  </div>
                  <span className="text-brand-red font-semibold">{selectedMachine.id}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-6">
                    <ImagePlaceholder
                      label={selectedMachine.name}
                      category={selectedMachine.type}
                      aspectRatio="aspect-[4/3]"
                      heightClass="h-56"
                      imageSrc={selectedMachine.image}
                      alt={selectedMachine.name}
                    />
                  </div>

                  <div className="sm:col-span-6 space-y-3">
                    <p className="font-sans text-xs text-text-secondary leading-relaxed">
                      {selectedMachine.desc || selectedMachine.description}
                    </p>

                    <div className="p-3 bg-surface-subtle border border-border-subtle space-y-1.5 font-mono text-xs">
                      {selectedMachine.specs && typeof selectedMachine.specs === 'object' ? (
                        Object.entries(selectedMachine.specs).slice(0, 5).map(([k, v], sIdx) => (
                          <div key={sIdx} className="flex justify-between text-[11px] gap-2">
                            <span className="text-text-dim uppercase flex-shrink-0">{k}:</span>
                            <strong className="text-text-primary text-right truncate">{v}</strong>
                          </div>
                        ))
                      ) : (
                        <div className="flex justify-between">
                          <span className="text-text-dim">CAPACITY/SPEC:</span>
                          <strong className="text-text-primary">{selectedMachine.capacity}</strong>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* VIEW 2: CAD / CAM SOFTWARE WORKSTATIONS */}
        {activeMainTab === "SOFTWARE" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {companyInfo.softwareStack.map((tool, idx) => (
              <div
                key={idx}
                className="bg-surface border border-border-subtle p-4 flex flex-col justify-between group hover:border-brand-red transition-all shadow-sm"
              >
                <div>
                  <div className="flex justify-between items-center font-mono text-[10px] text-text-dim border-b border-border-subtle pb-2 mb-3">
                    <span className="text-brand-red font-semibold">SUITE 0{idx + 1}</span>
                    <span className="text-text-dim">DIGITAL CAD/CAM</span>
                  </div>

                  <div className="flex items-center gap-2 mb-1">
                    <Monitor className="w-4 h-4 text-brand-red" />
                    <h3 className="font-display text-base font-bold uppercase text-text-primary">
                      {tool.name}
                    </h3>
                  </div>

                  <span className="font-mono text-[11px] text-text-dim uppercase tracking-wider block mb-2">
                    {tool.role}
                  </span>

                  <p className="font-sans text-xs text-text-muted leading-relaxed mb-4">
                    {tool.description}
                  </p>

                  <div className="space-y-1.5 pt-3 border-t border-border-subtle font-mono text-[11px] text-text-secondary">
                    {tool.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-brand-red flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-2 border-t border-border-subtle font-mono text-[9px] text-text-dim uppercase">
                  STATUS: ACTIVE DIGITAL WORKSTATION
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
