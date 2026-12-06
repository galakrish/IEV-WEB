/**
 * Central Academic References & Source Attribution Database
 * Project: Tata Nexon Petrol vs Tata Nexon EV (Grid) vs Tata Nexon EV (Solar)
 *
 * Academic Rules Enforced:
 * 1. IEEE-style sequential numbering ([1] through [14]) used consistently site-wide.
 * 2. Strict three-tier source classification:
 *    - Published Reference Data
 *    - Manufacturer Data
 *    - Project Model Assumption / Derived Calculation
 * 3. No invented DOIs, URLs, or fabricated attributions.
 * 4. Every project calculation, rounded factor, or unverified assumption is explicitly marked.
 */

export const SOURCE_CLASSIFICATIONS = {
  PUBLISHED: 'Published Reference Data',
  MANUFACTURER: 'Manufacturer Data',
  ASSUMPTION: 'Project Model Assumption / Derived Calculation',
};

export const CLASSIFICATION_META = {
  [SOURCE_CLASSIFICATIONS.PUBLISHED]: {
    label: 'Published Reference Data',
    shortLabel: 'Published',
    badgeClass: 'bg-sky-500/15 text-ev-cyan border-sky-500/40',
    dotClass: 'bg-ev-cyan',
    iconColor: '#00D2FF',
    description:
      'Peer-reviewed papers, government statutory databases, technical textbooks, or international energy research reports.',
  },
  [SOURCE_CLASSIFICATIONS.MANUFACTURER]: {
    label: 'Manufacturer Data',
    shortLabel: 'OEM Spec',
    badgeClass: 'bg-emerald-500/15 text-solar-lime border-emerald-500/40',
    dotClass: 'bg-solar-lime',
    iconColor: '#10B981',
    description:
      'Official vehicle specifications and owner documentation published directly by Tata Motors / Tata.ev.',
  },
  [SOURCE_CLASSIFICATIONS.ASSUMPTION]: {
    label: 'Project Model Assumption / Derived Calculation',
    shortLabel: 'Project Model',
    badgeClass: 'bg-amber-500/15 text-petrol-gold border-amber-500/40',
    dotClass: 'bg-petrol-amber',
    iconColor: '#F59E0B',
    description:
      'Preliminary engineering estimates, rounded project inputs, or derived calculations formulated for this student study. Not official ratings or copied verbatim from external publications.',
  },
};

export const REFERENCES = [
  {
    id: 1,
    citationKey: 'icct-india-2025',
    ieeeNumber: 1,
    title: 'Review of Greenhouse Gas Life-Cycle Assessments of Passenger Cars in India',
    authorOrOrg: 'S. Anup and H. K. Suman (with N. Singh, R. Shabarinath), ICCT Working Paper',
    year: 'June 2025',
    classification: SOURCE_CLASSIFICATIONS.PUBLISHED,
    category: 'Research Institute LCA Working Paper',
    usedFor:
      'Differences between petrol and electric passenger vehicles in India, tailpipe vs. upstream grid emissions, real-world vs. laboratory fuel consumption gaps, and Well-to-Wheel / life-cycle boundaries.',
    url: 'https://theicct.org/publication/review-of-ghg-life-cycle-assessments-of-passenger-cars-in-india-jun25/',
    urlLabel: 'theicct.org (June 2025 India LCA Review)',
    isVerifiedExternal: true,
    verificationNote:
      'Verified ICCT Working Paper (June 2025). Provides India-specific passenger vehicle LCA findings; Tata Nexon specific WTW values shown on this site are project model calculations [14].',
    ieeeFormatted:
      '[1] S. Anup and H. K. Suman, "Review of greenhouse gas life-cycle assessments of passenger cars in India," ICCT Working Paper, Jun. 2025. [Online]. Available: https://theicct.org/publication/review-of-ghg-life-cycle-assessments-of-passenger-cars-in-india-jun25/',
  },
  {
    id: 2,
    citationKey: 'icct-global-2021',
    ieeeNumber: 2,
    title:
      'A Global Comparison of the Life-Cycle Greenhouse Gas Emissions of Combustion Engine and Electric Passenger Cars',
    authorOrOrg: 'G. Bieker, International Council on Clean Transportation (ICCT)',
    year: '2021',
    classification: SOURCE_CLASSIFICATIONS.PUBLISHED,
    category: 'Global Comparative LCA Whitepaper',
    usedFor:
      'Comparative Well-to-Wheel assessment methodology contrasting ICE tailpipe emissions against upstream electricity generation impacts across power mixes including India.',
    url: 'https://theicct.org/publications/global-LCA-passenger-cars-jul2021',
    urlLabel: 'theicct.org (July 2021 Global LCA Study)',
    isVerifiedExternal: true,
    verificationNote:
      'Verified ICCT global study (July 2021). Used for comparative ICE vs. BEV lifecycle framework.',
    ieeeFormatted:
      '[2] G. Bieker, "A Global Comparison of the Life-Cycle Greenhouse Gas Emissions of Combustion Engine and Electric Passenger Cars," International Council on Clean Transportation (ICCT), Jul. 2021. [Online]. Available: https://theicct.org/publications/global-LCA-passenger-cars-jul2021',
  },
  {
    id: 3,
    citationKey: 'hawkins-2013',
    ieeeNumber: 3,
    title: 'Comparative Environmental Life Cycle Assessment of Conventional and Electric Vehicles',
    authorOrOrg: 'T. R. Hawkins, B. Singh, G. Majeau-Bettez, and A. H. Strømman',
    year: '2013',
    classification: SOURCE_CLASSIFICATIONS.PUBLISHED,
    category: 'Peer-Reviewed Journal Article',
    usedFor:
      'Peer-reviewed methodology establishing how electricity generation sources govern the overall environmental footprint of electric vehicles versus petrol engines.',
    url: 'https://doi.org/10.1111/j.1530-9290.2012.00532.x',
    urlLabel: 'doi.org/10.1111/j.1530-9290.2012.00532.x',
    isVerifiedExternal: true,
    verificationNote:
      'Verified DOI in Journal of Industrial Ecology, vol. 17, no. 1, pp. 53–64, Feb. 2013.',
    ieeeFormatted:
      '[3] T. R. Hawkins, B. Singh, G. Majeau-Bettez, and A. H. Strømman, "Comparative Environmental Life Cycle Assessment of Conventional and Electric Vehicles," Journal of Industrial Ecology, vol. 17, no. 1, pp. 53–64, Feb. 2013. doi: 10.1111/j.1530-9290.2012.00532.x.',
  },
  {
    id: 4,
    citationKey: 'tata-nexon-petrol',
    ieeeNumber: 4,
    title: 'Tata Nexon (1.2L Turbocharged Revotron Petrol) Official Specifications',
    authorOrOrg: 'Tata Motors Passenger Vehicles Ltd.',
    year: '2026 (Official Portal)',
    classification: SOURCE_CLASSIFICATIONS.MANUFACTURER,
    category: 'OEM Vehicle Specification Portal',
    usedFor:
      'Manufacturer specifications for Tata Nexon Petrol: 1.2L Turbocharged Revotron internal combustion engine (120 PS, 170 Nm), petrol fuel type, 44-litre tank, and 6MT / 7DCA transmissions.',
    url: 'https://tata.cars/nexon/ice.html',
    urlLabel: 'tata.cars/nexon/ice.html (Tata Motors Official)',
    isVerifiedExternal: true,
    verificationNote:
      'Verified official Tata Motors Nexon ICE specification portal (current canonical URL). Covers manufacturer specs only, separate from project emission factors [14].',
    ieeeFormatted:
      '[4] Tata Motors Passenger Vehicles, "Tata Nexon Official Specifications (1.2L Revotron Petrol)," Tata Motors. [Online]. Available: https://tata.cars/nexon/ice.html',
  },
  {
    id: 5,
    citationKey: 'seai-conversion-factors',
    ieeeNumber: 5,
    title: 'Energy Conversion and CO₂ Emission Factors',
    authorOrOrg: 'Sustainable Energy Authority of Ireland (SEAI)',
    year: '2024–2025 (Updated Statistics)',
    classification: SOURCE_CLASSIFICATIONS.PUBLISHED,
    category: 'Government Energy Conversion Reference',
    usedFor:
      'Reference basis for liquid petrol combustion factor: SEAI Net Calorific Value (33.03 MJ/L) combined with motor spirit emission intensity (70.0 t CO₂/TJ) yields ~2,312 g CO₂/L, rounded to 2310 g CO₂/L in our project model [14].',
    url: 'https://www.seai.ie/data-and-insights/seai-statistics/conversion-factors',
    urlLabel: 'seai.ie/data-and-insights/seai-statistics/conversion-factors',
    isVerifiedExternal: true,
    verificationNote:
      'Verified official SEAI conversion factors portal. 2310 g CO₂/L corresponds to standard 100% mineral petrol; real-world Indian E20 ethanol blends may slightly alter exact tailpipe CO₂ [14].',
    ieeeFormatted:
      '[5] Sustainable Energy Authority of Ireland (SEAI), "Conversion Factors," SEAI Energy Statistics. [Online]. Available: https://www.seai.ie/data-and-insights/seai-statistics/conversion-factors',
  },
  {
    id: 6,
    citationKey: 'tata-nexon-ev',
    ieeeNumber: 6,
    title: 'Tata Nexon.ev Official Technical Specifications & Electric Drivetrain',
    authorOrOrg: 'Tata Passenger Electric Mobility Ltd. (Tata Motors)',
    year: '2026 (Official Portal)',
    classification: SOURCE_CLASSIFICATIONS.MANUFACTURER,
    category: 'OEM Vehicle Specification Portal',
    usedFor:
      'Manufacturer specifications for Tata Nexon.ev: Permanent Magnet Synchronous Motor (PMSM, 145 PS / 106.4 kW, 215 Nm), liquid-cooled traction battery (40.5 / 45 kWh), and single-speed electric drivetrain.',
    url: 'https://ev.tata.cars/nexon/ev.html',
    urlLabel: 'ev.tata.cars/nexon/ev.html (Tata Motors Official)',
    isVerifiedExternal: true,
    verificationNote:
      'Verified official Tata Motors Nexon.ev portal (current canonical URL). Note: Grid and Solar are electricity-supply scenarios, not separate Tata Motors trims.',
    ieeeFormatted:
      '[6] Tata Passenger Electric Mobility Ltd., "Tata Nexon.ev Official Specifications," Tata Motors. [Online]. Available: https://ev.tata.cars/nexon/ev.html',
  },
  {
    id: 7,
    citationKey: 'cea-baseline',
    ieeeNumber: 7,
    title: 'CO₂ Baseline Database for the Indian Power Sector (Version 20.0, FY 2023–24)',
    authorOrOrg: 'Central Electricity Authority (CEA), Ministry of Power, Government of India',
    year: '2024 (Version 20.0, FY 2023–24)',
    classification: SOURCE_CLASSIFICATIONS.PUBLISHED,
    category: 'Government Statutory Power Grid Database',
    usedFor:
      'Indian national weighted average grid emission factor of 0.727 tCO₂/MWh (727 g CO₂/kWh) for FY 2023–24 published in CEA CO₂ Baseline Database Version 20.0, used as our Review II Grid EV input.',
    url: 'https://cea.nic.in/cdm-co2-baseline-view?mappingId=234&lang=en',
    urlLabel: 'cea.nic.in (CDM-CO₂ Baseline Database Reports)',
    isVerifiedExternal: true,
    verificationNote:
      'Verified live Government of India CEA CDM-CO₂ Baseline Database portal (the legacy /cdm-co2-baseline-database/ slug now returns 404). Specifically cites Version 20.0 (FY 2023–24) = 0.727 tCO₂/MWh (727 g CO₂/kWh).',
    ieeeFormatted:
      '[7] Central Electricity Authority (CEA), "CO₂ Baseline Database for the Indian Power Sector (Version 20.0, FY 2023–24)," Ministry of Power, Government of India. [Online]. Available: https://cea.nic.in/cdm-co2-baseline-view?mappingId=234&lang=en',
  },
  {
    id: 8,
    citationKey: 'iea-pvps-2024',
    ieeeNumber: 8,
    title: 'Fact Sheet: Environmental Life Cycle Assessment of Electricity from PV Systems',
    authorOrOrg: 'IEA Photovoltaic Power Systems Programme (IEA PVPS Task 12)',
    year: '2024',
    classification: SOURCE_CLASSIFICATIONS.PUBLISHED,
    category: 'International Energy Agency Technical Fact Sheet',
    usedFor:
      'Photovoltaic panel manufacturing footprint (silicon wafer/cell/module production), balance-of-system components, and solar electricity life-cycle emissions methodology.',
    url: 'https://iea-pvps.org/fact-sheets/fact-sheet-environmental-life-cycle-assessment-of-electricity-from-pv-systems/',
    urlLabel: 'iea-pvps.org (Task 12 PV LCA Fact Sheet)',
    isVerifiedExternal: true,
    verificationNote:
      'Verified IEA PVPS Task 12 fact sheet. Note: Our project uses 40 g CO₂/kWh as a rounded solar model input [13], not an exact value copied from this publication.',
    ieeeFormatted:
      '[8] IEA Photovoltaic Power Systems Programme (IEA PVPS), "Fact Sheet: Environmental Life Cycle Assessment of Electricity from PV Systems," Task 12, 2024. [Online]. Available: https://iea-pvps.org/fact-sheets/fact-sheet-environmental-life-cycle-assessment-of-electricity-from-pv-systems/',
  },
  {
    id: 9,
    citationKey: 'cpwd-2024',
    ieeeNumber: 9,
    title: 'Reducing Carbon Footprint in Buildings (2024)',
    authorOrOrg: 'Central Public Works Department (CPWD), Ministry of Housing & Urban Affairs, India',
    year: '2024',
    classification: SOURCE_CLASSIFICATIONS.PUBLISHED,
    category: 'Government Engineering & Decarbonization Publication',
    usedFor:
      'Indian solar electricity deployment context, rooftop photovoltaic generation integration, and embodied vs. operational carbon benchmarks in Indian infrastructure.',
    url: 'https://cpwd.gov.in/Publication/Reducing_Carbon_Footprint_in_Buildings_2024.pdf',
    urlLabel: 'cpwd.gov.in (2024 Official PDF)',
    isVerifiedExternal: true,
    verificationNote:
      'Verified official CPWD 2024 PDF publication. Used alongside IEA PVPS [8] for solar context; our 40 g CO₂/kWh factor remains a rounded project input [13].',
    ieeeFormatted:
      '[9] Central Public Works Department (CPWD), "Reducing Carbon Footprint in Buildings," Ministry of Housing and Urban Affairs, Government of India, 2024. [Online]. Available: https://cpwd.gov.in/Publication/Reducing_Carbon_Footprint_in_Buildings_2024.pdf',
  },
  {
    id: 10,
    citationKey: 'us-doe-afdc-ev',
    ieeeNumber: 10,
    title: 'How Do All-Electric Cars Work?',
    authorOrOrg: 'U.S. Department of Energy – Alternative Fuels Data Center (AFDC)',
    year: '2024 (Official Technical Guide)',
    classification: SOURCE_CLASSIFICATIONS.PUBLISHED,
    category: 'Government Automotive Engineering Reference',
    usedFor:
      'General engineering explanations of all-electric vehicle architecture: traction battery pack, onboard charger, power electronics controller/inverter, electric traction motor, regenerative braking, and charging system.',
    url: 'https://afdc.energy.gov/vehicles/how-do-all-electric-cars-work',
    urlLabel: 'afdc.energy.gov (DOE All-Electric Vehicle Architecture)',
    isVerifiedExternal: true,
    verificationNote:
      'Verified U.S. Department of Energy AFDC technical resource describing standard EV powertrain architecture.',
    ieeeFormatted:
      '[10] U.S. Department of Energy, Alternative Fuels Data Center (AFDC), "How Do All-Electric Cars Work?" [Online]. Available: https://afdc.energy.gov/vehicles/how-do-all-electric-cars-work',
  },
  {
    id: 11,
    citationKey: 'ehsani-2018',
    ieeeNumber: 11,
    title: 'Modern Electric, Hybrid Electric, and Fuel Cell Vehicles (3rd Edition)',
    authorOrOrg: 'M. Ehsani, Y. Gao, S. Longo, and K. Ebrahimi',
    year: '2018',
    classification: SOURCE_CLASSIFICATIONS.PUBLISHED,
    category: 'Engineering Reference Textbook',
    usedFor:
      'Foundational automotive engineering theory for traction battery packs, Battery Management Systems (BMS), onboard AC–DC rectification, power electronics inverters, motor torque control, and regenerative braking energy recovery.',
    url: 'https://www.routledge.com/Modern-Electric-Hybrid-Electric-and-Fuel-Cell-Vehicles/Ehsani-Gao-Longo-Ebrahimi/p/book/9781498761772',
    urlLabel: 'routledge.com (CRC Press 3rd Edition)',
    isVerifiedExternal: true,
    verificationNote:
      'Verified CRC Press / Routledge 3rd Edition textbook entry listed in Review 1 Presentation (Slide 9).',
    ieeeFormatted:
      '[11] M. Ehsani, Y. Gao, S. Longo, and K. Ebrahimi, Modern Electric, Hybrid Electric, and Fuel Cell Vehicles, 3rd ed. Boca Raton, FL: CRC Press, 2018.',
  },
  {
    id: 12,
    citationKey: 'tata-nexon-ev-manual',
    ieeeNumber: 12,
    title: 'Tata Nexon.ev Owner’s Manual',
    authorOrOrg: 'Tata Motors / Tata Passenger Electric Mobility Ltd.',
    year: '2024–2026 (Official OEM Manual)',
    classification: SOURCE_CLASSIFICATIONS.MANUFACTURER,
    category: 'Official Manufacturer Owner’s Manual',
    usedFor:
      'Tata-specific operational details for Nexon.ev high-voltage battery care, multi-mode regenerative braking paddle control, AC/DC CCS2 charging systems, and powertrain warnings/architecture.',
    url: 'https://ev.tata.cars/content/dam/tml/ev/pdf/owners-manual/nexon-ev-owner-manual.pdf',
    urlLabel: 'ev.tata.cars (Official Nexon.ev Manual PDF)',
    isVerifiedExternal: true,
    verificationNote:
      'Verified official Tata Motors Nexon.ev Owner’s Manual PDF (current canonical URL). Used strictly for Tata-specific operational features.',
    ieeeFormatted:
      '[12] Tata Motors Passenger Electric Mobility, "Tata Nexon.ev Owner’s Manual," Tata Motors. [Online]. Available: https://ev.tata.cars/content/dam/tml/ev/pdf/owners-manual/nexon-ev-owner-manual.pdf',
  },
  {
    id: 13,
    citationKey: 'us-epa-ghg-equivalencies',
    ieeeNumber: 13,
    title: 'Greenhouse Gas Equivalencies Calculator – Calculations and References',
    authorOrOrg: 'U.S. Environmental Protection Agency (EPA)',
    year: '2024–2025 (Official Reference)',
    classification: SOURCE_CLASSIFICATIONS.PUBLISHED,
    category: 'Government Environmental Equivalency Reference',
    usedFor:
      'Verified urban tree seedling carbon sequestration equivalency (0.060 metric ton CO₂ = 60 kg CO₂ per urban tree planted per year under 10-year urban growth & DOE survival-factor assumptions). Note: Does not validate the unverified 21.77 kg/tree/yr rule-of-thumb.',
    url: 'https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-calculations-and-references',
    urlLabel: 'epa.gov (GHG Equivalencies Calculations & References)',
    isVerifiedExternal: true,
    verificationNote:
      'Verified official U.S. EPA methodology page. Specifically applies to dispersed suburban/urban medium-growth trees over 10 years (0.060 metric ton CO₂/tree/yr); actual sequestration varies by species, climate, and location.',
    ieeeFormatted:
      '[13] U.S. Environmental Protection Agency (EPA), "Greenhouse Gas Equivalencies Calculator – Calculations and References," U.S. EPA. [Online]. Available: https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-calculations-and-references',
  },
  {
    id: 14,
    citationKey: 'project-wtw-preliminary',
    ieeeNumber: 14,
    title:
      'Project Model Inputs & Calculated WTW Outputs (199, 130, 7 g CO₂/km; 2310 / 480 g CO₂/L; 727 / 40 g CO₂/kWh)',
    authorOrOrg: 'SAKEC EXTC Engineering Student Project Team (Review I & II Model)',
    year: '2026',
    classification: SOURCE_CLASSIFICATIONS.ASSUMPTION,
    category: 'Preliminary Study Model & Calculation Inputs',
    usedFor:
      'Model emission outputs (Petrol: 199 g/km [34 WTT + 165 TTW], Grid EV: 130 g/km [130 WTT + 0 TTW], Solar EV: 7 g/km [7 WTT + 0 TTW]), provisional petrol upstream factor (480 g CO₂/L), petrol combustion factor (2310 g CO₂/L), Review II grid input (727 g CO₂/kWh), and rounded solar factor (40 g CO₂/kWh).',
    url: null,
    urlLabel: null,
    isVerifiedExternal: false,
    verificationNote:
      'PROJECT MODEL INPUTS & CALCULATED OUTPUTS: These results are calculated outputs from our engineering model using listed input parameters—not direct emission figures published by Tata Motors or ICCT. 2310 g CO₂/L requires source verification; 40 g CO₂/kWh is a rounded project input.',
    ieeeFormatted:
      '[14] SAKEC EXTC Engineering Student Project Team, "Review I/II WTW CO₂ Model Inputs and Calculated Outputs (199, 130, 7 g CO₂/km)," Shah & Anchor Kutchhi Engineering College, 2026. [Project model inputs and derived outputs].',
  },
  {
    id: 15,
    citationKey: 'project-operational-assumptions',
    ieeeNumber: 15,
    title:
      'Operational Mileage (14 km/L), Charging Efficiency (90%), Simulator, Financial Payback & Sensitivity Assumptions',
    authorOrOrg: 'SAKEC EXTC Engineering Student Project Team (Simulation, Buying Guide & Sensitivity)',
    year: '2026',
    classification: SOURCE_CLASSIFICATIONS.ASSUMPTION,
    category: 'Derived Calculation & Unverified Project Assumption',
    usedFor:
      'Assumed petrol mileage (14 km/L), EV energy use (0.1607 kWh/km), 90% charging efficiency, annual emissions formula, unverified 21.77 kg CO₂/tree/yr rule-of-thumb, sample buying-guide prices (₹100/L, ₹8/kWh, ₹4,00,000 EV premium), and one-at-a-time sensitivity calculations.',
    url: null,
    urlLabel: null,
    isVerifiedExternal: false,
    verificationNote:
      'DERIVED MODEL ASSUMPTION / UNVERIFIED INPUT: Includes sample financial values, dynamic website calculations, and the unverified 21.77 kg CO₂/tree/yr assumption. These are not published figures copied from external studies.',
    ieeeFormatted:
      '[15] SAKEC EXTC Engineering Student Project Team, "Operational Consumption, Annual Simulator, Sample Financial Payback, and One-at-a-Time Sensitivity Assumptions," Shah & Anchor Kutchhi Engineering College, 2026. [Derived model assumptions].',
  },
];

/**
 * Retrieve a single reference object by its numeric IEEE ID.
 * @param {number} id
 * @returns {object|undefined}
 */
export function getReferenceById(id) {
  return REFERENCES.find(
    (ref) => ref.ieeeNumber === Number(id) || ref.id === Number(id)
  );
}

/**
 * Retrieve multiple references matching an array of numeric IEEE IDs.
 * @param {number[]} ids
 * @returns {object[]}
 */
export function getReferencesByIds(ids = []) {
  const numSet = new Set(ids.map((n) => Number(n)));
  return REFERENCES.filter((ref) => numSet.has(ref.ieeeNumber));
}

/**
 * Retrieve references filtered by source classification.
 * @param {string} classification
 * @returns {object[]}
 */
export function getReferencesByClassification(classification) {
  if (!classification || classification === 'ALL') return REFERENCES;
  return REFERENCES.filter((ref) => ref.classification === classification);
}
