import React from 'react';
import {
  AlertTriangle,
  Layers,
  Battery,
  CloudSun,
  Gauge,
  CircleDollarSign,
  Info,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import Badge from '../common/Badge';
import { Citation, SectionSources } from '../citations';

export default function StudyLimitationsSection() {
  const limitations = [
    {
      id: 'vehicle-mfg',
      title: 'Vehicle Manufacturing Emissions Excluded',
      category: 'Embodied Carbon',
      citations: [1, 2, 3],
      icon: <Layers className="w-5 h-5 text-amber-400" />,
      description:
        'Cradle-to-gate emissions from body steel stamping, aluminum casting, robotic welding, paint shop curing, and final assembly line energy are excluded, whereas full LCA studies include manufacturing burdens [1, 2, 3].',
    },
    {
      id: 'battery-mfg',
      title: 'Battery Manufacturing Emissions Excluded',
      category: 'Cathode Supply Chain',
      citations: [1, 2, 3],
      icon: <Battery className="w-5 h-5 text-sky-400" />,
      description:
        'Upstream mining and chemical refining for lithium, iron phosphate (LFP), nickel, and cell fabrication energy are excluded from both EV scenarios; full cradle-to-grave LCAs evaluate battery payback periods [1, 2, 3].',
    },
    {
      id: 'end-of-life',
      title: 'End-of-Life & Recycling Excluded',
      category: 'Decommissioning',
      citations: [1, 2, 8],
      icon: <AlertTriangle className="w-5 h-5 text-rose-400" />,
      description:
        'Scrapping, hydrometallurgical battery recycling, PV panel dismantling, and material circularity impacts evaluated in comprehensive LCA frameworks [1, 2, 8] are omitted here.',
    },
    {
      id: 'grid-variability',
      title: 'Grid Factors Change by Year and Region',
      category: 'Dynamic Grid Factor',
      citations: [1, 7, 14],
      icon: <CloudSun className="w-5 h-5 text-ev-cyan" />,
      description:
        'Our Review II grid factor (727 g CO₂/kWh) reflects CEA Version 20.0 (FY 2023–24) national weighted average [7]. Regional grids and ongoing renewable expansion continuously alter actual grid carbon intensity [1, 7].',
    },
    {
      id: 'real-world-driving',
      title: 'Real-World Consumption Varies Dynamically',
      category: 'Operational Reality',
      citations: [1, 15],
      icon: <Gauge className="w-5 h-5 text-solar-lime" />,
      description:
        'Actual energy efficiency deviates from laboratory/model baselines based on traffic congestion, climate, HVAC air-conditioning load, and driving style—as documented in ICCT’s India review [1].',
    },
    {
      id: 'nexon-specific',
      title: 'Study Scope Restricted to Three Nexon Scenarios',
      category: 'Comparative Bounds',
      citations: [4, 6],
      icon: <Info className="w-5 h-5 text-amber-300" />,
      description:
        'Numerical findings apply strictly to the three Tata Nexon scenarios (Petrol [4], Grid EV [6], and Solar EV) and cannot be extrapolated directly to heavy trucks, two-wheelers, or other vehicle segments.',
    },
    {
      id: 'financial-costs',
      title: 'Purchase and Running Costs Outside Scope',
      category: 'Economic Scope',
      citations: [15],
      icon: <CircleDollarSign className="w-5 h-5 text-slate-300" />,
      description:
        'Purchase cost, financing, insurance, and running tariffs are outside the environmental WTW scope (only illustrative sample values are shown separately in the Buying Guide [15]).',
    },
  ];

  return (
    <section id="limitations" className="py-20 bg-obsidian-900/50 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <Badge variant="outline" className="mb-3">
            Academic Scope Delimitations
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase mb-4">
            Limitations of the Study
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            In accordance with standardized life-cycle assessment (LCA) boundary principles <Citation ids={[1, 2, 3, 8]} variant="inline" />, the scope, assumptions, and exclusions of this study are transparently stated below.
          </p>
        </div>

        {/* Primary Clear Explanation Banner (User Requirement) */}
        <div className="p-6 sm:p-7 rounded-3xl bg-amber-500/10 border border-amber-500/30 shadow-2xl backdrop-blur-xl mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 inline-flex items-center gap-2 mb-1">
                <span>Engineering Assessment Boundary</span>
                <Citation ids={[1, 2, 3, 8]} variant="subtle" />
              </span>
              <h3 className="text-xl font-display font-extrabold text-white mb-1">
                Operational Well-to-Wheel Study — Not a Complete Cradle-to-Grave LCA
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
                Our study is strictly an <strong className="text-white">operational Well-to-Wheel (WTW = WTT + TTW) assessment</strong>, not a complete <strong className="text-amber-300">cradle-to-grave life-cycle assessment</strong> <Citation ids={[1, 2, 3, 8]} variant="subtle" />. Comprehensive LCAs demonstrate why vehicle manufacturing, battery production, and end-of-life recycling matter for full-lifetime carbon parity <Citation ids={[1, 2, 3]} variant="subtle" />—those embodied stages are intentionally excluded here to isolate operational energy-source impacts.
              </p>
            </div>
          </div>

          <div className="shrink-0 p-3 px-4 rounded-xl bg-obsidian-950/80 border border-white/10 font-mono text-xs text-slate-300 text-center w-full md:w-auto">
            <span className="text-[10px] text-slate-500 uppercase block mb-0.5">Research Standard</span>
            <span className="text-amber-400 font-bold">Operational WTW Scope</span>
          </div>
        </div>

        {/* 7 Structured Limitation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {limitations.map((item, idx) => (
            <div
              key={item.id}
              className={`p-6 rounded-3xl bg-obsidian-950/80 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between shadow-xl ${
                idx === 6 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Citation ids={item.citations} variant="subtle" />
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                      {item.category}
                    </span>
                  </div>
                </div>

                <h4 className="text-base font-display font-bold text-white mb-2 leading-snug">
                  {item.title}
                </h4>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Boundary Condition {idx + 1} of 7</span>
                <span className="text-slate-400 font-semibold">Excluded</span>
              </div>
            </div>
          ))}
        </div>

        <SectionSources
          citationIds={[1, 2, 3, 8]}
          sectionLabel="Study Limitations"
        />

      </div>
    </section>
  );
}
