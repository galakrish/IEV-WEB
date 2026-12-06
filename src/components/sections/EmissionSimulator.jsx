import React, { useState } from 'react';
import {
  Sliders,
  Trees,
  Sparkles,
  Calculator,
  AlertTriangle,
  Info,
  CheckCircle2
} from 'lucide-react';
import Badge from '../common/Badge';
import { Citation, SectionSources } from '../citations';

export default function EmissionSimulator() {
  const [dailyKm, setDailyKm] = useState(40); // default 40 km/day (14,600 km/year)
  // 'epa' = Verified U.S. EPA urban tree seedling (0.060 metric ton = 60 kg CO2/tree/yr over 10-year urban growth) [13]
  // 'legacy' = Unverified 21.77 kg CO2/tree/yr rule-of-thumb assumption [15]
  const [treeMethod, setTreeMethod] = useState('epa');

  const annualKm = dailyKm * 365;

  // Website Calculation: Annual CO2 (kg/year) = CO2 emissions (g/km) × Daily distance (km) × 365 ÷ 1000
  const petrolWtw = 199;
  const gridEvWtw = 130;
  const solarEvWtw = 7;

  const petrolAnnualKg = (petrolWtw * dailyKm * 365) / 1000;
  const gridEvAnnualKg = (gridEvWtw * dailyKm * 365) / 1000;
  const solarEvAnnualKg = (solarEvWtw * dailyKm * 365) / 1000;

  // Annual savings vs petrol (in kg)
  const gridSavingsKg = petrolAnnualKg - gridEvAnnualKg;
  const solarSavingsKg = petrolAnnualKg - solarEvAnnualKg;

  // Tree equivalency factor
  const EPA_URBAN_TREE_KG_PER_YEAR = 60; // 0.060 metric ton CO2 per urban tree planted per year [13]
  const LEGACY_UNVERIFIED_KG_PER_YEAR = 21.77; // Unverified rule-of-thumb assumption [15]

  const activeTreeFactor =
    treeMethod === 'epa' ? EPA_URBAN_TREE_KG_PER_YEAR : LEGACY_UNVERIFIED_KG_PER_YEAR;

  const petrolTreesNeeded = Math.round(petrolAnnualKg / activeTreeFactor);
  const gridTreesNeeded = Math.round(gridEvAnnualKg / activeTreeFactor);
  const solarTreesNeeded = Math.max(1, Math.round(solarEvAnnualKg / activeTreeFactor));

  return (
    <section id="emissions" className="py-20 bg-obsidian-900/60 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="solar" className="mb-3">
            Real-World Impact Simulator
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight mb-4 flex items-center justify-center gap-2 flex-wrap">
            <span>Simulate Your Annual Driving Footprint</span>
            <Citation ids={[14, 15]} variant="subtle" />
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Adjust your estimated daily commute distance to project annual Well-to-Wheel CO₂ output using the website’s calculation model <Citation ids={[1, 2, 3, 5, 7, 8, 14]} variant="inline" />.
          </p>
        </div>

        {/* Main Interactive Control Card */}
        <div className="max-w-5xl mx-auto rounded-3xl bg-obsidian-900/90 border border-white/10 p-6 sm:p-10 shadow-2xl backdrop-blur-xl mb-8">
          
          {/* Slider Controls */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
              <label htmlFor="dailyKmSlider" className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-ev-cyan" />
                <span>Daily Commute Distance:</span>
              </label>
              <div className="flex items-center gap-3">
                <span className="font-mono text-2xl font-extrabold text-white">
                  {dailyKm}{' '}
                  <span className="text-xs text-slate-400 font-normal">km / day</span>
                </span>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-slate-300">
                  {annualKm.toLocaleString()} km / year
                </span>
              </div>
            </div>

            <input
              id="dailyKmSlider"
              type="range"
              min="10"
              max="150"
              step="5"
              value={dailyKm}
              onChange={(e) => setDailyKm(Number(e.target.value))}
              className="w-full h-3 bg-obsidian-800 rounded-lg appearance-none cursor-pointer accent-ev-cyan"
            />

            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-2">
              <span>10 km (City Urban)</span>
              <span>40 km (Average Commute)</span>
              <span>80 km (Daily Highway)</span>
              <span>150 km (Fleet / Commercial)</span>
            </div>
          </div>

          {/* 1. ANNUAL EMISSIONS FORMULA & INPUTS BOX */}
          <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-obsidian-950/90 border border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-ev-cyan" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-ev-cyan">
                  Annual Emissions Formula
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
                  Website Calculation (Not copied from external paper)
                </span>
              </div>
              <Citation ids={[14, 15]} variant="subtle" />
            </div>

            <div className="p-3 rounded-xl bg-obsidian-900 border border-white/5 font-mono text-xs sm:text-sm text-white font-bold mb-4">
              Annual CO₂ (kg/year) = CO₂ emissions (g/km) × Daily distance (km) × 365 ÷ 1000
            </div>

            {/* Inputs Used Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-obsidian-900/70 border border-white/5">
                <span className="text-[10px] text-slate-400 uppercase block">Input 1 • Daily Distance</span>
                <span className="text-white font-bold">{dailyKm} km / day</span>
              </div>
              <div className="p-2.5 rounded-xl bg-obsidian-900/70 border border-white/5">
                <span className="text-[10px] text-slate-400 uppercase block">Input 2 • Annual Driving Distance</span>
                <span className="text-white font-bold">{dailyKm} × 365 = {annualKm.toLocaleString()} km/yr</span>
              </div>
              <div className="p-2.5 rounded-xl bg-obsidian-900/70 border border-white/5">
                <span className="text-[10px] text-slate-400 uppercase block">
                  Input 3 • Vehicle WTW Values <Citation id={14} variant="subtle" />
                </span>
                <span className="text-slate-200 font-bold">199 / 130 / 7 g/km</span>
              </div>
            </div>
          </div>

          {/* 2. TREE OFFSET METHODOLOGY TOGGLE (EPA VERIFIED vs UNVERIFIED 21.77 kg) */}
          <div className="mb-8 p-4 rounded-2xl bg-obsidian-950/80 border border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2 flex-wrap">
                <Trees className="w-4 h-4 text-solar-lime" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                  Tree Equivalency Basis
                </span>
                <Citation ids={treeMethod === 'epa' ? [13] : [13, 15]} variant="subtle" />
              </div>

              <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-obsidian-900 border border-white/10 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => setTreeMethod('epa')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                    treeMethod === 'epa'
                      ? 'bg-emerald-500 text-obsidian-950 font-bold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>U.S. EPA Urban Tree (60 kg/yr) [13]</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTreeMethod('legacy')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                    treeMethod === 'legacy'
                      ? 'bg-amber-500 text-obsidian-950 font-bold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Unverified Rule-of-Thumb (21.77 kg/yr) [15]</span>
                </button>
              </div>
            </div>

            {treeMethod === 'epa' ? (
              <div className="text-[11px] text-slate-300 leading-relaxed flex items-start gap-2">
                <Info className="w-4 h-4 text-ev-cyan shrink-0 mt-0.5" />
                <p>
                  <strong className="text-solar-lime font-mono">EPA-Based Equivalency [13]:</strong>{' '}
                  Uses the U.S. EPA Greenhouse Gas Equivalencies Calculator factor of{' '}
                  <strong className="text-white font-mono">0.060 metric tons (60 kg) CO₂ per urban tree planted per year</strong>{' '}
                  (probability-weighted 10-year urban medium-growth coniferous/deciduous average). Actual sequestration varies by species, climate, survival rate, and age.
                </p>
              </div>
            ) : (
              <div className="text-[11px] text-amber-200 bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 leading-relaxed flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-amber-300 font-mono uppercase">Unverified Project Assumption [15]:</strong>{' '}
                  The commonly cited <strong className="text-white font-mono">21.77 kg CO₂/tree/year</strong> (48 lbs/yr) figure is <em>not</em> validated by the U.S. EPA urban-tree calculation [13] and lacks a single verifiable peer-reviewed constant. Shown strictly as an illustrative rule-of-thumb comparison, not an established scientific fact.
                </p>
              </div>
            )}
          </div>

          {/* 3 Telemetry Output Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            
            {/* Output 1: Petrol */}
            <div className="p-5 rounded-2xl bg-obsidian-950/80 border border-amber-500/25 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-mono font-semibold uppercase text-amber-400">
                    Tata Nexon Petrol (199 g/km)
                  </span>
                  <Citation ids={[14, 15]} variant="subtle" />
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white block">
                  {Math.round(petrolAnnualKg).toLocaleString()}{' '}
                  <span className="text-xs text-slate-400 font-normal">kg CO₂/yr</span>
                </span>
                <span className="text-[11px] text-slate-400 block mt-1 font-mono">
                  ({(petrolAnnualKg / 1000).toFixed(2)} metric tonnes / year)
                </span>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-slate-400">
                <Trees className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  {treeMethod === 'epa' ? 'EPA 10-yr urban tree equiv.:' : 'Unverified rule-of-thumb:'}{' '}
                  <strong className="text-white font-mono">{petrolTreesNeeded}</strong> trees
                </span>
              </div>
            </div>

            {/* Output 2: Grid EV */}
            <div className="p-5 rounded-2xl bg-obsidian-950/80 border border-sky-500/30 flex flex-col justify-between shadow-glow-ev">
              <div>
                <div className="flex items-center justify-between mb-1 gap-2">
                  <span className="text-[11px] font-mono font-semibold uppercase text-ev-cyan">
                    Nexon EV Grid (130 g/km)
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300">
                      -35%
                    </span>
                    <Citation ids={[14, 15]} variant="subtle" />
                  </div>
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white block">
                  {Math.round(gridEvAnnualKg).toLocaleString()}{' '}
                  <span className="text-xs text-slate-400 font-normal">kg CO₂/yr</span>
                </span>
                <span className="text-[11px] text-sky-400 font-medium block mt-1 font-mono">
                  Saves {Math.round(gridSavingsKg).toLocaleString()} kg CO₂ vs Petrol
                </span>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-slate-400">
                <Trees className="w-4 h-4 text-ev-cyan shrink-0" />
                <span>
                  {treeMethod === 'epa' ? 'EPA 10-yr urban tree equiv.:' : 'Unverified rule-of-thumb:'}{' '}
                  <strong className="text-white font-mono">{gridTreesNeeded}</strong> trees
                </span>
              </div>
            </div>

            {/* Output 3: Solar EV */}
            <div className="p-5 rounded-2xl bg-obsidian-950/80 border border-emerald-500/30 flex flex-col justify-between shadow-glow-solar">
              <div>
                <div className="flex items-center justify-between mb-1 gap-2">
                  <span className="text-[11px] font-mono font-semibold uppercase text-solar-lime">
                    Nexon EV Solar (7 g/km)
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                      -96%
                    </span>
                    <Citation ids={[14, 15]} variant="subtle" />
                  </div>
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold font-mono text-solar-lime block">
                  {Math.round(solarEvAnnualKg).toLocaleString()}{' '}
                  <span className="text-xs text-slate-400 font-normal">kg CO₂/yr</span>
                </span>
                <span className="text-[11px] text-emerald-400 font-medium block mt-1 font-mono">
                  Saves {Math.round(solarSavingsKg).toLocaleString()} kg CO₂ vs Petrol
                </span>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-slate-400">
                <Trees className="w-4 h-4 text-solar-lime shrink-0" />
                <span>
                  {treeMethod === 'epa' ? 'EPA 10-yr urban tree equiv.:' : 'Unverified rule-of-thumb:'}{' '}
                  <strong className="text-white font-mono">{solarTreesNeeded}</strong> trees
                </span>
              </div>
            </div>

          </div>

          {/* Key Simulation Takeaway banner */}
          <div className="p-4 rounded-2xl bg-obsidian-950/60 border border-white/10 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-solar-lime shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="text-xs sm:text-sm text-slate-300">
              <span className="font-semibold text-white">Website Model Projection: </span>
              At {dailyKm} km/day ({annualKm.toLocaleString()} km/yr), charging the Tata Nexon.ev with rooftop solar averts{' '}
              <strong className="text-solar-lime">
                {(solarSavingsKg / 1000).toFixed(2)} tonnes
              </strong>{' '}
              of operational WTW CO₂ per year compared with the Petrol baseline <Citation ids={[14, 15]} variant="subtle" />.
            </div>
          </div>

        </div>

        <SectionSources
          citationIds={[13, 14, 15]}
          matlabCalculated={true}
          sectionLabel="Annual Emissions Simulator"
        />

      </div>
    </section>
  );
}
