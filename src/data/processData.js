export const workflowSteps = [
  {
    step: "01",
    phase: "PHASE // 01",
    title: "Concept",
    subtitle: "Customer Requirement & Feasibility",
    description: "Every project initiates with a deep dive into the customer's concept, target functionality, and initial sketches. We review part geometry, draft requirements, and manufacturing feasibility.",
    keyOutputs: [
      "Requirement Analysis",
      "DFM Feasibility Review",
      "Process Architecture Plan"
    ],
    toolingContext: "Initial client consultation & technical scoping"
  },
  {
    step: "02",
    phase: "PHASE // 02",
    title: "Engineering",
    subtitle: "Detailed Engineering Development",
    description: "Our engineering team develops rigorous 2D/3D design schematics, calculating wall thickness, draft angles, shrink factors, and structural ribs to ensure robust performance.",
    keyOutputs: [
      "Parametric Engineering Drawings",
      "Structural & Wall Optimization",
      "Tolerance Allocation"
    ],
    toolingContext: "Engineering review with CAD team"
  },
  {
    step: "03",
    phase: "PHASE // 03",
    title: "3D Development",
    subtitle: "3D Modelling & Mould Architecture",
    description: "Using high-end suites Siemens NX and Cimatron, we extract core and cavity blocks, design cooling paths, and configure the complete 3D mould assembly.",
    keyOutputs: [
      "Full 3D Mould Assembly",
      "Core & Cavity Digital Model",
      "Cooling & Ejection Layout"
    ],
    toolingContext: "Siemens NX & Cimatron digital workstations"
  },
  {
    step: "04",
    phase: "PHASE // 04",
    title: "Tooling",
    subtitle: "Tool, Die & Mould Development",
    description: "Machining begins in our 400 Gaj facility. Tool room conventional machines and press machinery shape high-grade tool steel into precision dies and injection moulds.",
    keyOutputs: [
      "Precision Die & Mould Fabrication",
      "Tool Room Conventional Machining",
      "Die Assembly & Fitting"
    ],
    toolingContext: "Tool room machinery & skilled toolmakers"
  },
  {
    step: "05",
    phase: "PHASE // 05",
    title: "Prototyping",
    subtitle: "Prototype Creation & Validation",
    description: "Physical trial samples and prototype parts are manufactured and carefully inspected. Any necessary tooling adjustments, clearances, or surface refinements are completed.",
    keyOutputs: [
      "First Trial Samples",
      "Dimensional & Fit Validation",
      "Tool Refinement & Tuning"
    ],
    toolingContext: "Trial testing & quality verification"
  },
  {
    step: "06",
    phase: "PHASE // 06",
    title: "Manufacturing",
    subtitle: "Final Production & Job Work",
    description: "With mould validation signed off, full production or contract job work is executed with consistent quality, reliable delivery schedules, and ongoing tooling support.",
    keyOutputs: [
      "Batch Production Run",
      "Quality-Controlled Job Work",
      "Final Packaging & Dispatch"
    ],
    toolingContext: "Facility manufacturing & dedicated job work"
  }
]
