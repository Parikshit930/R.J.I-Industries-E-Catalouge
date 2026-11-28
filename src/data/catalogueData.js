export const catalogueCategories = [
  { id: "ALL", label: "All Items" },
  { id: "MOULDS", label: "Injection Moulds" },
  { id: "COMPONENTS", label: "Moulded Components" },
  { id: "DIES", label: "Press Dies & Tooling" },
  { id: "CAD_CAM", label: "CAD/CAM Development" },
  { id: "JOB_WORK", label: "CNC & Job Work" }
];

export const catalogueItems = [
  {
    id: "cat-mld-01",
    sku: "RJI-MLD-01",
    name: "Multi-Cavity Plastic Injection Mould",
    category: "MOULDS",
    categoryLabel: "Injection Moulds",
    shortDesc: "Complete industrial injection mould assembly engineered with Siemens NX-10 and Cimatron E for high-volume thermoplastic production.",
    fullDesc: "Manufactured from premium pre-hardened mould steel with balanced hot/cold runner channels, optimized sub-marine gating, and uniform cooling lines. Extracted and machined using HAAS VMC and Electronica Wirecut machines.",
    applications: "Electrical housings, consumer appliances, industrial casings, and automotive trims.",
    specs: {
      "Engineering Software": "Siemens NX-10 / Cimatron E",
      "Cavity Configuration": "Multi-cavity / Balanced runner",
      "Machining Centers": "HAAS VF2-YT & ZNC EDM Ecoline",
      "Trial Press": "In-house 110T Electronica Moulding Machine",
      "Testing": "T-0 & T-1 first-shot trial validation"
    },
    image: "/images/canva/canva_img_09_pYtcw5kAEe5Jq61OxBk8.jpg",
    featured: true
  },
  {
    id: "cat-mld-02",
    sku: "RJI-MLD-02",
    name: "Precision Core & Cavity Extraction Block",
    category: "MOULDS",
    categoryLabel: "Injection Moulds",
    shortDesc: "High-accuracy core and cavity tooling blocks designed directly from client 3D CAD data to minimize cycle time and eliminate flash.",
    fullDesc: "Digital parting surface extraction and CNC high-speed milling. Designed to considerably reduce tool design lead time and enhance component finish.",
    applications: "Complex geometric housings, chassis parts, and technical plastics.",
    specs: {
      "CAD Platform": "Siemens NX-10 Part Modeling",
      "Surface Finish": "Mirror Polish & Fine Spark EDM",
      "Fitting": "Skilled hand spotting & guide pillar alignment",
      "Lead Time": "Fast-track toolroom schedule"
    },
    image: "/images/canva/canva_img_27_t1swVIc7Ps0XPT1KtdP7.jpg",
    featured: true
  },
  {
    id: "cat-mld-03",
    sku: "RJI-MLD-03",
    name: "Industrial Die & Tooling Matrix",
    category: "MOULDS",
    categoryLabel: "Injection Moulds",
    shortDesc: "Rigid heavy-duty tooling base with hardened stripper plates, ejector grid, and precision alignment bushes.",
    fullDesc: "Built in our Mayapuri Phase-2 tool room. Features robust guide pins, wear-resistant slide cores, and long-life mechanical components.",
    applications: "Industrial machinery components, deep-draw housings, and heavy plastic enclosures.",
    specs: {
      "Base Construction": "Standardized Tool Steel Plates",
      "Milling": "Baljeet Universal Milling & HAAS VMC",
      "Slide Mechanism": "Hardened cam pins & wear plates",
      "Inspection": "Dimensional verification & travel clearance"
    },
    image: "/images/canva/canva_img_17_4EENJlQ7ZKjT-Wn2w_Qb.png",
    featured: false
  },
  {
    id: "cat-mld-04",
    sku: "RJI-MLD-04",
    name: "Precision Injection Mould Tooling Set",
    category: "MOULDS",
    categoryLabel: "Injection Moulds",
    shortDesc: "Finished custom injection mould set ready for commercial production runs.",
    fullDesc: "Comprehensive toolroom assembly including cooling manifolds, ejector return pins, locating rings, and sprue bushes.",
    applications: "Medium to high-volume thermoplastic manufacturing programs.",
    specs: {
      "Capacity": "Up to 110T - 250T press compatibility",
      "Cooling Circuit": "Leak-tested conformal waterlines",
      "Quality Standard": "MSME registered toolroom protocol",
      "Origin": "C-3/2 Mayapuri Industrial Area, New Delhi"
    },
    image: "/images/canva/canva_img_22_732yzjrG7kkAxEX6Mse-.png",
    featured: true
  },
  {
    id: "cat-cmp-01",
    sku: "RJI-CMP-01",
    name: "Moulded Chassis & Structural Component",
    category: "COMPONENTS",
    categoryLabel: "Moulded Components",
    shortDesc: "High-strength engineering plastic chassis component moulded on our in-house Electronica press from RJI custom tooling.",
    fullDesc: "Featured in our official company catalogue (Part: Chassis). Demonstrates exceptional dimensional stability, zero sink marks, and perfect rib structural integrity.",
    applications: "Automotive chassis sub-assemblies, electronic frames, and industrial equipment skeletons.",
    specs: {
      "Material": "Engineering Thermoplastic (PC/ABS/Nylon)",
      "Tooling Origin": "R.J.I ENGG. WORKS In-house Mould",
      "Features": "Reinforced structural ribs, snap fits & screw bosses",
      "Cycle Time": "Optimized rapid moulding cycle"
    },
    image: "/images/canva/canva_img_11_oRl1THAVEQDuESuQAHDI.png",
    featured: true
  },
  {
    id: "cat-cmp-02",
    sku: "RJI-CMP-02",
    name: "Precision Industrial Enclosures & Housings",
    category: "COMPONENTS",
    categoryLabel: "Moulded Components",
    shortDesc: "Durable protective enclosure manufactured with clean parting lines and smooth aesthetic surface textures.",
    fullDesc: "Produced for electrical and automation equipment partners (such as Bharat Automation & KK Light). Highly resilient to impact, heat, and environmental stresses.",
    applications: "Electrical control panels, instrumentation casings, and automated sensor housings.",
    specs: {
      "Tolerance": "Tight dimensional repeatability",
      "Surface Texture": "EDM matte & fine polish",
      "Client Quality": "Passed partner incoming QC with 100% acceptance",
      "Production": "Batch and mass supply"
    },
    image: "/images/canva/canva_img_18_b7cefb53-29fd-420d-a.jpg",
    featured: true
  },
  {
    id: "cat-cmp-03",
    sku: "RJI-CMP-03",
    name: "Automotive Lighting & Trim Components",
    category: "COMPONENTS",
    categoryLabel: "Moulded Components",
    shortDesc: "Specialized automotive interior and lighting components moulded from precision optical-grade and engineering polymers.",
    fullDesc: "Manufactured for clients such as Steerwels and KK Light. Engineered with strict optical clarity and precise clip fitments.",
    applications: "Automotive lighting covers, indicator housings, reflector bezels, and interior fascia trim.",
    specs: {
      "Optical Standard": "High clarity & zero flow lines",
      "Fitment": "Integrated snap-action locking tabs",
      "Process": "Controlled temperature injection moulding",
      "Partner Feedback": "Consistent fitment on client assembly lines"
    },
    image: "/images/canva/canva_img_04_8dbed553-e35a-47aa-8.png",
    featured: true
  },
  {
    id: "cat-cmp-04",
    sku: "RJI-CMP-04",
    name: "Batch Moulded Technical Plastic Parts",
    category: "COMPONENTS",
    categoryLabel: "Moulded Components",
    shortDesc: "Volume production run of precision plastic components demonstrating consistent weight, color, and dimensional accuracy.",
    fullDesc: "Produced under careful planning and skilled labor at our Mayapuri facility. Every batch undergoes visual and critical-dimension checks.",
    applications: "Consumer products, packaging mechanisms, utility hardware, and industrial goods.",
    specs: {
      "Batch Volumes": "Small batch trials up to regular monthly volume",
      "Defect Prevention": "Automated runner degating & careful handling",
      "Packaging": "Clean industrial carton packaging & prompt dispatch",
      "Assurance": "RJI Quality & Safety Promise"
    },
    image: "/images/canva/canva_img_14_50872998-d8ad-4cbc-b.jpg",
    featured: false
  },
  {
    id: "cat-cad-01",
    sku: "RJI-CAD-01",
    name: "Siemens NX-10 3D CAD Part Modeling",
    category: "CAD_CAM",
    categoryLabel: "CAD/CAM Development",
    shortDesc: "Advanced 3D CAD modeling, draft analysis, and core/cavity block extraction developed in Siemens NX-10.",
    fullDesc: "Direct engineering support taking customer 2D sketches or preliminary concepts and transforming them into parametric, tooling-ready solid models.",
    applications: "Rapid design iterations, draft angle adjustments, and mould design sign-off.",
    specs: {
      "Software": "Siemens NX-10 / AutoCAD",
      "Outputs": "3D STEP, IGES, Parasolid & 2D Manufacturing Drawings",
      "Verification": "Wall thickness & draft clearance analysis",
      "Benefit": "Considerably reduces tool design lead time"
    },
    image: "/images/canva/canva_img_26_7emm-aChhsLFWS2vL_Gi.png",
    featured: true
  },
  {
    id: "cat-cad-02",
    sku: "RJI-CAD-02",
    name: "Cimatron E & SolidWorks CAM Toolpaths",
    category: "CAD_CAM",
    categoryLabel: "CAD/CAM Development",
    shortDesc: "High-speed CNC machining programming, 3D toolpath simulation, and collision-free g-code generation.",
    fullDesc: "Our CAM facility utilizes Cimatron E and SolidWorks to program our HAAS VMC and Wirecut machines, guaranteeing microscopic fidelity to CAD models.",
    applications: "Complex cavity milling, electrode machining, and high-speed finishing.",
    specs: {
      "CAM Environment": "Cimatron E & SolidWorks CAM",
      "Machine Post": "HAAS VF2-YT / VF1 Controller",
      "Feed Control": "Optimized tool loading & surface scallops",
      "Verification": "Full virtual simulation prior to cutting"
    },
    image: "/images/canva/canva_img_16_6WyOpVfnEDCGFiiJh7fK.png",
    featured: false
  },
  {
    id: "cat-die-01",
    sku: "RJI-DIE-01",
    name: "Sheet Metal Tooling & Press Dies",
    category: "DIES",
    categoryLabel: "Press Dies & Tooling",
    shortDesc: "Press dies, blanking, piercing, and progressive forming tools manufactured with precision punch-to-die clearances.",
    fullDesc: "Built with hardened tool steel inserts, heavy guide pillars, and reliable stripper plates for high-speed press operations.",
    applications: "Sheet metal brackets, automotive stampings, electrical panels, and hardware assemblies.",
    specs: {
      "Machining": "HAAS VMC, Wirecut & Ramanna Surface Grinder",
      "Die Clearance": "Calculated per material gauge",
      "Tool Life": "Engineered for maximum endurance",
      "Refurbishment": "In-house regrinding & maintenance support"
    },
    image: "/images/canva/canva_img_24_CRNveo5YIiU22H62ZcYO.png",
    featured: true
  },
  {
    id: "cat-job-01",
    sku: "RJI-JOB-01",
    name: "Contract CNC Machining & Tool Room Job Work",
    category: "JOB_WORK",
    categoryLabel: "CNC & Job Work",
    shortDesc: "High-precision job work on HAAS VF2-YT, HAAS VF1, ZNC EDM, and Electronica Wirecut machines for B2B industrial clients.",
    fullDesc: "We take on specialized contract machining and toolroom jobs based on client blueprints. Handled by experienced operators under Anil Kumar's direct supervision.",
    applications: "Custom tool blocks, machine components, replacement dies, and specialized fixtures.",
    specs: {
      "Max Job Size": "Up to 1000 × 510 mm (HAAS VF2-YT)",
      "Max Job Weight": "Up to 400 Kg",
      "Accuracy": "Repeatability: 0.012 mm | Accuracy: 0.009 mm",
      "Turnaround": "Dependable & prompt delivery from Mayapuri Phase-2"
    },
    image: "/images/canva/canva_img_31_ede83beb-fe85-4272-9.png",
    featured: true
  },
  {
    id: "cat-job-02",
    sku: "RJI-JOB-02",
    name: "Precision Turned Shafts, Guide Pillars & Mould Bushings",
    category: "JOB_WORK",
    categoryLabel: "CNC & Job Work",
    shortDesc: "Computerized CNC turning of tight-tolerance guide pins, pilot shafts, concentric bushings, and custom fasteners machined on AMS J300LM.",
    fullDesc: "Machined on the heavy-duty AMS J300LM CNC Turning Centre with concentric tolerances, precision metric & NPT threads, and smooth chamfered entries for die assemblies, mould pillars, and transmission shafts.",
    applications: "Mould guide pillars, stepped shafts, threaded flanged bushings, and powertrain components.",
    specs: {
      "Machine": "AMS J300LM CNC Turning Centre",
      "Max Turning Length": "500 mm",
      "Max Diameter": "320 mm",
      "Spindle Speed": "50 – 4,000 RPM",
      "Threading": "Metric, BSP, NPT & Multi-start"
    },
    image: "/images/machines/turning-cnc.jpg",
    featured: true
  }
];
