import React from 'react';
import { Flame, Zap, Sun, Check, AlertCircle, ArrowUpRight, BarChart2 } from 'lucide-react';
import Badge from '../common/Badge';
import { COMPARISON_SCENARIOS } from '../../data/scenariosData';

export default function ScenarioOverview({ onSelectScenario, activeScenarioId }) {
  return (
    <section id="comparison" className="py-20 bg-obsidian-900/40 border-t border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-12">
          <Badge variant="outline" className="mb-3">
            Comparative Matrix
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight mb-4">
            The Three Scenarios at a Glance
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            A comprehensive side-by-side engineering evaluation contrasting the Internal Combustion Engine baseline with Grid-charged and Solar-charged battery electric configurations.
          </p>
        </div>

        {/* 3 Scenario Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {COMPARISON_SCENARIOS.map((sc) => {
            const isPetrol = sc.id === 'petrol';
            const isGrid = sc.id === 'evGrid';
            const isSolar = sc.id === 'evSolar';
            const isSelected = sc.id === activeScenarioId;

            const themeBorder = isPetrol
              ? 'border-amber-500/30 hover:border-amber-500/60'
              : isGrid
              ? 'border-sky-500/30 hover:border-sky-500/60'
              : 'border-emerald-500/30 hover:border-emerald-500/60';

            const activeGlow = isSelected
              ? isPetrol
                ? 'ring-2 ring-amber-500/50 shadow-glow-petrol'
                : isGrid
                ? 'ring-2 ring-sky-500/50 shadow-glow-ev'
                : 'ring-2 ring-emerald-500/50 shadow-glow-solar'
              : '';

            return (
              <div
                key={sc.id}
                className={`rounded-2xl bg-obsidian-900/90 border transition-all duration-300 flex flex-col justify-between overflow-hidden ${themeBorder} ${activeGlow}`}
              >
                {/* Card Top Accent Bar */}
                <div
                  className="h-1.5 w-full"
                  style={{
                    backgroundColor: isPetrol ? '#F59E0B' : isGrid ? '#00D2FF' : '#10B981',
                  }}
                />

                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  {/* Badge & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase font-semibold">
                      {isPetrol ? 'Scenario 01' : isGrid ? 'Scenario 02' : 'Scenario 03'}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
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

                  {/* Title & Powertrain */}
                  <h3 className="text-2xl font-display font-bold text-white mb-1">
                    {sc.name}
                  </h3>
                  <span className="text-xs text-slate-400 font-mono mb-6 block">
                    {sc.drivetrain}
                  </span>

                  {/* Big WTW Emission Number */}
                  <div className="p-4 rounded-xl bg-obsidian-950/80 border border-white/5 mb-6">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-slate-400 font-medium">
                        Total Well-to-Wheel (WTW):
                      </span>
                      <div className="text-right">
                        <span
                          className="text-3xl font-extrabold font-mono"
                          style={{
                            color: isPetrol ? '#F59E0B' : isGrid ? '#00D2FF' : '#10B981',
                          }}
                        >
                          {sc.totalWtwCo2}
                        </span>
                        <span className="text-xs text-slate-400 ml-1">g CO₂/km</span>
                      </div>
                    </div>

                    {/* Proportional WTT vs TTW bar */}
                    <div className="mt-3">
                      <div className="flex justify-between text-[11px] font-mono mb-1 text-slate-400">
                        <span>WTT: {sc.wttCo2}g</span>
                        <span>TTW: {sc.ttwCo2}g</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-obsidian-800 overflow-hidden flex">
                        <div
                          className="h-full bg-slate-400/60"
                          style={{ width: `${(sc.wttCo2 / 199) * 100}%` }}
                          title={`Well-to-Tank: ${sc.wttCo2} g/km`}
                        />
                        <div
                          className="h-full"
                          style={{
                            width: `${(sc.ttwCo2 / 199) * 100}%`,
                            backgroundColor: isPetrol ? '#EF4444' : '#10B981',
                          }}
                          title={`Tank-to-Wheel: ${sc.ttwCo2} g/km`}
                        />
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                        <span>Upstream Energy</span>
                        <span>Tailpipe Direct</span>
                      </div>
                    </div>
                  </div>

                  {/* Detailed Specifications List */}
                  <div className="space-y-3 mb-6 text-xs flex-1">
                    <div className="flex items-start justify-between py-2 border-b border-white/5">
                      <span className="text-slate-400">Energy Source</span>
                      <span className="text-slate-200 font-medium text-right max-w-[60%]">
                        {sc.energySource}
                      </span>
                    </div>

                    <div className="flex items-start justify-between py-2 border-b border-white/5">
                      <span className="text-slate-400">Efficiency</span>
                      <span className="text-slate-200 font-mono text-right">
                        {sc.energyEfficiency}
                      </span>
                    </div>

                    <div className="flex items-start justify-between py-2 border-b border-white/5">
                      <span className="text-slate-400">Power & Torque</span>
                      <span className="text-slate-200 font-mono text-right">
                        {sc.powerHp} • {sc.torqueNm}
                      </span>
                    </div>

                    <div className="flex items-start justify-between py-2 border-b border-white/5">
                      <span className="text-slate-400">Urban Tailpipe Air Quality</span>
                      <span
                        className={`font-semibold text-right ${
                          sc.ttwCo2 === 0 ? 'text-solar-lime' : 'text-amber-400'
                        }`}
                      >
                        {sc.ttwCo2 === 0 ? 'Zero Local Emissions' : '142 g/km Exhaust + NOx'}
                      </span>
                    </div>

                    <div className="pt-2">
                      <span className="text-[11px] font-mono text-slate-500 uppercase block mb-1">
                        Key Engineering Finding
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed italic bg-obsidian-950/60 p-2.5 rounded-lg border border-white/5">
                        "{sc.keyObservation}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-4 bg-obsidian-950/60 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-mono">
                    {sc.reductionVsPetrol === 0 ? 'Baseline Model' : `${sc.reductionVsPetrol.toFixed(1)}% Cleaner`}
                  </span>
                  <button
                    onClick={() => {
                      onSelectScenario(sc.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-white text-obsidian-950'
                        : 'bg-obsidian-800 hover:bg-obsidian-700 text-slate-200 border border-white/10'
                    }`}
                  >
                    <span>{isSelected ? 'Currently Viewing' : 'Inspect Telemetry'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
