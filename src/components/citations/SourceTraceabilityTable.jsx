import React, { useState, useMemo } from 'react';
import {
  Table2,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Building2,
  Calculator
} from 'lucide-react';
import { SOURCE_CLASSIFICATIONS } from '../../data/references';
import Citation from './Citation';

const TRACEABILITY_ROWS = [
  {
    id: 'petrol-specs',
    topic: 'Petrol specifications',
    websiteSection: 'Vehicle Showcase, Comparison Table & Buying Guide',
    informationUsed: '1.2L Turbo Revotron engine (120 PS, 170 Nm), petrol fuel type, 44L fuel tank.',
    citations: [4],
    classification: SOURCE_CLASSIFICATIONS.MANUFACTURER,
    notes: 'Published manufacturer hardware data from Tata Motors [4]. Does not include emission factors.',
  },
  {
    id: 'petrol-combustion-factor',
    topic: 'Petrol combustion factor',
    websiteSection: 'Input Data Table, Formulas & Vehicle Showcase',
    informationUsed: '2310 g CO₂/L tailpipe combustion factor (165 g/km TTW at 14 km/L).',
    citations: [5, 14],
    classification: 'Published Reference / Model Input',
    tier: SOURCE_CLASSIFICATIONS.PUBLISHED,
    notes: 'Informed by SEAI fuel NCV (33.03 MJ/L) & gasoline factor (70.0 t CO₂/TJ ≈ 2312 g/L) [5]; rounded to 2310 g/L project input (E20 blend caveat) [14].',
  },
  {
    id: 'petrol-upstream-factor',
    topic: 'Petrol upstream factor',
    websiteSection: 'Input Data Table, Formulas & Dashboard Breakdown',
    informationUsed: '480 g CO₂/L upstream WTT factor (34 g/km WTT at 14 km/L).',
    citations: [14],
    classification: SOURCE_CLASSIFICATIONS.ASSUMPTION,
    notes: 'Provisional project input covering crude extraction, refining, and fuel transport [14]. Not an OEM rating.',
  },
  {
    id: 'grid-emission-factor',
    topic: 'Grid emission factor',
    websiteSection: 'Input Data Table, Grid EV Card, Dashboard & Sensitivity',
    informationUsed: '727 g CO₂/kWh Review II Indian national grid emission factor (130 g/km WTT).',
    citations: [7, 14],
    classification: SOURCE_CLASSIFICATIONS.PUBLISHED,
    notes: 'Matches CEA CO₂ Baseline Database Version 20.0 (FY 2023–24 weighted average = 0.727 tCO₂/MWh) [7]; regional/yearly factors vary.',
  },
  {
    id: 'solar-lifecycle-factor',
    topic: 'Solar life-cycle emission factor',
    websiteSection: 'Solar EV Card, Input Data Table & Formulas',
    informationUsed: '40 g CO₂/kWh rounded solar lifecycle factor (7 g/km WTT).',
    citations: [8, 9, 14],
    classification: SOURCE_CLASSIFICATIONS.ASSUMPTION,
    notes: 'Rounded project model input informed by IEA PVPS Task 12 (2024) [8] and CPWD (2024) [9] PV lifecycle context; not copied verbatim.',
  },
  {
    id: 'battery-bms',
    topic: 'Battery and BMS explanation',
    websiteSection: 'EV Architecture (#ev-architecture)',
    informationUsed: 'General lithium-ion traction storage & BMS functions; Tata 40.5/45 kWh IP67 LFP pack.',
    citations: [6, 10, 11, 12],
    classification: 'Published Reference & Manufacturer Data',
    tier: SOURCE_CLASSIFICATIONS.PUBLISHED,
    notes: 'General principles from US DOE [10] & Ehsani et al. [11]; Tata Nexon.ev LFP pack & BMS safeguards from Tata Motors [6, 12].',
  },
  {
    id: 'onboard-charger',
    topic: 'Onboard charger',
    websiteSection: 'EV Architecture & Charging Equations',
    informationUsed: 'AC-to-DC onboard rectification (90% charging efficiency model; 3.3 / 7.2 kW Tata OBC).',
    citations: [6, 10, 11, 12, 15],
    classification: 'Published Reference & Manufacturer Data',
    tier: SOURCE_CLASSIFICATIONS.MANUFACTURER,
    notes: 'Rectification theory from [10, 11]; Nexon.ev OBC specs from [6, 12]; 90% efficiency value is a project modeling assumption [15].',
  },
  {
    id: 'inverter-motor',
    topic: 'Inverter and motor',
    websiteSection: 'EV Architecture (#ev-architecture)',
    informationUsed: 'DC ↔ 3-phase AC inverter & traction motor principles; Tata 106.4 kW / 215 Nm PMSM.',
    citations: [6, 10, 11, 12],
    classification: 'Published Reference & Manufacturer Data',
    tier: SOURCE_CLASSIFICATIONS.MANUFACTURER,
    notes: 'General electromechanical theory from DOE [10] & Ehsani et al. [11]; Nexon.ev PMSM & drive modes from Tata Motors [6, 12].',
  },
  {
    id: 'wtw-methodology',
    topic: 'WTW methodology',
    websiteSection: 'Hero, WTW Explained, Energy Flows & Limitations',
    informationUsed: 'WTW = WTT + TTW operational lifecycle framework and boundary exclusions.',
    citations: [1, 2, 3, 8],
    classification: SOURCE_CLASSIFICATIONS.PUBLISHED,
    notes: 'Grounded in ICCT India (2025) [1], ICCT Global (2021) [2], Hawkins et al. (2013) [3], and IEA PVPS (2024) [8].',
  },
  {
    id: 'annual-emission-results',
    topic: 'Annual emission results',
    websiteSection: 'Annual Emissions Simulator (#emissions)',
    informationUsed: 'Annual CO₂ (kg/yr) = g/km × Daily km × 365 ÷ 1000.',
    citations: [14, 15],
    classification: SOURCE_CLASSIFICATIONS.ASSUMPTION,
    notes: 'Website calculation combining model WTW outputs (199, 130, 7 g/km) [14] with user-selected daily driving distance [15].',
  },
  {
    id: 'percentage-reduction',
    topic: 'Percentage reduction',
    websiteSection: 'Interactive Comparison Dashboard (#comparison)',
    informationUsed: '~34.7% (~35%) Grid EV and ~96.5% (~96%) Solar EV reductions vs. Petrol baseline.',
    citations: [14, 15],
    classification: SOURCE_CLASSIFICATIONS.ASSUMPTION,
    notes: 'Derived website calculation: (Petrol − Scenario) ÷ Petrol × 100 [15]. Not copied directly from any research paper.',
  },
  {
    id: 'financial-assumptions',
    topic: 'Financial assumptions',
    websiteSection: 'Buying & Payback Guide (#buying-guide)',
    informationUsed: 'Sample prices: Petrol ₹100/L, Grid ₹8/kWh, EV price differential ₹4,00,000.',
    citations: [4, 6, 7, 15],
    classification: SOURCE_CLASSIFICATIONS.ASSUMPTION,
    notes: 'Illustrative sample values to demonstrate payback math [15]. Vehicle context [4, 6] & grid context [7]. Actual tariffs/prices vary.',
  },
  {
    id: 'tree-offset-estimates',
    topic: 'Tree offset estimates',
    websiteSection: 'Annual Emissions Simulator (#emissions)',
    informationUsed: 'U.S. EPA urban tree factor (60 kg CO₂/yr) [13] vs. unverified 21.77 kg/yr assumption [15].',
    citations: [13, 15],
    classification: 'Published Reference & Unverified Assumption',
    tier: SOURCE_CLASSIFICATIONS.PUBLISHED,
    notes: 'EPA 60 kg/yr applies to 10-year urban seedlings [13]; 21.77 kg/yr is explicitly marked as an unverified rule-of-thumb [15].',
  },
  {
    id: 'sensitivity-analysis',
    topic: 'Sensitivity analysis',
    websiteSection: 'Sensitivity Analysis (#sensitivity)',
    informationUsed: 'One-at-a-time variation of grid factor, charging efficiency, and petrol mileage.',
    citations: [1, 4, 7, 11, 12, 14, 15],
    classification: SOURCE_CLASSIFICATIONS.ASSUMPTION,
    notes: 'Project calculations varying one input at a time [15], contextualized by CEA [7], ICCT [1], and Nexon.ev Manual [12].',
  },
];

/**
 * Expandable full-site Source Traceability Table ("WHERE DID OUR DATA COME FROM?").
 */
export default function SourceTraceabilityTable({ defaultExpanded = true }) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [filterTier, setFilterTier] = useState('ALL');

  const filteredRows = useMemo(() => {
    if (filterTier === 'ALL') return TRACEABILITY_ROWS;
    return TRACEABILITY_ROWS.filter(
      (r) => (r.tier || r.classification) === filterTier
    );
  }, [filterTier]);

  const getBadgeStyle = (row) => {
    const tier = row.tier || row.classification;
    if (tier === SOURCE_CLASSIFICATIONS.MANUFACTURER) {
      return 'bg-emerald-500/15 text-solar-lime border-emerald-500/35';
    }
    if (tier === SOURCE_CLASSIFICATIONS.PUBLISHED) {
      return 'bg-sky-500/15 text-ev-cyan border-sky-500/35';
    }
    return 'bg-amber-500/15 text-amber-300 border-amber-500/35';
  };

  return (
    <div className="mb-14 rounded-3xl bg-obsidian-900/90 border border-white/15 overflow-hidden shadow-2xl">
      {/* Expandable Header Bar */}
      <div className="p-5 sm:p-6 bg-obsidian-950/90 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-ev-blue/15 border border-ev-blue/35 flex items-center justify-center text-ev-cyan shrink-0">
            <Table2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-ev-cyan block mb-0.5">
              Complete Academic Audit Trail
            </span>
            <h3 className="text-lg sm:text-xl font-display font-black text-white uppercase tracking-wide">
              WHERE DID OUR DATA COME FROM?
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Full 14-point traceability matrix mapping every number, formula, and explanation to its exact source or project assumption.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/15 font-mono text-xs font-bold transition-colors shrink-0"
          aria-expanded={isExpanded}
        >
          <span>{isExpanded ? 'Collapse Audit Table' : 'Expand Audit Table (14 Rows)'}</span>
          {isExpanded ? <ChevronUp className="w-4 h-4 text-ev-cyan" /> : <ChevronDown className="w-4 h-4 text-ev-cyan" />}
        </button>
      </div>

      {/* Expandable Table Body */}
      {isExpanded && (
        <div className="animate-in fade-in duration-200">
          {/* Quick Filter Strip */}
          <div className="px-5 py-3 bg-obsidian-900/70 border-b border-white/10 flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="text-slate-400 mr-1">Filter classification:</span>
            {[
              { key: 'ALL', label: `All (${TRACEABILITY_ROWS.length})` },
              { key: SOURCE_CLASSIFICATIONS.PUBLISHED, label: 'Published Reference Data' },
              { key: SOURCE_CLASSIFICATIONS.MANUFACTURER, label: 'Manufacturer Data' },
              { key: SOURCE_CLASSIFICATIONS.ASSUMPTION, label: 'Project Model Assumptions' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilterTier(tab.key)}
                className={`px-2.5 py-1 rounded-lg border transition-all ${
                  filterTier === tab.key
                    ? 'bg-white text-obsidian-950 border-white font-bold'
                    : 'bg-obsidian-950 text-slate-300 border-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Responsive Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-obsidian-950/70 font-mono uppercase tracking-wider text-slate-400 text-[10px]">
                  <th className="p-4 min-w-[180px]">Website section</th>
                  <th className="p-4 min-w-[220px]">Information used</th>
                  <th className="p-4 min-w-[140px]">Source reference</th>
                  <th className="p-4 min-w-[190px]">Data classification</th>
                  <th className="p-4 min-w-[260px]">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredRows.map((row, idx) => (
                  <tr
                    key={row.id}
                    className={`transition-colors hover:bg-white/5 ${
                      idx % 2 === 0 ? 'bg-transparent' : 'bg-obsidian-950/30'
                    }`}
                  >
                    <td className="p-4 align-top">
                      <span className="font-display font-bold text-white block">
                        {row.topic}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {row.websiteSection}
                      </span>
                    </td>
                    <td className="p-4 align-top text-slate-200 leading-relaxed">
                      {row.informationUsed}
                    </td>
                    <td className="p-4 align-top">
                      <Citation ids={row.citations} variant="subtle" />
                    </td>
                    <td className="p-4 align-top">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full border font-mono text-[10px] font-semibold ${getBadgeStyle(
                          row
                        )}`}
                      >
                        {row.classification}
                      </span>
                    </td>
                    <td className="p-4 align-top text-slate-300 text-[11px] leading-relaxed">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
