export const galleryCategories = [
  { id: "ALL", label: "All Items" },
  { id: "MACHINERY", label: "Machines & Tool Room" },
  { id: "MOULDS", label: "Injection Moulds" },
  { id: "COMPONENTS", label: "Moulded Components" },
  { id: "CAD_CAM", label: "CAD & CAM Development" },
  { id: "CERTIFICATES", label: "Credentials & MSME" }
];

export const galleryItems = [
  // 1. Machinery
  {
    id: "gal-mch-01",
    title: "HAAS VF2-YT Vertical Machining Centre",
    category: "MACHINERY",
    categoryLabel: "Machinery",
    description: "HAAS VF2-YT (Travel: 760×508×508mm, Max Job Size: 1000×510mm, Spindle: 8,000 RPM, Rapid: 30,000 mm/min).",
    imagePath: "/images/canva/canva_img_31_ede83beb-fe85-4272-9.png",
    meta: "HAAS VF2-YT // CNC VMC"
  },
  {
    id: "gal-mch-02",
    title: "HAAS VF1 Precision Vertical Machining Center",
    category: "MACHINERY",
    categoryLabel: "Machinery",
    description: "HAAS VF1 (Travel: 508×408×508mm, Accuracy: 0.009mm, Repeatability: 0.012mm, Spindle: 7,500 RPM).",
    imagePath: "/images/canva/canva_img_23_95de20b2-dc85-4439-a.png",
    meta: "HAAS VF1 // PRECISION VMC"
  },
  {
    id: "gal-mch-03",
    title: "ZNC EDM Machine (Model Ecoline)",
    category: "MACHINERY",
    categoryLabel: "Machinery",
    description: "Ecoline ZNC EDM (Travel: 300×200×200mm, Max Job Weight: 300 Kg, Machine Weight: 1200 Kg) for deep rib spark erosion.",
    imagePath: "/images/canva/canva_img_08_01e22e78-c68e-40bc-a.png",
    meta: "ZNC EDM // ECOLINE"
  },
  {
    id: "gal-mch-04",
    title: "ELECTRONICA HI-TECH Wirecut Machine",
    category: "MACHINERY",
    categoryLabel: "Machinery",
    description: "Electronica Wirecut (Travel: 450×350×250mm) for micron-tolerance cutting of hardened tool steel die plates.",
    imagePath: "/images/canva/canva_img_13_6f4749d4-f2e4-48dd-9.jpg",
    meta: "WIRECUT // ELECTRONICA"
  },
  {
    id: "gal-mch-05",
    title: "Baljeet Universal Milling Machine",
    category: "MACHINERY",
    categoryLabel: "Tool Room",
    description: "Baljeet Universal Milling M/C (Travel: 800×250×300mm, Job Weight: 150 Kg) for heavy mould base plate squaring.",
    imagePath: "/images/canva/canva_img_32_80e4b65c-86c6-4e66-8.png",
    meta: "MILLING // BALJEET"
  },
  {
    id: "gal-mch-06",
    title: "Ramanna Precision Surface Grinder",
    category: "MACHINERY",
    categoryLabel: "Tool Room",
    description: "Ramanna Surface Grinder (Travel: 500×250×300mm, Job Weight: 150 Kg) for high-flatness parting line finishing.",
    imagePath: "/images/canva/canva_img_30_f1f46add-0b57-4030-9.png",
    meta: "GRINDING // RAMANNA"
  },
  {
    id: "gal-mch-07",
    title: "Pimco Heavy Duty Lathe Machine",
    category: "MACHINERY",
    categoryLabel: "Tool Room",
    description: "Pimco Lathe (Max Job Length: 6 Feet, Max Turning Dia: 250mm) for mould pillars, guide bushes, and cylindrical turning.",
    imagePath: "/images/canva/canva_img_28_f3272823-ec4a-465a-a.png",
    meta: "LATHE // PIMCO 6FT"
  },
  {
    id: "gal-mch-08",
    title: "ELECTRONICA 110T Injection Moulding Machine",
    category: "MACHINERY",
    categoryLabel: "Moulding",
    description: "110 TON press (Tie bar: 410mm, Mould height: 200-450mm, Mould wt: 300 Kg) for in-house trials and batch moulding.",
    imagePath: "/images/canva/canva_img_15_f884d907-f5d6-490a-9.jpg",
    meta: "PRESS // 110T ELECTRONICA"
  },

  // 2. Injection Moulds & Tooling
  {
    id: "gal-mld-01",
    title: "Multi-Cavity Injection Mould Assembly",
    category: "MOULDS",
    categoryLabel: "Moulds",
    description: "Complete custom injection mould set designed using Siemens NX and Cimatron E.",
    imagePath: "/images/canva/canva_img_09_pYtcw5kAEe5Jq61OxBk8.jpg",
    meta: "TOOLING // INJECTION MOULD"
  },
  {
    id: "gal-mld-02",
    title: "Precision Core and Cavity Tool Blocks",
    category: "MOULDS",
    categoryLabel: "Moulds",
    description: "High-precision core & cavity tooling extracted from digital CAD part models.",
    imagePath: "/images/canva/canva_img_27_t1swVIc7Ps0XPT1KtdP7.jpg",
    meta: "TOOLING // CORE & CAVITY"
  },
  {
    id: "gal-mld-03",
    title: "Hardened Press Die and Tooling Block",
    category: "MOULDS",
    categoryLabel: "Moulds",
    description: "Machined tooling plate set with guide pin alignment and wear-resistant inserts.",
    imagePath: "/images/canva/canva_img_17_4EENJlQ7ZKjT-Wn2w_Qb.png",
    meta: "TOOLING // DIE BASE"
  },
  {
    id: "gal-mld-04",
    title: "Precision Toolroom Assembly Set",
    category: "MOULDS",
    categoryLabel: "Moulds",
    description: "Finished mould block ready for trial verification on our 110T Electronica press.",
    imagePath: "/images/canva/canva_img_22_732yzjrG7kkAxEX6Mse-.png",
    meta: "TOOLING // MOULD ASSEMBLY"
  },

  // 3. Components from our Moulds
  {
    id: "gal-cmp-01",
    title: "Part: Chassis - Moulded Component",
    category: "COMPONENTS",
    categoryLabel: "Components",
    description: "Reinforced engineering polymer chassis component moulded on-site from RJI tooling.",
    imagePath: "/images/canva/canva_img_11_oRl1THAVEQDuESuQAHDI.png",
    meta: "PART // CHASSIS"
  },
  {
    id: "gal-cmp-02",
    title: "Precision Thermoplastic Enclosure Housing",
    category: "COMPONENTS",
    categoryLabel: "Components",
    description: "Durable injection-moulded casing manufactured for automation and electrical equipment.",
    imagePath: "/images/canva/canva_img_18_b7cefb53-29fd-420d-a.jpg",
    meta: "COMPONENT // HOUSING"
  },
  {
    id: "gal-cmp-03",
    title: "Automotive Light & Optical Trim Component",
    category: "COMPONENTS",
    categoryLabel: "Components",
    description: "Precision automotive light casing moulded for partners including Steerwels and KK Light.",
    imagePath: "/images/canva/canva_img_04_8dbed553-e35a-47aa-8.png",
    meta: "AUTOMOTIVE // LIGHT TRIM"
  },
  {
    id: "gal-cmp-04",
    title: "Volume Batch Moulded Components",
    category: "COMPONENTS",
    categoryLabel: "Components",
    description: "Batch production demonstrating consistent density, zero flash, and uniform aesthetic finish.",
    imagePath: "/images/canva/canva_img_14_50872998-d8ad-4cbc-b.jpg",
    meta: "PRODUCTION // BATCH RUN"
  },

  // 4. CAD / CAM Digital Engineering
  {
    id: "gal-cad-01",
    title: "Siemens NX-10 Core / Cavity Extraction",
    category: "CAD_CAM",
    categoryLabel: "CAD/CAM",
    description: "Chassis component parting surface creation and core & cavity extraction in Siemens NX-10.",
    imagePath: "/images/canva/canva_img_26_7emm-aChhsLFWS2vL_Gi.png",
    meta: "CAD // SIEMENS NX-10"
  },
  {
    id: "gal-cad-02",
    title: "3D CAD Part Modeling & Mould Architecture",
    category: "CAD_CAM",
    categoryLabel: "CAD/CAM",
    description: "Parametric 3D solid modeling of complex technical parts for rapid tool design.",
    imagePath: "/images/canva/canva_img_33_DDRFaYUJQQa1t4qZctb_.png",
    meta: "CAD // 3D MODELING"
  },
  {
    id: "gal-cad-03",
    title: "Cimatron E & SolidWorks CAM Toolpaths",
    category: "CAD_CAM",
    categoryLabel: "CAD/CAM",
    description: "CAM automated machining simulation for HAAS VMC and Wirecut programming.",
    imagePath: "/images/canva/canva_img_16_6WyOpVfnEDCGFiiJh7fK.png",
    meta: "CAM // CIMATRON E"
  },

  // 5. Official Certificates & Credentials
  {
    id: "gal-crt-01",
    title: "Official Udyam Registration Certificate",
    category: "CERTIFICATES",
    categoryLabel: "Government Credentials",
    description: "Government of India Ministry of MSME Udyam Registration Certificate (UDYAM-DL-10-0029055) for R.J.I. ENGG. WORKS, Mayapuri Phase-2, New Delhi.",
    imagePath: "/images/certificates/udyam_registration_certificate.png",
    pdfPath: "/documents/udyam_registration_certificate.pdf",
    meta: "UDYAM-DL-10-0029055 // MICRO ENTERPRISE"
  },
  {
    id: "gal-crt-02",
    title: "National Industry Classification (NIC) Registration",
    category: "CERTIFICATES",
    categoryLabel: "Manufacturing Licensure",
    description: "Official NIC Codes: NIC 22207 (Manufacture of moulded industrial accessories of plastics) & NIC 33190 (Repair and installation of machinery).",
    imagePath: "/images/certificates/udyam_registration_certificate.png",
    pdfPath: "/documents/udyam_registration_certificate.pdf",
    meta: "NIC 22207 & 33190 // GOVT. OF INDIA"
  }
];
