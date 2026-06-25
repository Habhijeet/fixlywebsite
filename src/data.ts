/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


import { WorkflowStep, QcStep, Accessory, Service } from './types';

export const workflowSteps: WorkflowStep[] = [
  {
    id: 1,
    title: "1. Vendor Sourcing",
    badge: "STAGE 01",
    description: "Sourcing highgrade spare parts from certified manufacturing plants.",
    longDescription: "We partner exclusively with Tier-1 manufacturers, auditing their silicon, alloy, and assembly lines regularly. Every vendor is rated dynamically on delivery accuracy, material compliance, and batch performance history.",
    phase: "Procurement Phase",
    techStat: "84 audited manufacturers",
    techLabel: "Global Sourcing Network"
  },
  {
    id: 2,
    title: "2. Quality Control (QC)",
    badge: "STAGE 02",
    description: "Rigorous optical, dimensional, and preliminary electrical testing.",
    longDescription: "Immediate upon arrival, batches are isolated in climate-controlled labs. Optical sensors crosscheck part geometries against CAD coordinates up to micron-level tolerance levels. Failing parts are rejected immediately.",
    phase: "Initial Audit Phase",
    techStat: "12 testing vectors",
    techLabel: "Precision Optical Testing"
  },
  {
    id: 3,
    title: "3. Quality Assurance (QA)",
    badge: "STAGE 03",
    description: "Reliability validation and high-stress simulated endurance tests.",
    longDescription: "Our QA division checks operational reliability. We perform battery high-cycle sweeps, screens color-gamut sweeps and thermal strain simulations. Only parts showing zero degradation move to certified status.",
    phase: "Performance Validation Phase",
    techStat: "+10,000 stress cycles",
    techLabel: "Reliability Validation"
  },
  {
    id: 4,
    title: "4. Inventory Management",
    badge: "STAGE 04",
    description: "Smart storage, thermal isolation, and automated serial tracking.",
    longDescription: "Parts are barcoded and stored in ESD-safe, dust-free containers under monitored temperatures. Our system tracks shelf-life and ambient conditions to maintain original component chemistry intact.",
    phase: "Secure Asset Phase",
    techStat: "Zero-ESD Monitored Lab",
    techLabel: "State of Art Warehouse"
  },
  {
    id: 5,
    title: "5. Distribution Network",
    badge: "STAGE 05",
    description: "Secure, tamper-proof logistics dispatch to authorized centers.",
    longDescription: "Dispatched using sealed anti-static carriers with shock-sensitive indicators. Authorized distribution partners are wired into our API, ensuring live supply chain visibility and prompt service center restocking.",
    phase: "Secure Dispatch Phase",
    techStat: "Over 45 logistics hubs",
    techLabel: "API-Integrated Logistics"
  },
  {
    id: 6,
    title: "6. Repair Services",
    badge: "STAGE 06",
    description: "Expert diagnostics and implementation of double-verified spares.",
    longDescription: "Authorized engineers execute repair jobs with real-time process logging. Every repair utilizes our doublecheck certified spare inventory, guaranteeing long-lasting operations and a post-repair test certificate.",
    phase: "Client Terminal Phase",
    techStat: "99.4% first-time fix rate",
    techLabel: "Certified Technician Fleet"
  }
];

export const qcSteps: QcStep[] = [
  {
    id: 1,
    title: "Goods Receipt",
    description: "Verify supplier, check purchase order & packaging condition.",
    details: "Shipment seals and packaging are inspected for damage. Outer boxes are photographed and checked against supplier packing lists. Initial weight, quantity, and dimensional manifest records are created and logged into our real-time system.",
    status: "passed",
    indicator: "REC-ARRIVED",
    inspectionLog: ["PO verified against shipment details", "Packaging integrity: 100% secure", "Arrival logs uploaded to mainframe"]
  },
  {
    id: 2,
    title: "Batch Identification",
    description: "Assign a dedicated Batch ID and record inside the QC log.",
    details: "A unique batch reference code is cryptographically generated using a standard date-based format (e.g., BTC-MAY-2026). This identification binds all test data to this specific production run, ensuring absolute trace integrity.",
    status: "passed",
    indicator: "BTC-GENERATED",
    inspectionLog: ["Unique Batch ID created: FX-MAY-2026-X", "SOP-02 registry updated", "Database serialization started"]
  },
  {
    id: 3,
    title: "Sampling Selection",
    description: "Randomly select 10-20% units using ANSI-guided formulas.",
    details: "Rather than testing a random hand-picked set, we employ scientific sampling standard tables (such as ANSI/ASQ Z1.4). If any non-conformities are detected on this batch run, sampling is automatically triggered to increase in size up to full inspection.",
    status: "passed",
    indicator: "SMP-CALCULATED",
    inspectionLog: ["ANSI/ASQ Z1.4 sample table active", "Target sample size: 45 units", "Extraction logged under lock #9A"]
  },
  {
    id: 4,
    title: "Visual Inspection",
    description: "Check for scratches, cracks, corrosion, deformation, and solder.",
    details: "Components are handled in ESD-safe clean boxes under high-density lighting. High-definition microscopes analyze surfaces for cosmetic scratches, hairline cracks, microcrystalline corrosion, or physical deformation.",
    status: "passed",
    indicator: "VIS-SCANNING",
    inspectionLog: ["Microscopic surface zoom complete", "Trace structure: passed", "Deformation deviation: <0.02%"]
  },
  {
    id: 5,
    title: "Specification Verification",
    description: "Confirm correct model number, dimension matches, and alignments.",
    details: "Using custom micron-accuracy laser scanners, we verify dimensions against standard OEM specs. Fitment margins, pin orientations, and flex-cable connectors are audited with sub-millimeter tolerances to ensure absolute compatibility.",
    status: "passed",
    indicator: "SPEC-PASSED",
    inspectionLog: ["3D laser scanner point-cloud mapped", "Pin width divergence: +0.001mm", "SOP compatibility verified"]
  },
  {
    id: 6,
    title: "Functional Testing",
    description: "Verify active performance, load stability, and power draws.",
    details: "Parts are run on specialized test rigs for direct electrical validation: Displays undergo color and dead pixel sweep; Batteries are cycled for voltage stability and core resistance; Chargers check multi-stage outputs and thermal profiles. Defective elements are segregated.",
    status: "passed",
    indicator: "FUNC-OK",
    inspectionLog: ["Volt sweep 3.7V - 4.4V: fully stable", "Thermal dissipation limit: 38°C MAX", "Active current profile aligned"]
  },
  {
    id: 7,
    title: "Defect Rate Check",
    description: "Check if defect rate stays within strict allowance metrics.",
    details: "The system aggregates total failures across the random sample collection. A strict threshold ceiling determines the path: if the defect rate is within limits, the batch is cleared for grading; if it breaches limits, full/increased inspection starts.",
    status: "passed",
    indicator: "DF-CEILING-OK",
    inspectionLog: ["Sample failure count: 0", "Calculated defect rate: 0.00%", "Threshold status: SAFE (Pass)"]
  },
  {
    id: 8,
    title: "Classification",
    description: "Sort components into Grade-A, Grade-B, or Rejected batches.",
    details: "Passed units are segregated with precision grading: Grade-A reflects pristine physical condition, meeting full design parameters. Grade-B units with minor aesthetic variation are logged. Rejected units are immediately sent to the Quarantine Vault.",
    status: "passed",
    indicator: "CLS-GRADED",
    inspectionLog: ["Batch status: Grade-A Cleared", "Physical variance coefficient: Negligible", "Rejected count: 0"]
  },
  {
    id: 9,
    title: "Tagging & Identification",
    description: "Seal or tag cleared parts with laser-printed verification codes.",
    details: "Each certified spare is marked with a physical tamperproof seal or laser engraving containing its secure cryptographic code. This code links to our central lookup server, housing full QC diagnostics and testing times.",
    status: "passed",
    indicator: "TAG-ENGRAVED",
    inspectionLog: ["Laser seal printed with crypto signature", "QR index uploaded: FX-901-QA", "Sealing verified under UV"]
  },
  {
    id: 10,
    title: "Full Inspection Mode",
    description: "Initiated only when defect rate threshold is breached.",
    details: "If a batch triggers a high defect alarm in Step 7, a full audit state is invoked. The system halts direct flow, and increases sampling density to 100% of the entire batch population for strict isolation.",
    status: "passed",
    indicator: "SMP-REVAL-OK",
    inspectionLog: ["Full audit standby: ACTIVE", "Increased sampling trigger: SLEEP (no breach)", "Batch status: Clean"]
  },
  {
    id: 11,
    title: "Defect Re-Evaluation",
    description: "Perform second audit to measure persistent failure traces.",
    details: "The system cross-references repeat errors to trace supplier inconsistencies. If defect rates remain above parameters following full inspection, the batch is sent to the Reject node for return.",
    status: "passed",
    indicator: "DF-REVAL-OK",
    inspectionLog: ["Repeat error coefficient: 0.0", "Stability evaluation: Certified secure", "Defect re-count: 0"]
  },
  {
    id: 12,
    title: "Reject Batch Action",
    description: "Quarantine defective items and issue formal supplier complaints.",
    details: "When rejection criteria are met, the software quarantine locks the batch serials. Parts are compiled, shrink-wrapped with red compliance seals, and routed to supplier returns for full auditing and re-credit.",
    status: "passed",
    indicator: "REJ-STANDBY",
    inspectionLog: ["Quarantine status: empty", "Supplier dispute forms: INACTIVE (Pass)", "Rejection lane: CLEAR"]
  },
  {
    id: 13,
    title: "Storage & Release",
    description: "Secure placement in humidity-controlled smart vault bins.",
    details: "Approved components enter the climate storage vault. The environment maintains accurate temperature and moisture values, avoiding ambient chemical oxidation of metals or swelling of polymer units before assembly.",
    status: "passed",
    indicator: "ST-STORED",
    inspectionLog: ["Drawer index allocated: Vault 14-B", "Atmospheric lock active", "Ambient moisture logged: 38% RH"]
  },
  {
    id: 14,
    title: "Documentation Published",
    description: "Log sample metrics, defect types, and inspection reports.",
    details: "A permanent digital certificate of conformity is compiled and recorded in our distribution registers. Partners and centers scan the sticker on repair components to access exact stress thresholds and inspectors.",
    status: "passed",
    indicator: "DOC-READY",
    inspectionLog: ["PDF quality report generated", "UID signed by chief lab technician", "API sync complete"]
  },
  {
    id: 15,
    title: "Continuous Improvement",
    description: "Monitor failure logs and adjust supplier quality grades.",
    details: "Over time, our software tracking models analyze post-service lifespans. We automatically recalibrate supplier grades based on real-world long-term performance, weeding out failing components.",
    status: "passed",
    indicator: "CI-ACTIVE",
    inspectionLog: ["Lifetime performance log active", "Supplier rating: 99.4/100", "Analytics loop closed: OK"]
  }
];

export const accessories: Accessory[] = [
  {
    id: "acc-1",
    name: "AuraCharge 120W Gold",
    category: "Chargers",
    price: "$79.00",
    description: "GaN-Fast charging brick engineered with real-time temperature regulation circuitry.",
    specs: ["120W Power Delivery", "Dual USB-C & Single USB-A", "Gallium Nitride Gen-5", "Intelligent Thermal Step-down"],
    highlights: ["98% Peak Efficiency", "Over-current protection chips", "Tested over 5,000 thermal cycles", "Certifier level validation"],
    stockStatus: "In Stock - Certified Passed QC today",
    score: 99.1,
    imagePlaceholderColor: "bg-gradient-to-br from-amber-500/10 via-brand-gold/5 to-transparent"
  },
  {
    id: "acc-2",
    name: "EnduraCell Li-Polymer Core",
    category: "Batteries",
    price: "$59.00",
    description: "Premium replacement battery assemblies matching original mechanical specs.",
    specs: ["4800mAh capacity", "High-density active materials", "Integrated controller module", "Aesthetic sealing layer"],
    highlights: ["Retains 88% capacity after 600 cycles", "Zero swelling warranty", "Passed visual and spec validation", "Real-time thermal monitoring"],
    stockStatus: "Low Stock - Next batch undergoing QA testing",
    score: 98.4,
    imagePlaceholderColor: "bg-gradient-to-br from-emerald-500/10 via-brand-gold/5 to-transparent"
  },
  {
    id: "acc-3",
    name: "NexusHub 10-in-1 Adapter",
    category: "Adapters",
    price: "$114.00",
    description: "Chassis CNC-milled adapter hub supporting massive dual-stream configurations.",
    specs: ["Dual HDMI 4K60Hz", "Gigabit Ethernet RJ45", "100W Power Delivery Pass-through", "SD / MicroSD UHS-II Support"],
    highlights: ["Aluminum shield casing preventing ESD", "Passed visual specification verification", "Strictly verified impedance lines", "Signal noise isolation design"],
    stockStatus: "In Stock - Batch FX-913 Passed QA",
    score: 97.8,
    imagePlaceholderColor: "bg-gradient-to-br from-blue-500/10 via-brand-gold/5 to-transparent"
  },
  {
    id: "acc-4",
    name: "Vocalis True-Aero Bud Set",
    category: "Audio Accessories",
    price: "$149.00",
    description: "Next-gen spatial audio earset with hybrid noise cancellation and dual-diaphragm designs.",
    specs: ["42dB Hybrid Active Noise Cancel", "Custom copper drivers", "Dual-diaphragm feedback loops", "32 Hours overall battery span"],
    highlights: ["Dual-path audio low latency", "Sealed IPX7 structure", "Acoustic chamber calibration report", "Zero-noise connection index"],
    stockStatus: "In Stock - Premium certified batch",
    score: 98.9,
    imagePlaceholderColor: "bg-gradient-to-br from-purple-500/10 via-brand-gold/5 to-transparent"
  },
  {
    id: "acc-5",
    name: "KevlarWeave Type-C Pro",
    category: "Cables",
    price: "$29.00",
    description: "Reinforced braided cables utilizing internal silver conductors for maximum payload.",
    specs: ["Supports 240W PD specification", "20Gbps data transmission", "Kevlar high strength construction", "Reinforced custom neck-collar"],
    highlights: ["Surpassed 30,000 bending cycles", "Laser welded joint connectors", "In-line chip managing power levels", "Gold-coated connections"],
    stockStatus: "In Stock - Certified batch active",
    score: 99.6,
    imagePlaceholderColor: "bg-gradient-to-br from-indigo-500/10 via-brand-gold/5 to-transparent"
  },
  {
    id: "acc-6",
    name: "ArmorGlass Nano-Shock Set",
    category: "Protection Accessories",
    price: "$24.00",
    description: "Tempered protection sheets constructed using microcrystalline nanotechnology.",
    specs: ["9H ultimate surface resistance", "0.22mm ultra slim sheet", "Oleophobic high clarity coat", "Shatterproof structure"],
    highlights: ["Extreme drop test certified", "Precision laser-milled edge radius", "Absolute optical transmittance", "Clean self-adhering surface layer"],
    stockStatus: "In Stock",
    score: 96.5,
    imagePlaceholderColor: "bg-gradient-to-br from-rose-500/10 via-brand-gold/5 to-transparent"
  }
];

export const services: Service[] = [
  {
    id: "srv-1",
    title: "Quality Control (QC)",
    subheadline: "Primary Component Validation & Surface Inspection",
    description: "Every shipment arriving from our trusted manufacturing network is immediately isolated. Automated imaging checks structural parameters under zoom levels up to 20x, ensuring zero surface damage, micro-cracks, alignment flaws, or oxidation traces before physical test sweeps occur.",
    points: [
      "20x High-definition dimensional scan verification",
      "Solder micro-crack detection on board circuits",
      "Dynamic multi-axis physical connector alignments",
      "Immediate tagging of non-compliant vendors",
      "Raw materials chemical and metal audits"
    ],
    specSheet: {
      "Minimum Zoom Audit": "20x Microscope Standard",
      "Coordinate Target Tolerances": "± 0.005mm deviation max",
      "Audit Output": "Cryptographic Ledger Entry per piece",
      "Average Cycle Target": "4.5 seconds per component block"
    },
    statusBadge: "Active Sweep Lab"
  },
  {
    id: "srv-2",
    title: "Quality Assurance (QA)",
    subheadline: "Intense Endurance Stressing & Reliability Verification",
    description: "While QC determines 'if the part works', our QA group audits 'how long the part survives'. Selected samples pass through climatic environmental simulator chambers, dynamic electrical sweeps, high-cycle battery cycles, and high thermal stress thresholds to certify extreme durability.",
    points: [
      "Thermal sweep ranges (-20°C to 75°C testing)",
      "High-cycle sweep tests exceeding 10,000 counts",
      "Signal stability tests via high-end oscilloscopes",
      "Real-time load current audits during operation",
      "Certified stock clearance marking approvals"
    ],
    specSheet: {
      "Target Load Stress Cycles": "10,000 continuous loops",
      "Climatic Ranges Tested": "-20 degrees C to +75 degrees C",
      "Failure Margin Ceiling": "< 0.08% overall batch variance",
      "Instrument Calibrations": "Bi-daily against ISO references"
    },
    statusBadge: "ISO 9001 Compliant"
  },
  {
    id: "srv-3",
    title: "Inventory Management",
    subheadline: "Secure Smart Warehousing & Climate Isolation",
    description: "Once marked as certified quality, components are transferred into state-of-the-art warehouses. They are housed inside anti-static drawers under computerized atmospheric humidity levels, avoiding chemical deterioration of Li-Polymer cores or moisture degradation in optical layers.",
    points: [
      "Atmospheric monitoring maintaining safe bounds",
      "Double ESD-shielded smart inventory bins",
      "Real-time storage status tracking systems",
      "First-In, First-Out (FIFO) electronic ledgers",
      "Instant serial traceability logs across shipments"
    ],
    specSheet: {
      "Ambient Temperature Target": "20.5°C constant variance",
      "Relative Humidity Range": "35% - 40% clean environment",
      "ESD Insulation Resistance": "> 1.0 x 10^9 Ohm sweep",
      "Shelf-Life Warning alert": "Automated system trigger at 180 days"
    },
    statusBadge: "Clean Room Standard"
  },
  {
    id: "srv-4",
    title: "Distribution Network",
    subheadline: "Smart Tamper-Sealed Delivery Coordination",
    description: "We supply our premium components exclusively to certified repairs and select partner shops. Dispatch shipments are locked inside shock-isolated, smart-tagged transport containers that record delivery metrics, guaranteeing pristine condition arrivals.",
    points: [
      "Custom anti-static packaging blocks",
      "Real-time container progress integrations",
      "Same-day emergency restocking loops",
      "Sealed tamper proof markers verifying contents",
      "Automatic ledger update alerts for recipient centers"
    ],
    specSheet: {
      "Dispatch Packing Style": "Triple-sealed ESD anti-moisture bag",
      "Carrier Integrity Audit": "Shock-indicator tracking tags fitted",
      "Delivery Guarantee window": "Under 24 hours to major hubs",
      "Distribution Reach count": "640+ premium service stations"
    },
    statusBadge: "Tamper Proof Shipping"
  },
  {
    id: "srv-5",
    title: "Repair Services",
    subheadline: "Precision Assembly & Certified Technicians",
    description: "Fixly empowers end-users and centers with a direct repair request platform. Rest assured our authorized repair engineers are certified and operate with highly accurate tooling, inserting certified spares, and publishing complete step-by-step diagnostic certificates.",
    points: [
      "Rigorous diagnostic workflows",
      "Execution strictly involving double-certified spares",
      "Full post-repair performance test certificates",
      "Dynamic tracking interfaces mapping progress live",
      "90-day comprehensive component warranty coverages"
    ],
    specSheet: {
      "Technician Competency": "Fixly Core Certification Level-II",
      "Diagnostic Standard": "Comprehensive 32-point system test",
      "Warranty Cover Length": "90 Days full replacement backing",
      "Historical Success KPI": "99.4% first-visit resolution rate"
    },
    statusBadge: "Direct Service Terminal"
  },
  {
    id: "srv-6",
    title: "Accessories Store",
    subheadline: "Retail Outfitting of Lab-Verified Spares & Tools",
    description: "Browse curated accessories of our verified stock portfolio. From 120W state-of-the-art GaN-Fast bricks to ultra-braided Kevlar transmission wires, we stock the premium accessories ensuring stable, high conductivity power supply configurations.",
    points: [
      "High-Cycle Li-Polymer cores with smart control chips",
      "Robust GaN chargers managing power sweeps",
      "Braided wire cabling with absolute signal clarity",
      "Multi-stream Type-C adapters with thermal sinks",
      "Premium protective glass shields using nanite tech"
    ],
    specSheet: {
      "Product Validation": "100% individual piece stress certified",
      "Performance Standard": "Surpasses original OEM specs by 15%",
      "Return Guarantee Window": "30-day hassle-free structural trials",
      "Average Rating Profile": "4.92 out of 5 from active logs"
    },
    statusBadge: "Certified Accessory Vault"
  }
];

export const leadershipTeam = [
  {
    name: "Abhijeet Humnabad",
    role: "Founder & CEO",
    bio: "Guiding the company's macro vision, strategic manufacturing alliances, and global partner expansion.",
    philosophy: "If a system is worth repairing, it deserves standard-setting components. We design high trust into supply lines.",
    specialty: "Strategic Alliances",
    initials: "AH",
    image: "images/abhijeet.jpeg"
  },
  {
    name: "Nishanth CH",
    role: "co-founder & operations lead",
    bio: "Orchestrating worldwide operational structures, smart warehouse pipelines, and safe logistics channels.",
    philosophy: "Logistical performance without premium inspection is just speed-guided risk. Fixly fuses both seamlessly.",
    specialty: "Logistics Optimization",
    initials: "NC",
    image: "images/nishanth.jpeg"
  },
  {
    name: "Karthik Pilli",
    role: "technical lead",
    bio: "Engineering automated robotic optical auditors, real-time tracking metrics, and digital ledger systems.",
    philosophy: "We write transparency in code. Our laser scanning grids and database tracking guarantee parts integrity.",
    specialty: "Inspection Tech & AI Systems",
    initials: "KP",
    image: "images/karthik.jpeg"
  },
  {
    name: "Dhanyasvi Mamidi",
    role: "finance lead",
    bio: " Leading financial planning, budgeting, capital allocation, unit economics analysis, compliance coordination, and supporting sustainable growth through data-driven financial decisions.",
    philosophy: "Strong financial discipline and transparent decision-making build scalable and sustainable businesses.",
    specialty: "Financial Strategy & Compliance",
    initials: "DM",
    image: "images/dhanya.jpeg"
  },
  {
    name: "Anju Vaishnavi Pinisetty",
    role: "marketing lead",
    bio: "Pioneering the brand aesthetics, partner customer loyalty campaigns, and direct customer branding platforms.",
    philosophy: "Translating sophisticated engineering diagnostics into beautiful, trustworthy feelings of system reliability.",
    specialty: "Brand Identity & Trust Strategy",
    initials: "AP",
    image: "images/anju.jpeg"
  }
];

export const companyStory = {
  inception: "Founded in 2026, Fixly emerged from a growing crisis in the hardware repair space: the market was overflowing with unreliable, unverified counterfeit replacement components. Repairs failed within days, leading to high electronic waste, diagnostic frustration, and damaged customer interactions.",
  solution: "We reimagined the model entirely. Rather than being a simple reseller or direct repair operator, we positioned ourselves directly at the critical quality bottleneck. By building intense statistical sampling nodes, premium lab validation networks, and real-time ledger distributions, we guaranteed every part’s integrity. We created 'The Fixly Shield Standard'."
};

export const companyVision = {
  mission: "To deliver trusted quality spare parts and reliable repair solutions.",
  vision: "To modernize spare parts quality assurance and repair distribution systems."
};

export const companyRoadmap = [
  {
    year: "2025",
    title: "Vendor & QC Systems",
    description: "Launch of our primary Level-I and Level-II optical laboratory hubs in major production sectors. Establishing certified raw-material supply contracts and introducing cryptographic serial registries."
  },
  {
    year: "2026",
    title: "Inventory & Distribution Expansion",
    description: "Deploying automated storage safes with dynamic thermal sensors in over 20 national distribution hubs. Opening direct programmatic restocking integration systems for large diagnostics centers."
  },
  {
    year: "2027",
    title: "Repair Services Growth",
    description: "Establishing physical flagship authorized Repair Centers throughout key metropolitan corridors, staffed by verified technicians using custom-calibrated toolkits."
  },
  {
    year: "2028",
    title: "Nationwide Repair Ecosystem",
    description: "Expanding the Fixly Shield footprint globally. Powering thousands of external repair outlets via our quality api audits, ensuring reliable hardware solutions on an international scale."
  }
];
