import React, { useState } from 'react';
import {
  Flame,
  Zap,
  Sun,
  Factory,
  Car,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Info,
  ExternalLink
} from 'lucide-react';
import Badge from '../common/Badge';
import { Citation, SectionSources, useCitation } from '../citations';
import { getReferenceById } from '../../data/references';

export default function WtwBreakdownSection() {
  const [activeFlowTab, setActiveFlowTab] = useState('all');
  const [expandedFlowSources, setExpandedFlowSources] = useState({});
  const citationContext = useCitation();

  const toggleFlowSource = (id) => {
    setExpandedFlowSources((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Three Energy Flow Paths directly matching user specifications
  const energyFlows = [
    {
      id: 'petrol',
      title: 'Tata Nexon Petrol',
      badge: 'Combustion Lifecycle',
      theme: 'amber',
      accentColor: '#F59E0B',
      borderColor: 'border-amber-500/30',
      glowClass: 'shadow-glow-petrol',
      bgGradient: 'from-amber-500/15 via-obsidian-900 to-obsidian-950',
      icon: <Flame className="w-4 h-4 text-amber-400" />,
      steps: [
        { name: 'Crude Oil Extraction', sub: 'Drilling & extraction', icon: '🛢️' },
        { name: 'Refining', sub: 'Catalytic cracking', icon: '🏭' },
        { name: 'Fuel Transportation', sub: 'Road tanker distribution', icon: '🚛' },
        { name: 'Petrol Engine', sub: '1.2L Revotron combustion', icon: '⚙️' },
        { name: 'Vehicle Movement', sub: 'Tailpipe CO₂ expelled (165g)', icon: '🚗' },
      ],
      summary:
        'Crude oil extraction → Refining → Fuel transportation → Petrol engine → Vehicle movement.',
      finding:
        'Continuous fuel burning expels 165 g/km directly into urban streets, plus 34 g/km upstream refining.',
      sourceCitations: [4, 5, 14, 15],
      primarySourceId: 5,
      sourceExplanation:
        'Upstream fuel production (480 g CO₂/L) and petrol combustion (2310 g CO₂/L) factors are informed by standard energy conversion statistics [5] and project inputs [14]. Engine architecture (1.2L Revotron ICE) is sourced from Tata Motors official specifications [4], while fuel transportation and real-world economy (14 km/L) are project model assumptions [15].',
    },
    {
      id: 'evGrid',
      title: 'Tata Nexon EV (Grid Charged)',
      badge: 'Thermal Grid Lifecycle',
      theme: 'cyan',
      accentColor: '#00D2FF',
      borderColor: 'border-sky-500/30',
      glowClass: 'shadow-glow-ev',
      bgGradient: 'from-sky-500/15 via-obsidian-900 to-obsidian-950',
      icon: <Zap className="w-4 h-4 text-ev-cyan" />,
      steps: [
        { name: 'Electricity Generation', sub: 'CEA thermal coal/gas mix', icon: '⚡' },
        { name: 'Power Transmission', sub: 'High-voltage grid lines', icon: '🗼' },
        { name: 'Charging', sub: 'AC-DC rectification loss', icon: '🔌' },
        { name: 'Battery', sub: '45 kWh Liquid-cooled LFP', icon: '🔋' },
        { name: 'Electric Motor', sub: 'High-efficiency PMSM', icon: '🔄' },
        { name: 'Vehicle Movement', sub: 'Zero tailpipe emissions (0g)', icon: '🚙' },
      ],
      summary:
        'Electricity generation → Power transmission → Charging → Battery → Electric motor → Vehicle movement.',
      finding:
        'Urban streets stay 100% clean, but upstream coal power generation accounts for 130 g/km total WTW.',
      sourceCitations: [6, 7, 10, 11, 12, 14, 15],
      primarySourceId: 7,
      sourceExplanation:
        'Indian grid generation mix and Review II carbon intensity (727 g CO₂/kWh) reference the Central Electricity Authority (CEA) CO₂ Baseline Database [7]. EV charging, battery, and electric motor power flow follow DOE [10], Ehsani et al. [11], and Tata Motors Nexon.ev documentation [6, 12], while 90% charging efficiency, 0.1607 kWh/km battery use, and the 130 g/km model output are project calculations [14, 15].',
    },
    {
      id: 'evSolar',
      title: 'Tata Nexon EV (Solar Charged)',
      badge: 'Renewable Solar Lifecycle',
      theme: 'emerald',
      accentColor: '#10B981',
      borderColor: 'border-emerald-500/30',
      glowClass: 'shadow-glow-solar',
      bgGradient: 'from-emerald-500/15 via-obsidian-900 to-obsidian-950',
      icon: <Sun className="w-4 h-4 text-solar-lime" />,
      steps: [
        { name: 'Solar Generation', sub: 'Photovoltaic rooftop array', icon: '☀️' },
        { name: 'Solar Electricity Supply', sub: 'Inverter clean solar feed', icon: '⚡' },
        { name: 'Charging', sub: 'Direct EVSE connection', icon: '🔌' },
        { name: 'Battery', sub: '45 kWh Liquid-cooled LFP', icon: '🔋' },
        { name: 'Electric Motor', sub: 'High-efficiency PMSM', icon: '🔄' },
        { name: 'Vehicle Movement', sub: 'Zero tailpipe emissions (0g)', icon: '🚙' },
      ],
      summary:
        'Solar generation → Solar electricity supply → Charging → Battery → Electric motor → Vehicle movement.',
      finding:
        'Decoupled from fossil fuels: only 7 g/km amortized silicon PV production footprint (~96% reduction).',
      sourceCitations: [6, 8, 9, 10, 11, 12, 14, 15],
      primarySourceId: 8,
      sourceExplanation:
        'Solar PV life-cycle manufacturing and electricity supply impacts reference IEA PVPS Task 12 (2024) [8] and CPWD (2024) [9]. Our study uses a rounded 40 g CO₂/kWh solar project factor and 7 g/km WTW benchmark as preliminary project inputs [14], paired with Tata Nexon.ev drivetrain specs [6, 10, 11, 12] and charging efficiency assumptions [15].',
    },
  ];

  const displayedFlows =
    activeFlowTab === 'all'
      ? energyFlows
      : energyFlows.filter((f) => f.id === activeFlowTab);

  return (
    <section id="wtw-explained" className="py-20 bg-obsidian-950 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-ev-blue/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-solar-green/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. WHAT IS WELL-TO-WHEEL? */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <Badge variant="ev" className="mb-3">
            Fundamental Science
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase mb-5">
            What is Well-to-Wheel (WTW)?
          </h2>
          
          {/* Main Definition Callout Box */}
          <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-900/90 border border-white/15 shadow-2xl backdrop-blur-xl mb-8 text-left sm:text-center">
            <p className="text-base sm:text-xl text-slate-200 font-medium leading-relaxed max-w-3xl mx-auto">
              "Well-to-Wheel (WTW) emissions are the combined emissions from producing and delivering the energy used by a vehicle and operating the vehicle itself."{' '}
              <Citation ids={[1, 2, 3, 8]} variant="inline" />
            </p>

            {/* Display: WTW = Well-to-Tank + Tank-to-Wheel */}
            <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-2 sm:gap-3 font-mono font-bold text-sm sm:text-lg">
              <span className="px-4 py-2 rounded-xl bg-ev-blue/20 text-ev-cyan border border-ev-blue/40 shadow-sm">
                WTW
              </span>
              <span className="text-slate-400">=</span>
              <span className="px-4 py-2 rounded-xl bg-sky-500/10 text-sky-300 border border-sky-500/30 shadow-sm">
                Well-to-Tank (WTT)
              </span>
              <span className="text-slate-400">+</span>
              <span className="px-4 py-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 shadow-sm">
                Tank-to-Wheel (TTW)
              </span>
              <Citation ids={[1, 2, 3]} variant="subtle" className="ml-1" />
            </div>
          </div>

          {/* Detailed Term Explanations (Dual Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            
            {/* Term 1: WELL-TO-TANK */}
            <div className="p-6 sm:p-7 rounded-2xl bg-obsidian-900/70 border border-sky-500/30 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-ev-cyan">
                      <Factory className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-sky-400 block">
                        Upstream Energy Phase
                      </span>
                      <h3 className="text-xl font-display font-extrabold text-white">
                        Well-to-Tank (WTT)
                      </h3>
                    </div>
                  </div>
                  <Citation ids={[1, 2, 3, 8]} variant="subtle" />
                </div>

                <div className="p-3 rounded-xl bg-obsidian-950/80 border border-white/5 mb-4 font-mono text-xs text-sky-200">
                  "Energy extraction, production and delivery." <Citation ids={[1, 2, 8]} variant="subtle" />
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  Encompasses all upstream environmental penalties incurred before fuel enters the car’s tank or electricity reaches the vehicle’s charging port <Citation ids={[1, 2, 3]} variant="subtle" />. For petrol, this means oil well drilling, refining, and delivery. For electric cars, this covers power generation, grid transmission, charging losses, or PV system lifecycle emissions <Citation ids={[7, 8]} variant="subtle" />.
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 text-xs text-slate-400 font-mono flex items-center justify-between gap-2 flex-wrap">
                <span>Petrol: 34 g/km</span>
                <span className="text-ev-cyan font-bold">Grid EV: 130 g/km</span>
                <span className="text-solar-lime font-bold">Solar EV: 7 g/km</span>
                <Citation id={14} variant="subtle" />
              </div>
            </div>

            {/* Term 2: TANK-TO-WHEEL */}
            <div className="p-6 sm:p-7 rounded-2xl bg-obsidian-900/70 border border-amber-500/30 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                      <Car className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-amber-400 block">
                        Driving Operation Phase
                      </span>
                      <h3 className="text-xl font-display font-extrabold text-white">
                        Tank-to-Wheel (TTW)
                      </h3>
                    </div>
                  </div>
                  <Citation ids={[1, 2, 3]} variant="subtle" />
                </div>

                <div className="p-3 rounded-xl bg-obsidian-950/80 border border-white/5 mb-4 font-mono text-xs text-amber-200">
                  "Vehicle operation and energy conversion into motion." <Citation ids={[1, 2, 3]} variant="subtle" />
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  Accounts for direct operational emissions resulting from converting onboard stored energy into vehicle motion <Citation ids={[1, 2, 3]} variant="subtle" />. The internal combustion engine in the Tata Nexon Petrol burns fuel, emitting 165 g/km directly into local air <Citation ids={[4, 5, 14]} variant="subtle" />. In contrast, both EV scenarios produce zero tailpipe emissions <Citation id={6} variant="subtle" />.
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 text-xs text-slate-400 font-mono flex items-center justify-between gap-2 flex-wrap">
                <span className="text-amber-400 font-bold">Petrol: 165 g/km</span>
                <span className="text-solar-lime font-bold">Grid EV: 0 g/km</span>
                <span className="text-solar-lime font-bold">Solar EV: 0 g/km</span>
                <Citation ids={[6, 14]} variant="subtle" />
              </div>
            </div>

          </div>
        </div>

        {/* 2. THREE ENERGY FLOW DIAGRAMS */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <Badge variant="outline" className="mb-2">
                Process Flowcharts
              </Badge>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight uppercase">
                Three Energy Flow Diagrams
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Visualizing how energy transforms from raw physical source to vehicle propulsion.
              </p>
            </div>

            {/* Filter Tabs for Diagrams */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-obsidian-900 border border-white/10 shrink-0 font-mono text-xs">
              <button
                onClick={() => setActiveFlowTab('all')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeFlowTab === 'all'
                    ? 'bg-white text-obsidian-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All 3 Flows
              </button>
              <button
                onClick={() => setActiveFlowTab('petrol')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeFlowTab === 'petrol'
                    ? 'bg-amber-500 text-obsidian-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Petrol
              </button>
              <button
                onClick={() => setActiveFlowTab('evGrid')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeFlowTab === 'evGrid'
                    ? 'bg-ev-blue text-obsidian-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Grid EV
              </button>
              <button
                onClick={() => setActiveFlowTab('evSolar')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeFlowTab === 'evSolar'
                    ? 'bg-solar-lime text-obsidian-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Solar EV
              </button>
            </div>
          </div>

          {/* Energy Flow Diagram Cards */}
          <div className="space-y-6">
            {displayedFlows.map((flow) => {
              const isExpanded = !!expandedFlowSources[flow.id];
              const primaryRef = getReferenceById(flow.primarySourceId);

              return (
                <div
                  key={flow.id}
                  className={`rounded-3xl bg-obsidian-900/90 border p-6 sm:p-8 backdrop-blur-xl transition-all shadow-2xl ${flow.borderColor} ${flow.glowClass}`}
                >
                  {/* Header row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center font-bold"
                        style={{
                          backgroundColor: `${flow.accentColor}20`,
                          border: `1px solid ${flow.accentColor}40`,
                        }}
                      >
                        {flow.icon}
                      </div>
                      <div>
                        <h4 className="text-lg sm:text-xl font-display font-extrabold text-white">
                          {flow.title}
                        </h4>
                        <span className="text-xs font-mono text-slate-400">
                          {flow.badge}
                        </span>
                      </div>
                    </div>

                    <div className="p-2 px-3 rounded-lg bg-obsidian-950 border border-white/10 font-mono text-xs text-slate-300 flex items-center gap-2">
                      <span>
                        {flow.id === 'petrol'
                          ? '199 g CO₂/km WTW'
                          : flow.id === 'evGrid'
                          ? '130 g CO₂/km WTW (-35%)'
                          : '7 g CO₂/km WTW (-96%)'}
                      </span>
                      <Citation id={14} variant="subtle" />
                    </div>
                  </div>

                  {/* The Visual Sequential Process Flow */}
                  <div className="relative py-4 overflow-x-auto">
                    <div className="flex items-center justify-between min-w-[700px] gap-2">
                      {flow.steps.map((step, idx) => {
                        const isLast = idx === flow.steps.length - 1;

                        return (
                          <React.Fragment key={step.name}>
                            {/* Step Node */}
                            <div className="flex flex-col items-center text-center flex-1 group">
                              <div
                                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-2 transition-transform group-hover:scale-110 shadow-lg border"
                                style={{
                                  backgroundColor: '#0B0F17',
                                  borderColor: `${flow.accentColor}40`,
                                  boxShadow: `0 4px 15px ${flow.accentColor}15`,
                                }}
                              >
                                <span>{step.icon}</span>
                              </div>
                              <span className="text-xs font-display font-bold text-white tracking-wide block max-w-[120px] leading-tight">
                                {step.name}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono mt-1 block max-w-[110px] leading-tight">
                                {step.sub}
                              </span>
                            </div>

                            {/* Connecting Arrow */}
                            {!isLast && (
                              <div className="flex items-center justify-center px-1 shrink-0">
                                <div className="flex items-center gap-1">
                                  <div
                                    className="w-6 h-0.5 rounded-full"
                                    style={{ backgroundColor: `${flow.accentColor}50` }}
                                  />
                                  <ChevronRight
                                    className="w-4 h-4 animate-pulse"
                                    style={{ color: flow.accentColor }}
                                  />
                                </div>
                              </div>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  </div>

                  {/* Bottom Text Summary */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="font-mono text-slate-300">
                      <span className="text-slate-500 uppercase tracking-wider block sm:inline mr-2">
                        Path Sequence:
                      </span>
                      <span className="font-semibold">{flow.summary}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 italic">
                      {flow.finding}
                    </div>
                  </div>

                  {/* 4. SOURCE PRESENTATION: "Information Source" link + Expandable Source Explanation */}
                  <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      {primaryRef?.url ? (
                        <a
                          href={primaryRef.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-ev-cyan hover:underline"
                        >
                          <Info className="w-3.5 h-3.5" />
                          <span>Information Source</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => citationContext?.openCitation?.(flow.primarySourceId)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-ev-cyan hover:underline"
                        >
                          <Info className="w-3.5 h-3.5" />
                          <span>Information Source</span>
                        </button>
                      )}
                      <Citation ids={flow.sourceCitations} variant="subtle" />
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFlowSource(flow.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-white transition-colors"
                    >
                      <span>{isExpanded ? 'Hide Source Explanation' : 'Source Explanation'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-obsidian-950/90 border border-white/10 text-xs text-slate-300 leading-relaxed animate-in fade-in duration-200">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-ev-cyan font-bold block mb-1">
                        Source Attribution & Pathway Breakdown
                      </span>
                      <p>{flow.sourceExplanation}</p>
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        </div>

        <SectionSources
          citationIds={[1, 2, 3, 8]}
          sectionLabel="Well-to-Wheel Explanation"
        />

      </div>
    </section>
  );
}
