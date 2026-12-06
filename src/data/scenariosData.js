/**
 * Well-to-Wheel (WTW) Environmental Research & Comparison Data
 * Primary Source: SLA Review 1 Presentation (SAKEC EXTC)
 * Guidance: Dr. Rohan Borgalli
 * Subject: Tata Nexon Petrol vs Tata Nexon EV (Grid Charged) vs Tata Nexon EV (Solar Charged)
 */

export const PROJECT_METADATA = {
  title: "Tata Nexon Petrol vs Tata Nexon EV",
  subtitle: "Well-to-Wheel (WTW) Environmental & Lifecycle Operational Comparison",
  department: "Department of Electronics and Telecommunication Engineering",
  institution: "Shah & Anchor Kutchhi Engineering College (SAKEC)",
  guide: "Dr. Rohan Borgalli",
  reviewStage: "Review 1 - Topic, Methodology & Baseline Findings",
  scopeNote: "Operational Well-to-Wheel (WTW = WTT + TTW) lifecycle boundary. Excludes initial chassis manufacturing, battery mineral mining embodied footprint, and vehicle end-of-life recycling.",
  disclaimer: "Grid and Solar represent two distinct electricity-supply scenarios for the Tata Nexon.ev, not officially separate Tata Motors vehicle trims. All figures are preliminary research estimates from the engineering project Review 1 presentation.",
  verificationNote: "All emission values (199 g/km, 130 g/km, and 7 g/km) are preliminary estimates pending formal verification as presented in the Project Review 1 PPT.",
};

export const COMPARISON_SCENARIOS = [
  {
    id: "petrol",
    name: "Tata Nexon Petrol",
    shortName: "Petrol",
    badge: "Combustion Baseline",
    drivetrain: "1.2L Revotron Turbocharged ICE",
    
    // Core parameters for comparison table (exact match to specifications)
    tableEnergySource: "Petrol",
    tableEnergyProduction: "Crude oil extraction and refining",
    tableEnergyDelivery: "Fuel transportation",
    tableChargingLosses: "Not applicable",
    tableDrivingMechanism: "Petrol engine",
    tableTailpipeCo2: "Present",
    tableMainEmissionSource: "Fuel production and combustion",
    tableWtwCo2: "199 g/km",
    
    energySource: "Petrol",
    energyProduction: "Crude oil extraction and refining",
    energyDelivery: "Fuel transportation",
    drivingMechanism: "Internal combustion engine",
    tailpipeEmissions: "Present",
    mainEmissionSource: "Tailpipe exhaust combustion (165 g/km) + upstream refining & delivery (34 g/km)",
    preliminaryWtw: "199 g CO₂/km",
    
    upstreamSource: "Crude Extraction, Refining & Tanker Logistics",
    energyEfficiency: "14 km/L (Model Real-World) / 17.44 km/L (ARAI)",
    
    // Core WTW Figures (g CO2/km)
    totalWtwCo2: 199,
    wttCo2: 34,  // Well-to-Tank (480 g/L ÷ 14 km/L ≈ 34 g/km)
    ttwCo2: 165, // Tank-to-Wheel (2310 g/L ÷ 14 km/L = 165 g/km)
    reductionVsPetrol: 0,
    
    accentColor: "petrol",
    themeHex: "#F59E0B",
    glowClass: "glow-border-petrol",
    textGradientClass: "text-gradient-petrol",
    bgGradient: "from-amber-500/20 via-obsidian-900 to-obsidian-950",
    
    powerHp: "120 PS (88.2 kW)",
    torqueNm: "170 Nm @ 1750-4000 RPM",
    transmission: "6-Speed Manual / 7-Speed Dual-Clutch Automatic (DCA)",
    fuelTank: "44 Litres",
    tailpipePollution: "CO, NOx, Hydrocarbons & Particulate Matter (PM2.5/PM10)",
    
    keyObservation: "High overall footprint due to direct exhaust expulsion (165 g/km) compounded by upstream refining & transport overheads (34 g/km)."
  },
  {
    id: "evGrid",
    name: "Tata Nexon EV (Grid)",
    fullName: "Tata Nexon EV (Grid Charged)",
    shortName: "EV Grid",
    badge: "~35% Decarbonization",
    drivetrain: "Permanent Magnet Synchronous Motor (PMSM)",
    
    // Core parameters for comparison table (exact match to specifications)
    tableEnergySource: "Grid electricity",
    tableEnergyProduction: "Electricity generation",
    tableEnergyDelivery: "Transmission and charging",
    tableChargingLosses: "Present",
    tableDrivingMechanism: "Electric motor",
    tableTailpipeCo2: "None",
    tableMainEmissionSource: "Electricity generation",
    tableWtwCo2: "130 g/km",
    
    energySource: "Indian electricity grid",
    energyProduction: "Coal, gas, hydro and other electricity sources",
    energyDelivery: "Power transmission and charging",
    drivingMechanism: "Electric motor",
    tailpipeEmissions: "None",
    mainEmissionSource: "Coal-dominated thermal power plants (727 g CO₂/kWh model input) & T&D / charging losses",
    preliminaryWtw: "130 g CO₂/km",
    
    upstreamSource: "Thermal Coal/Gas Combustion, T&D Grid Losses & Charger AC-DC Conversion",
    energyEfficiency: "0.1607 kWh/km battery (0.1786 kWh/km at plug @ 90% eff.)",
    
    // Core WTW Figures (g CO2/km) from Review 1 PPT
    totalWtwCo2: 130,
    wttCo2: 130, // Well-to-Tank (Upstream generation + T&D + 10-12% charging losses)
    ttwCo2: 0,   // Tank-to-Wheel (Zero tailpipe emissions)
    reductionVsPetrol: 34.67, // ~35% reduction
    
    accentColor: "ev",
    themeHex: "#00D2FF",
    glowClass: "glow-border-ev",
    textGradientClass: "text-gradient-ev",
    bgGradient: "from-sky-500/20 via-obsidian-900 to-obsidian-950",
    
    powerHp: "145 PS (106.4 kW)",
    torqueNm: "215 Nm Instant Torque",
    transmission: "Single-Speed Automatic e-Drive with Smart Regen Paddles",
    batteryCapacity: "40.5 kWh - 45 kWh Liquid-Cooled LFP Pack",
    tailpipePollution: "Zero Tailpipe Emissions (Clean ambient air in cities)",
    
    keyObservation: "Eliminates urban tailpipe pollution completely (0 g/km), shifting emissions upstream to thermal power plants. Achieves ~35% lower net CO₂ than petrol."
  },
  {
    id: "evSolar",
    name: "Tata Nexon EV (Solar)",
    fullName: "Tata Nexon EV (Solar Charged)",
    shortName: "EV Solar",
    badge: "~96% Decarbonization",
    drivetrain: "Permanent Magnet Synchronous Motor (PMSM)",
    
    // Core parameters for comparison table (exact match to specifications)
    tableEnergySource: "Solar electricity",
    tableEnergyProduction: "Solar generation",
    tableEnergyDelivery: "Solar supply and charging",
    tableChargingLosses: "Present",
    tableDrivingMechanism: "Electric motor",
    tableTailpipeCo2: "None",
    tableMainEmissionSource: "Solar generation life-cycle share",
    tableWtwCo2: "7 g/km",
    
    energySource: "Solar-generated electricity",
    energyProduction: "Solar panel generation",
    energyDelivery: "Solar electricity supply and charging",
    drivingMechanism: "Electric motor",
    tailpipeEmissions: "None",
    mainEmissionSource: "Amortized solar photovoltaic (PV) module manufacturing lifecycle only",
    preliminaryWtw: "7 g CO₂/km",
    
    upstreamSource: "Clean Renewable Solar Radiance with Amortized PV Panel Lifecycle Footprint",
    energyEfficiency: "0.1607 kWh/km battery (0.1786 kWh/km at plug @ 90% eff.)",
    
    // Core WTW Figures (g CO2/km) from Review 1 PPT
    totalWtwCo2: 7,
    wttCo2: 7,  // Well-to-Tank (Silicon PV module manufacturing amortized over 25-year lifetime)
    ttwCo2: 0,  // Tank-to-Wheel (Zero tailpipe emissions)
    reductionVsPetrol: 96.48, // ~96% reduction
    
    accentColor: "solar",
    themeHex: "#10B981",
    glowClass: "glow-border-solar",
    textGradientClass: "text-gradient-solar",
    bgGradient: "from-emerald-500/20 via-obsidian-900 to-obsidian-950",
    
    powerHp: "145 PS (106.4 kW)",
    torqueNm: "215 Nm Instant Torque",
    transmission: "Single-Speed Automatic e-Drive with Smart Regen Paddles",
    batteryCapacity: "40.5 kWh - 45 kWh Liquid-Cooled LFP Pack",
    tailpipePollution: "Zero Tailpipe Emissions (Clean ambient air in cities)",
    
    keyObservation: "The pinnacle of sustainable mobility: pairing high-efficiency electric powertrains with decentralized renewable solar energy virtually eliminates lifecycle CO₂."
  }
];

export const COMPARISON_TABLE_PARAMETERS = [
  { key: "tableEnergySource", label: "Energy source" },
  { key: "tableEnergyProduction", label: "Energy production" },
  { key: "tableEnergyDelivery", label: "Energy delivery" },
  { key: "tableChargingLosses", label: "Charging losses" },
  { key: "tableDrivingMechanism", label: "Driving mechanism" },
  { key: "tableTailpipeCo2", label: "Tailpipe CO₂" },
  { key: "tableMainEmissionSource", label: "Main emission source" },
  { key: "tableWtwCo2", label: "WTW CO₂", isHighlight: true },
];

export const INPUT_DATA_AND_ASSUMPTIONS = [
  {
    id: 'petrol-mileage',
    parameter: 'Petrol real-world mileage',
    modelValue: '14 km/L',
    classification: 'Project assumption',
    tier: 'ASSUMPTION',
    citations: [15],
    sourceSummary: 'Assumed Indian real-world combined driving economy used to compute fuel use (~0.0714 L/km); distinct from Tata Motors / ARAI ratings [4].',
  },
  {
    id: 'petrol-combustion-factor',
    parameter: 'Petrol combustion factor',
    modelValue: '2310 g CO₂/L',
    classification: 'Published reference factor; verify source',
    tier: 'PUBLISHED',
    citations: [5, 14],
    sourceSummary: 'Standard liquid petrol combustion factor informed by SEAI fuel conversion factors [5]; flagged for final source verification in Review II [14].',
  },
  {
    id: 'petrol-upstream-factor',
    parameter: 'Petrol upstream factor',
    modelValue: '480 g CO₂/L',
    classification: 'Provisional project input',
    tier: 'ASSUMPTION',
    citations: [14],
    sourceSummary: 'Provisional WTT factor accounting for crude extraction, refining, and fuel transport (480 ÷ 14 ≈ 34 g CO₂/km). Not an OEM figure [14].',
  },
  {
    id: 'ev-battery-energy',
    parameter: 'EV battery energy use',
    modelValue: '0.1607 kWh/km',
    classification: 'Project model input',
    tier: 'ASSUMPTION',
    citations: [6, 15],
    sourceSummary: 'Derived vehicle traction demand modeled for Tata Nexon.ev architecture [6]; not an official Tata Motors certified figure [15].',
  },
  {
    id: 'charging-efficiency',
    parameter: 'Charging efficiency',
    modelValue: '90%',
    classification: 'Project modelling assumption',
    tier: 'ASSUMPTION',
    citations: [10, 11, 15],
    sourceSummary: 'Accounts for ~10% AC-to-DC onboard charger and battery thermal dissipation losses (Plug energy = 0.1607 ÷ 0.90 ≈ 0.1786 kWh/km) [10, 11, 15].',
  },
  {
    id: 'grid-emission-factor',
    parameter: 'Grid emission factor',
    modelValue: '727 g CO₂/kWh',
    classification: 'Review II model input',
    tier: 'PUBLISHED',
    citations: [7, 14],
    sourceSummary: 'Indian power grid carbon intensity input informed by the Central Electricity Authority (CEA) CO₂ Baseline Database [7]; updated for Review II model [14].',
  },
  {
    id: 'solar-emission-factor',
    parameter: 'Solar emission factor',
    modelValue: '40 g CO₂/kWh',
    classification: 'Rounded project model input',
    tier: 'ASSUMPTION',
    citations: [8, 9, 14],
    sourceSummary: 'Rounded project modeling input informed by IEA PVPS [8] and CPWD [9] solar life-cycle context; not an exact figure copied from either publication [14].',
  },
];

export const WTW_METHODOLOGY_PILLARS = [
  {
    stage: "01",
    code: "WTT",
    title: "Well-to-Tank (WTT)",
    subtitle: "Upstream Energy Production & Logistics",
    description: "Measures all carbon emissions incurred before energy reaches the vehicle's fuel tank or battery pack.",
    petrolDetail: "Drilling crude oil, refining, and fuel transport (~480 g CO₂/L ÷ 14 km/L ≈ 34 g CO₂/km).",
    evGridDetail: "Power generation, T&D, and charging losses (0.1786 kWh/km × 727 g/kWh ≈ 130 g CO₂/km).",
    evSolarDetail: "Solar PV manufacturing & supply share (0.1786 kWh/km × 40 g/kWh ≈ 7 g CO₂/km)."
  },
  {
    stage: "02",
    code: "TTW",
    title: "Tank-to-Wheel (TTW)",
    subtitle: "Direct Vehicle Driving Operation",
    description: "Measures the direct tailpipe greenhouse gases released during vehicle operation on city streets and highways.",
    petrolDetail: "Internal combustion of petrol expels 165 g CO₂/km (2310 g/L ÷ 14 km/L) directly at the tailpipe.",
    evGridDetail: "0 g CO₂/km tailpipe emissions. High-efficiency electric motor converts stored electrical energy into motion.",
    evSolarDetail: "0 g CO₂/km tailpipe emissions. Zero localized exhaust and regenerative braking recovery."
  },
  {
    stage: "03",
    code: "WTW",
    title: "Well-to-Wheel (WTW)",
    subtitle: "Holistic Lifecycle Equation",
    description: "The complete, unbiased sum of upstream generation and operational driving emissions (WTW = WTT + TTW).",
    petrolDetail: "34 g (WTT) + 165 g (TTW) = 199 g CO₂/km. Baseline comparator for the engineering study.",
    evGridDetail: "130 g (WTT) + 0 g (TTW) = 130 g CO₂/km. Substantial ~35% reduction despite thermal grid power.",
    evSolarDetail: "7 g (WTT) + 0 g (TTW) = 7 g CO₂/km. ~96% reduction in operational carbon intensity."
  }
];

export const RESEARCH_PARAMETERS = {
  ceaGridFactor: "727 g CO₂/kWh (Review II Model Input)",
  ceaSource: "Central Electricity Authority (CEA) Baseline Database for Indian Power Sector",
  petrolEmissionFactor: "2310 g CO₂/L combustion + 480 g CO₂/L upstream",
  nexonEvConsumption: "0.1607 kWh/km battery (0.1786 kWh/km at plug @ 90% efficiency)",
  nexonPetrolConsumption: "14 km/L (Model real-world mileage)",
  chargingEfficiency: "90% (AC wall-box to high-voltage LFP traction battery pack)",
  matureTreeAbsorptionKgPerYear: 21.77,
};
