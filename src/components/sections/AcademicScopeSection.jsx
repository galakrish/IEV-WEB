import React from 'react';
import {
  Zap,
  Flame,
  Sun,
  BatteryCharging,
  CheckCircle2,
  XCircle,
  GraduationCap,
  Table2,
  BookOpen,
  Calculator,
  Building2,
  AlertCircle
} from 'lucide-react';
import Badge from '../common/Badge';
import { Citation, SectionSources } from '../citations';
import {
  PROJECT_METADATA,
  INPUT_DATA_AND_ASSUMPTIONS
} from '../../data/scenariosData';

export default function AcademicScopeSection() {
  const getTierBadgeStyle = (tier) => {
    if (tier === 'PUBLISHED') {
      return 'bg-sky-500/15 text-ev-cyan border-sky-500/35';
    }
    if (tier === 'MANUFACTURER') {
      return 'bg-emerald-500/15 text-solar-lime border-emerald-500/35';
    }
    return 'bg-amber-500/15 text-amber-300 border-amber-500/35';
  };

  return (
    <section id="methodology" className="py-20 bg-obsidian-950 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. INPUT DATA AND ASSUMPTIONS TABLE */}
        <div className="mb-20">
          <div className="max-w-3xl mb-8">
            <Badge variant="ev" className="mb-3">
              Model Inputs & Source Classification
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase mb-4">
              Input Data, Source and Assumptions
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Every numerical input driving our Well-to-Wheel equations is classified below so visitors can immediately distinguish published statutory/reference data <Citation ids={[5, 7, 8, 9]} variant="inline" />, Tata Motors manufacturer specifications <Citation ids={[4, 6]} variant="inline" />, and project modeling assumptions <Citation ids={[14, 15]} variant="inline" />.
            </p>
          </div>

          {/* Classification Legend Strip */}
          <div className="mb-6 p-4 rounded-2xl bg-obsidian-900/80 border border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-500/10 text-ev-cyan border border-sky-500/30 font-mono font-semibold">
                <BookOpen className="w-3.5 h-3.5" />
                Published Reference Data <Citation ids={[5, 7, 8, 9]} variant="subtle" />
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-solar-lime border border-emerald-500/30 font-mono font-semibold">
                <Building2 className="w-3.5 h-3.5" />
                Manufacturer Data (OEM Specs Only) <Citation ids={[4, 6]} variant="subtle" />
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30 font-mono font-semibold">
                <Calculator className="w-3.5 h-3.5" />
                Project Assumption / Derived Input <Citation ids={[14, 15]} variant="subtle" />
              </span>
            </div>

            <span className="text-[11px] font-mono text-slate-400">
              Note: Project inputs are not official Tata Motors ratings.
            </span>
          </div>

          {/* INPUT DATA, SOURCE AND ASSUMPTIONS TABLE */}
          <div className="rounded-3xl bg-obsidian-900/90 border border-white/10 overflow-hidden shadow-2xl backdrop-blur-xl">
            <div className="px-6 py-4 bg-obsidian-950/90 border-b border-white/10 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2.5">
                <Table2 className="w-4 h-4 text-ev-cyan" />
                <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                  INPUT DATA, SOURCE AND ASSUMPTIONS
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                7 Core Model Parameters
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-obsidian-950/60 font-mono uppercase tracking-wider text-slate-400 text-[11px]">
                    <th className="p-4 sm:p-5 min-w-[200px]">Parameter</th>
                    <th className="p-4 sm:p-5 min-w-[150px]">Model Value</th>
                    <th className="p-4 sm:p-5 min-w-[230px]">Classification</th>
                    <th className="p-4 sm:p-5 min-w-[280px]">Source & Explanation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {INPUT_DATA_AND_ASSUMPTIONS.map((row, idx) => (
                    <tr
                      key={row.id}
                      className={`transition-colors hover:bg-white/5 ${
                        idx % 2 === 0 ? 'bg-transparent' : 'bg-obsidian-950/30'
                      }`}
                    >
                      <td className="p-4 sm:p-5 font-display font-bold text-white text-xs sm:text-sm">
                        {row.parameter}
                      </td>
                      <td className="p-4 sm:p-5 font-mono font-extrabold text-ev-cyan text-sm whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <span>{row.modelValue}</span>
                          <Citation ids={row.citations} variant="subtle" />
                        </div>
                      </td>
                      <td className="p-4 sm:p-5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] font-semibold ${getTierBadgeStyle(
                            row.tier
                          )}`}
                        >
                          {row.classification}
                        </span>
                      </td>
                      <td className="p-4 sm:p-5 text-slate-300 leading-relaxed">
                        {row.sourceSummary}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Clear OEM Disclaimer Strip */}
            <div className="px-6 py-4 bg-obsidian-950/80 border-t border-white/10 flex items-start gap-2.5 text-xs text-slate-300">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="text-white">Source Boundary Notice:</strong> Manufacturer references <Citation ids={[4, 6]} variant="subtle" /> cover vehicle mechanical, battery, and motor architecture only. Emission factors, real-world mileage (`14 km/L`), battery energy use (`0.1607 kWh/km`), and charging efficiency (`90%`) are project modeling inputs or published energy benchmarks — <strong className="text-amber-300">not figures published by Tata Motors</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* 2. EMISSION CALCULATION METHODOLOGY */}
        <div className="mb-20">
          <div className="max-w-3xl mb-12">
            <Badge variant="ev" className="mb-3">
              Mathematical Models
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase mb-4">
              Calculation Formulas & Input Provenance
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Transparent, repeatable mathematical formulations linking our input parameters to the calculated WTT, TTW, and WTW emission outputs <Citation ids={[5, 7, 8, 9, 14, 15]} variant="inline" />.
            </p>
          </div>

          {/* 3 Separate Formula Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            
            {/* Card 1: Petrol Formula */}
            <div className="p-6 sm:p-7 rounded-3xl bg-obsidian-900/90 border border-amber-500/30 shadow-glow-petrol flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-amber-400">
                    Formula 01 • Petrol ICE
                  </span>
                  <Flame className="w-4 h-4 text-amber-400" />
                </div>

                <h3 className="text-xl font-display font-extrabold text-white mb-2">
                  Tata Nexon Petrol
                </h3>

                {/* Primary Equation */}
                <div className="p-4 rounded-2xl bg-obsidian-950 border border-white/10 mb-4 font-mono text-xs sm:text-sm text-amber-300">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                      Emission Model:
                    </span>
                    <Citation ids={[5, 14, 15]} variant="subtle" />
                  </div>
                  <strong className="text-white text-base">E</strong> = Fuel consumption (L/km) × Petrol emission factor (g/L)
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex justify-between py-1 border-b border-white/5 font-mono gap-2">
                    <span className="text-slate-400">Fuel Consumption:</span>
                    <span className="text-white inline-flex items-center gap-1">
                      1 ÷ 14 = 0.0714 L/km <Citation id={15} variant="subtle" />
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5 font-mono gap-2">
                    <span className="text-slate-400">TTW Factor (Combustion):</span>
                    <span className="text-white inline-flex items-center gap-1">
                      2310 g CO₂/L <Citation ids={[5, 14]} variant="subtle" />
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5 font-mono gap-2">
                    <span className="text-slate-400">WTT Factor (Upstream):</span>
                    <span className="text-white inline-flex items-center gap-1">
                      480 g CO₂/L <Citation id={14} variant="subtle" />
                    </span>
                  </div>
                  <div className="flex justify-between py-1 font-mono gap-2">
                    <span className="text-slate-400">Breakdown (WTT + TTW):</span>
                    <span className="text-amber-400 font-bold">34 + 165 g/km</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Calculated Total:</span>
                <span className="text-base font-black text-amber-400 inline-flex items-center gap-1.5">
                  199 g CO₂/km <Citation id={14} variant="subtle" />
                </span>
              </div>
            </div>

            {/* Card 2: Grid EV Formula */}
            <div className="p-6 sm:p-7 rounded-3xl bg-obsidian-900/90 border border-sky-500/30 shadow-glow-ev flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-ev-cyan">
                    Formula 02 • Grid EV
                  </span>
                  <Zap className="w-4 h-4 text-ev-cyan" />
                </div>

                <h3 className="text-xl font-display font-extrabold text-white mb-2">
                  Tata Nexon EV (Grid)
                </h3>

                {/* Primary Equation */}
                <div className="p-4 rounded-2xl bg-obsidian-950 border border-white/10 mb-4 font-mono text-xs sm:text-sm text-ev-cyan">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                      Emission Model:
                    </span>
                    <Citation ids={[7, 14, 15]} variant="subtle" />
                  </div>
                  <strong className="text-white text-base">E</strong> = Electricity consumed at plug (kWh/km) × Grid emission factor (g/kWh)
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex justify-between py-1 border-b border-white/5 font-mono gap-2">
                    <span className="text-slate-400">Battery Energy Use:</span>
                    <span className="text-white inline-flex items-center gap-1">
                      0.1607 kWh/km <Citation id={15} variant="subtle" />
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5 font-mono gap-2">
                    <span className="text-slate-400">Plug Energy (@ 90% eff.):</span>
                    <span className="text-white inline-flex items-center gap-1">
                      0.1786 kWh/km <Citation id={15} variant="subtle" />
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5 font-mono gap-2">
                    <span className="text-slate-400">Grid Factor (Review II):</span>
                    <span className="text-white inline-flex items-center gap-1">
                      727 g CO₂/kWh <Citation ids={[7, 14]} variant="subtle" />
                    </span>
                  </div>
                  <div className="flex justify-between py-1 font-mono gap-2">
                    <span className="text-slate-400">Breakdown (WTT + TTW):</span>
                    <span className="text-ev-cyan font-bold">130 + 0 g/km</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Calculated Total:</span>
                <span className="text-base font-black text-ev-cyan inline-flex items-center gap-1.5">
                  130 g CO₂/km <Citation id={14} variant="subtle" />
                </span>
              </div>
            </div>

            {/* Card 3: Solar EV Formula */}
            <div className="p-6 sm:p-7 rounded-3xl bg-obsidian-900/90 border border-emerald-500/30 shadow-glow-solar flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-solar-lime">
                    Formula 03 • Solar EV
                  </span>
                  <Sun className="w-4 h-4 text-solar-lime" />
                </div>

                <h3 className="text-xl font-display font-extrabold text-white mb-2">
                  Tata Nexon EV (Solar)
                </h3>

                {/* Primary Equation */}
                <div className="p-4 rounded-2xl bg-obsidian-950 border border-white/10 mb-4 font-mono text-xs sm:text-sm text-solar-lime">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                      Emission Model:
                    </span>
                    <Citation ids={[8, 9, 14, 15]} variant="subtle" />
                  </div>
                  <strong className="text-white text-base">E</strong> = Electricity consumed at plug (kWh/km) × Solar life-cycle emission factor (g/kWh)
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex justify-between py-1 border-b border-white/5 font-mono gap-2">
                    <span className="text-slate-400">Battery Energy Use:</span>
                    <span className="text-white inline-flex items-center gap-1">
                      0.1607 kWh/km <Citation id={15} variant="subtle" />
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5 font-mono gap-2">
                    <span className="text-slate-400">Plug Energy (@ 90% eff.):</span>
                    <span className="text-white inline-flex items-center gap-1">
                      0.1786 kWh/km <Citation id={15} variant="subtle" />
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5 font-mono gap-2">
                    <span className="text-slate-400">Solar Factor (Rounded):</span>
                    <span className="text-white inline-flex items-center gap-1">
                      40 g CO₂/kWh <Citation ids={[8, 9, 14]} variant="subtle" />
                    </span>
                  </div>
                  <div className="flex justify-between py-1 font-mono gap-2">
                    <span className="text-slate-400">Breakdown (WTT + TTW):</span>
                    <span className="text-solar-lime font-bold">7 + 0 g/km</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Calculated Total:</span>
                <span className="text-base font-black text-solar-lime inline-flex items-center gap-1.5">
                  7 g CO₂/km <Citation id={14} variant="subtle" />
                </span>
              </div>
            </div>

          </div>

          {/* CHARGING FORMULA & LOSSES BOX */}
          <div className="rounded-3xl bg-gradient-to-r from-obsidian-900 via-obsidian-850 to-obsidian-900 border border-white/15 p-6 sm:p-8 shadow-2xl">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-ev-cyan shrink-0">
                  <BatteryCharging className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h4 className="text-lg font-display font-bold text-white">
                      Charging Equation & Loss Accounting
                    </h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/20 text-ev-cyan font-bold">
                      Model Assumption
                    </span>
                    <Citation ids={[10, 11, 15]} variant="subtle" />
                  </div>
                  
                  {/* Primary Plug Energy Equation */}
                  <div className="my-3 p-3 px-4 rounded-xl bg-obsidian-950 border border-white/10 font-mono text-sm sm:text-base text-ev-cyan font-bold inline-flex items-center gap-2 flex-wrap">
                    <span>Plug energy = Battery energy required ÷ Charging efficiency</span>
                    <Citation id={15} variant="subtle" />
                  </div>

                  {/* Simple Language Explanation */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Using our model assumption of <strong className="text-white">90% charging efficiency</strong> <Citation id={15} variant="subtle" />, approximately 10% of wall electricity is lost as heat during AC-to-DC onboard charger conversion and battery cell internal resistance <Citation ids={[10, 11]} variant="subtle" />. Delivering <strong className="text-white">0.1607 kWh/km</strong> into the battery therefore requires drawing <strong className="text-ev-cyan">0.1607 ÷ 0.90 = 0.1786 kWh/km</strong> at the plug.
                  </p>
                </div>
              </div>

              <div className="shrink-0 p-4 rounded-2xl bg-obsidian-950 border border-white/10 text-center min-w-[210px] w-full lg:w-auto">
                <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider mb-1">
                  Model Charging Efficiency (η)
                </span>
                <span className="text-3xl font-black font-mono text-ev-cyan block">
                  90%
                </span>
                <span className="text-[10px] text-slate-500 block mt-1">
                  0.1607 ÷ 0.90 = 0.1786 kWh/km <Citation id={15} variant="subtle" />
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* 3. WHY DOES THE ENERGY SOURCE MATTER? */}
        <div className="mb-20">
          <div className="max-w-3xl mb-10">
            <Badge variant="solar" className="mb-3">
              Core Engineering Takeaway
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase mb-4">
              Why Does the Energy Source Matter?
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Four fundamental principles illustrating how electricity generation determines true vehicle sustainability, explained simply for engineering students <Citation ids={[1, 2, 3]} variant="inline" />.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Principle 1 */}
            <div className="p-6 rounded-3xl bg-obsidian-900/80 border border-amber-500/25 shadow-xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 font-display font-extrabold text-base">
                01
              </div>
              <div>
                <h4 className="text-lg font-display font-extrabold text-white mb-2 flex items-center gap-2 flex-wrap">
                  <span>Petrol Releases CO₂ During Combustion</span>
                  <Citation ids={[4, 5, 14]} variant="subtle" />
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Inside the Tata Nexon Petrol’s 1.2L Revotron engine <Citation id={4} variant="subtle" />, liquid hydrocarbon fuel is atomized with oxygen and ignited, expelling <strong className="text-white">165 g CO₂/km</strong> directly into city streets plus <strong className="text-white">34 g CO₂/km</strong> upstream <Citation id={14} variant="subtle" />.
                </p>
              </div>
            </div>

            {/* Principle 2 */}
            <div className="p-6 rounded-3xl bg-obsidian-900/80 border border-sky-500/25 shadow-xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-ev-cyan shrink-0 font-display font-extrabold text-base">
                02
              </div>
              <div>
                <h4 className="text-lg font-display font-extrabold text-white mb-2 flex items-center gap-2 flex-wrap">
                  <span>Grid EVs Have No Tailpipe, But Electricity Causes Emissions</span>
                  <Citation ids={[1, 3, 7]} variant="subtle" />
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  The Tata Nexon.ev emits zero exhaust on roads (<strong className="text-solar-lime">0 g/km</strong>) <Citation id={6} variant="subtle" />. However, charging from India’s coal-heavy national grid shifts carbon emissions upstream to thermal power plants (<strong className="text-ev-cyan">130 g/km</strong> WTT at 727 g CO₂/kWh) <Citation ids={[7, 14]} variant="subtle" />.
                </p>
              </div>
            </div>

            {/* Principle 3 */}
            <div className="p-6 rounded-3xl bg-obsidian-900/80 border border-white/15 shadow-xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/20 flex items-center justify-center text-white shrink-0 font-display font-extrabold text-base">
                03
              </div>
              <div>
                <h4 className="text-lg font-display font-extrabold text-white mb-2 flex items-center gap-2 flex-wrap">
                  <span>Cleaner Electricity Directly Reduces EV Emissions</span>
                  <Citation ids={[1, 2, 3]} variant="subtle" />
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Unlike a petrol car, an electric car automatically becomes cleaner as India expands renewable solar, hydro, and wind capacity on the national grid. Lower grid carbon intensity directly lowers operational WTW CO₂ <Citation ids={[1, 2]} variant="subtle" />.
                </p>
              </div>
            </div>

            {/* Principle 4 */}
            <div className="p-6 rounded-3xl bg-obsidian-900/80 border border-emerald-500/30 shadow-glow-solar flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-solar-lime shrink-0 font-display font-extrabold text-base">
                04
              </div>
              <div>
                <h4 className="text-lg font-display font-extrabold text-white mb-2 flex items-center gap-2 flex-wrap">
                  <span>Solar Charging Produces the Lowest Preliminary Emissions</span>
                  <Citation ids={[8, 9, 14]} variant="subtle" />
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Solar PV panels convert sunlight with zero operating combustion <Citation ids={[8, 9]} variant="subtle" />. Using our rounded 40 g CO₂/kWh solar project factor <Citation id={14} variant="subtle" />, calculated emissions drop to <strong className="text-solar-lime">7 g CO₂/km</strong> — roughly <strong className="text-white">96% lower</strong> than petrol <Citation id={15} variant="subtle" />.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* 4. SCIENTIFIC BOUNDARY CONDITIONS & SAKEC ACADEMIC ATTRIBUTION */}
        <div>
          <div className="max-w-3xl mb-8">
            <Badge variant="outline" className="mb-2">
              Research Boundaries
            </Badge>
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight uppercase">
              Scope & Academic Attribution
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* In Scope */}
            <div className="p-6 rounded-2xl bg-obsidian-900/60 border border-emerald-500/20">
              <div className="flex items-center gap-2 mb-3 text-solar-lime font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>In Scope (Modeled)</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                <li>• Well-to-Wheel operational emissions (WTT + TTW) <Citation ids={[1, 2, 3]} variant="subtle" />.</li>
                <li>• Indian Central Electricity Authority (CEA) grid intensity context <Citation id={7} variant="subtle" />.</li>
                <li>• Tata Nexon Petrol vs. Grid/Solar Nexon.ev operational scenarios <Citation ids={[4, 6, 14]} variant="subtle" />.</li>
              </ul>
            </div>

            {/* Out of Scope */}
            <div className="p-6 rounded-2xl bg-obsidian-900/60 border border-white/10">
              <div className="flex items-center gap-2 mb-3 text-slate-400 font-bold text-sm">
                <XCircle className="w-4 h-4" />
                <span>Out of Scope (Excluded)</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>• Raw mineral mining (Lithium, Nickel, Cobalt) battery pack manufacturing.</li>
                <li>• Automotive factory body stamping, welding, and painting plant energy.</li>
                <li>• Vehicle recycling and end-of-life battery second-life storage.</li>
              </ul>
            </div>
          </div>

          {/* Academic Attribution Box */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-obsidian-900 to-obsidian-850 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center text-slate-200 shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-ev-cyan block mb-1">
                  Academic Engineering Project
                </span>
                <h4 className="text-lg font-display font-bold text-white mb-1">
                  {PROJECT_METADATA.institution}
                </h4>
                <p className="text-xs text-slate-400 mb-2">
                  {PROJECT_METADATA.department} • Chembur, Mumbai - 400088
                </p>
                <div className="text-xs text-slate-300">
                  <strong>Academic Guide: </strong> {PROJECT_METADATA.guide}
                </div>
              </div>
            </div>

            <div className="shrink-0 p-3 px-4 rounded-xl bg-obsidian-950 border border-white/10 text-xs font-mono text-slate-400">
              SLA Review 1 & Review II Model Documentation
            </div>
          </div>
        </div>

        <SectionSources
          citationIds={[5, 7, 8, 9, 14, 15]}
          matlabCalculated={true}
          sectionLabel="Calculation Methodology"
        />

      </div>
    </section>
  );
}
