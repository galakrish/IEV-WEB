import React from 'react';
import {
  ArrowDown,
  Flame,
  Zap,
  Sun,
  GitCompare,
  BarChart3,
  BookOpen,
  ArrowRight,
  TrendingDown,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import Badge from '../common/Badge';
import VehicleVisualizer from '../common/VehicleVisualizer';
import VehicleCardVisual from '../common/VehicleCardVisual';
import { Citation, SectionSources } from '../citations';
import { COMPARISON_SCENARIOS } from '../../data/scenariosData';

export default function HeroSection({ activeScenarioId, onSelectScenario }) {
  const activeScenario =
    COMPARISON_SCENARIOS.find((s) => s.id === activeScenarioId) ||
    COMPARISON_SCENARIOS[1];

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const elem = document.querySelector(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden">
      {/* Dynamic Background Ambient Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[700px] bg-gradient-to-b from-ev-blue/15 via-emerald-500/5 to-transparent blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-28 left-8 w-72 h-72 rounded-full bg-amber-500/10 blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute top-44 right-8 w-80 h-80 rounded-full bg-ev-blue/15 blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Badge Ribbon */}
        <div className="text-center max-w-4xl mx-auto mb-6">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <Badge variant="outline">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              SLA Engineering Project Review 1
            </Badge>
            <Badge variant="ev">Well-to-Wheel (WTW) Lifecycle Analysis</Badge>
            <Badge variant="solar">SAKEC EXTC • Dr. Rohan Borgalli</Badge>
          </div>

          {/* User Requested Main Heading */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-white tracking-tight uppercase leading-[1.08] mb-5">
            PETROL VS ELECTRIC.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ev-cyan via-sky-300 to-solar-lime">
              WHICH IS CLEANER?
            </span>
          </h1>

          {/* User Requested Subtitle */}
          <p className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto mb-6">
            Discover how different energy sources affect the Well-to-Wheel CO₂ emissions of the Tata Nexon{' '}
            <Citation ids={[1, 2, 3]} variant="inline" />.
          </p>

          {/* Compact Academic Introduction Highlights with Citations [1, 2, 3] */}
          <div className="max-w-4xl mx-auto mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-left">
            <div className="p-3 rounded-xl bg-obsidian-900/70 border border-white/10 text-xs">
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono font-bold text-[10px] uppercase tracking-wider text-ev-cyan">
                  ICE vs. BEV
                </span>
                <Citation ids={[1, 2]} variant="subtle" />
              </div>
              <p className="text-slate-300 text-[11px] leading-snug">
                Contrasts petrol combustion against battery-electric drivetrains in India.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-obsidian-900/70 border border-white/10 text-xs">
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono font-bold text-[10px] uppercase tracking-wider text-amber-400">
                  Tailpipe vs. Upstream
                </span>
                <Citation ids={[1, 3]} variant="subtle" />
              </div>
              <p className="text-slate-300 text-[11px] leading-snug">
                Separates direct road exhaust (TTW) from fuel & power generation (WTT).
              </p>
            </div>

            <div className="p-3 rounded-xl bg-obsidian-900/70 border border-white/10 text-xs">
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono font-bold text-[10px] uppercase tracking-wider text-solar-lime">
                  Power Mix Impact
                </span>
                <Citation ids={[2, 3]} variant="subtle" />
              </div>
              <p className="text-slate-300 text-[11px] leading-snug">
                Shows how coal-grid vs. solar electricity reshapes real EV emissions.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-obsidian-900/70 border border-white/10 text-xs">
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono font-bold text-[10px] uppercase tracking-wider text-slate-200">
                  WTW Methodology
                </span>
                <Citation ids={[1, 2, 3]} variant="subtle" />
              </div>
              <p className="text-slate-300 text-[11px] leading-snug">
                Follows standardized Well-to-Wheel operational carbon accounting.
              </p>
            </div>
          </div>

          {/* User Requested 3 Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-14">
            {/* Button 1: Explore Comparison */}
            <a
              href="#comparison"
              onClick={(e) => handleScrollTo(e, '#comparison')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-ev-blue to-sky-600 hover:from-sky-400 hover:to-ev-blue text-obsidian-950 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase flex items-center gap-2.5 shadow-lg shadow-ev-blue/25 hover:shadow-ev-blue/40 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <GitCompare className="w-4 h-4" />
              <span>Explore Comparison</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {/* Button 2: View Emissions */}
            <a
              href="#emissions"
              onClick={(e) => handleScrollTo(e, '#emissions')}
              className="px-6 py-3.5 rounded-xl bg-obsidian-900/90 hover:bg-obsidian-850 text-white font-display font-bold text-xs sm:text-sm tracking-wider uppercase flex items-center gap-2.5 border border-white/15 hover:border-ev-blue/50 backdrop-blur-md transition-all hover:-translate-y-0.5"
            >
              <BarChart3 className="w-4 h-4 text-ev-cyan" />
              <span>View Emissions</span>
            </a>

            {/* Button 3: Understand WTW */}
            <a
              href="#wtw-explained"
              onClick={(e) => handleScrollTo(e, '#wtw-explained')}
              className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white font-display font-bold text-xs sm:text-sm tracking-wider uppercase flex items-center gap-2.5 border border-white/10 transition-all hover:-translate-y-0.5"
            >
              <BookOpen className="w-4 h-4 text-solar-lime" />
              <span>Understand WTW</span>
            </a>
          </div>
        </div>

        {/* Display of Three Vehicle Visuals (User Requested) */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">
                Vehicle Showcase Stage
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-slate-300 font-mono">
                Click any vehicle to spotlight telemetry
              </span>
            </div>
            <span className="text-xs font-mono text-slate-400">
              Active: <strong className="text-white">{activeScenario.name}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPARISON_SCENARIOS.map((sc) => {
              const isSelected = sc.id === activeScenarioId;
              const isPetrol = sc.id === 'petrol';
              const isGrid = sc.id === 'evGrid';

              return (
                <div
                  key={sc.id}
                  onClick={() => onSelectScenario(sc.id)}
                  className={`group cursor-pointer rounded-2xl bg-obsidian-900/85 border p-5 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between ${
                    isSelected
                      ? isPetrol
                        ? 'border-amber-500/60 shadow-glow-petrol ring-1 ring-amber-500/40 bg-gradient-to-b from-amber-500/10 to-obsidian-900'
                        : isGrid
                        ? 'border-sky-500/60 shadow-glow-ev ring-1 ring-sky-500/40 bg-gradient-to-b from-sky-500/10 to-obsidian-900'
                        : 'border-emerald-500/60 shadow-glow-solar ring-1 ring-emerald-500/40 bg-gradient-to-b from-emerald-500/10 to-obsidian-900'
                      : 'border-white/10 hover:border-white/20 hover:bg-obsidian-850'
                  }`}
                >
                  {/* Top card bar with scenario badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-semibold">
                      {isPetrol ? 'Scenario 1' : isGrid ? 'Scenario 2' : 'Scenario 3'}
                    </span>
                    <span
                      className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                        isPetrol
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                          : isGrid
                          ? 'bg-sky-500/10 text-ev-cyan border-sky-500/30'
                          : 'bg-emerald-500/10 text-solar-lime border-emerald-500/30'
                      }`}
                    >
                      {sc.badge}
                    </span>
                  </div>

                  {/* Large Vehicle Visual */}
                  <div className="mb-3 transition-transform group-hover:scale-[1.02]">
                    <VehicleCardVisual scenarioId={sc.id} height={180} />
                  </div>

                  {/* Vehicle Name & Energy Source */}
                  <div>
                    <h3 className="text-lg font-display font-bold text-white mb-1 group-hover:text-ev-cyan transition-colors">
                      {sc.name}
                    </h3>
                    <p className="text-xs text-slate-400 mb-4 line-clamp-1">
                      {sc.energySource}
                    </p>

                    {/* WTW Metric Callout */}
                    <div className="p-3 rounded-xl bg-obsidian-950/90 border border-white/5 flex items-center justify-between">
                      <span className="text-xs text-slate-400">Total WTW:</span>
                      <div className="text-right flex items-center gap-1.5">
                        <div>
                          <span
                            className="font-mono text-xl font-black"
                            style={{
                              color: isPetrol ? '#F59E0B' : isGrid ? '#00D2FF' : '#10B981',
                            }}
                          >
                            {sc.totalWtwCo2}
                          </span>
                          <span className="text-[11px] text-slate-400 ml-1">g CO₂/km</span>
                        </div>
                        <Citation id={14} variant="subtle" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-mono">WTT: {sc.wttCo2}g • TTW: {sc.ttwCo2}g</span>
                    <span
                      className={`font-semibold ${
                        isSelected ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
                      }`}
                    >
                      {isSelected ? '● Active' : 'Inspect'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detailed Vehicle Visualizer Viewport for Active Vehicle */}
        <div className="mt-8">
          <VehicleVisualizer scenario={activeScenario} />
        </div>

        <SectionSources
          citationIds={[1, 2, 3, 14]}
          matlabCalculated={true}
          sectionLabel="Homepage & Introduction"
        />

      </div>
    </section>
  );
}
