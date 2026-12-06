import React, { useState } from 'react';
import {
  Flame,
  Zap,
  Sun,
  CheckCircle2,
  AlertTriangle,
  Info,
  ArrowRight,
  X,
  Building2,
  Calculator
} from 'lucide-react';
import Badge from '../common/Badge';
import VehicleCardVisual from '../common/VehicleCardVisual';
import { Citation, SectionSources } from '../citations';
import { COMPARISON_SCENARIOS } from '../../data/scenariosData';

export default function VehicleShowcase({ onSelectScenario }) {
  const [selectedModalScenario, setSelectedModalScenario] = useState(null);

  const getThemeColors = (id) => {
    switch (id) {
      case 'petrol':
        return {
          border: 'border-amber-500/30 hover:border-amber-500/60',
          text: 'text-amber-400',
          badge: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          hex: '#F59E0B',
          glow: 'shadow-glow-petrol',
        };
      case 'evGrid':
        return {
          border: 'border-sky-500/30 hover:border-sky-500/60',
          text: 'text-ev-cyan',
          badge: 'bg-sky-500/10 text-ev-cyan border-sky-500/30',
          hex: '#00D2FF',
          glow: 'shadow-glow-ev',
        };
      case 'evSolar':
      default:
        return {
          border: 'border-emerald-500/30 hover:border-emerald-500/60',
          text: 'text-solar-lime',
          badge: 'bg-emerald-500/10 text-solar-lime border-emerald-500/30',
          hex: '#10B981',
          glow: 'shadow-glow-solar',
        };
    }
  };

  // Scenario-specific citation mapping matching IEEE database [4]-[11]
  const getCardCitations = (id) => {
    if (id === 'petrol') {
      return {
        energySource: [4],
        energyProduction: [5, 15],
        energyDelivery: [15],
        drivingMechanism: [4, 5],
        tailpipeEmissions: [4, 5, 14],
        mainEmissionSource: [5, 14],
        specs: [4],
        preliminaryWtw: [14],
      };
    }
    if (id === 'evGrid') {
      return {
        energySource: [7],
        energyProduction: [7],
        energyDelivery: [7, 15],
        drivingMechanism: [6],
        tailpipeEmissions: [6],
        mainEmissionSource: [7, 14],
        specs: [6],
        preliminaryWtw: [14],
      };
    }
    return {
      energySource: [8, 9],
      energyProduction: [8, 9],
      energyDelivery: [8, 9, 15],
      drivingMechanism: [6],
      tailpipeEmissions: [6],
      mainEmissionSource: [8, 14],
      specs: [6],
      preliminaryWtw: [14],
    };
  };

  return (
    <section id="vehicles" className="py-20 bg-obsidian-900/50 border-t border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <Badge variant="outline" className="mb-3">
            Automotive Showcase
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight uppercase mb-4">
            Vehicle Showcase
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Detailed breakdown of the three vehicle configurations, contrasting traditional internal combustion <Citation ids={[4, 5]} variant="inline" /> against two distinct electricity supply pathways for the electric powertrain <Citation ids={[6, 7, 8]} variant="inline" />.
          </p>
        </div>

        {/* Important Engineering Clarification Banner */}
        <div className="mb-12 p-4 sm:p-5 rounded-2xl bg-obsidian-950/90 border border-ev-blue/30 shadow-lg flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-ev-blue/10 border border-ev-blue/30 flex items-center justify-center text-ev-cyan shrink-0 mt-0.5">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-ev-cyan block mb-1">
              Important Engineering Clarification
            </span>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              <strong className="text-white">Grid Charged</strong> and <strong className="text-white">Solar Charged</strong> represent two electricity-supply scenarios for the <strong>Tata Nexon EV</strong> <Citation id={6} variant="subtle" />, not officially separate Tata Motors vehicle trims. Both scenarios share the same high-efficiency electric powertrain; their lifecycle environmental disparity stems entirely from the upstream electricity generation source <Citation ids={[7, 8, 9]} variant="subtle" />.
            </p>
          </div>
        </div>

        {/* Three Vehicle Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {COMPARISON_SCENARIOS.map((sc) => {
            const theme = getThemeColors(sc.id);
            const isPetrol = sc.id === 'petrol';
            const isGrid = sc.id === 'evGrid';
            const isSolar = sc.id === 'evSolar';
            const cites = getCardCitations(sc.id);

            return (
              <div
                key={sc.id}
                className={`rounded-3xl bg-obsidian-900/95 border backdrop-blur-xl transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-2xl hover:-translate-y-1 ${theme.border} ${theme.glow}`}
              >
                {/* Card Top Accent Bar */}
                <div className="h-1.5 w-full" style={{ backgroundColor: theme.hex }} />

                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  
                  {/* Top Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-mono tracking-wider text-slate-400 font-semibold uppercase">
                      {isPetrol ? 'Combustion ICE' : 'Zero-Tailpipe BEV'}
                    </span>
                    <span className={`text-xs font-bold font-mono px-2.5 py-0.5 rounded-full border ${theme.badge}`}>
                      {sc.badge}
                    </span>
                  </div>

                  {/* Vehicle Image Visual */}
                  <div className="mb-5">
                    <VehicleCardVisual scenarioId={sc.id} height={190} />
                  </div>

                  {/* Vehicle Name */}
                  <h3 className="text-2xl font-display font-extrabold text-white mb-2">
                    {sc.name}
                  </h3>

                  {/* Preliminary Estimate Label from PPT */}
                  <div className="mb-5 inline-flex items-center justify-between gap-2 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-ev-cyan" />
                      <span>Preliminary estimate from project PPT</span>
                    </span>
                    <Citation id={14} variant="subtle" />
                  </div>

                  {/* Preliminary WTW Emissions Hero Box */}
                  <div className="p-4 rounded-2xl bg-obsidian-950 border border-white/10 mb-5">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-mono text-slate-400">
                        Preliminary WTW Emissions:
                      </span>
                      <Citation ids={cites.preliminaryWtw} variant="subtle" />
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-3xl font-black font-mono" style={{ color: theme.hex }}>
                        {sc.preliminaryWtw}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {isPetrol ? 'Reference' : `-${sc.reductionVsPetrol.toFixed(1)}% vs Petrol`}
                      </span>
                    </div>
                  </div>

                  {/* Manufacturer Specs vs. Project Calculation Factor Distinction Box */}
                  {isPetrol && (
                    <div className="mb-5 p-3 rounded-2xl bg-obsidian-950/90 border border-amber-500/30 space-y-2 text-[11px]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold text-solar-lime inline-flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5" />
                          OEM Specs (Tata Motors)
                        </span>
                        <Citation id={4} variant="subtle" />
                      </div>
                      <p className="text-slate-300 leading-snug">
                        {sc.drivetrain} • {sc.powerHp} • {sc.fuelTank} Petrol tank.
                      </p>
                      <div className="h-px bg-white/10" />
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold text-amber-400 inline-flex items-center gap-1">
                          <Calculator className="w-3.5 h-3.5" />
                          Calculation Input (Not OEM)
                        </span>
                        <Citation ids={[5, 14]} variant="subtle" />
                      </div>
                      <p className="text-slate-300 leading-snug">
                        Project model uses <strong className="text-white font-mono">2310 g CO₂/L</strong> petrol combustion factor informed by fuel conversion factors <Citation id={5} variant="subtle" />.
                      </p>
                    </div>
                  )}

                  {isGrid && (
                    <div className="mb-5 p-3 rounded-2xl bg-obsidian-950/90 border border-sky-500/30 space-y-2 text-[11px]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold text-solar-lime inline-flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5" />
                          OEM Drivetrain & Battery
                        </span>
                        <Citation id={6} variant="subtle" />
                      </div>
                      <p className="text-slate-300 leading-snug">
                        {sc.drivetrain} • {sc.powerHp} • {sc.batteryCapacity}.
                      </p>
                      <div className="h-px bg-white/10" />
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold text-ev-cyan">
                          Indian Grid Emission Factor
                        </span>
                        <Citation id={7} variant="subtle" />
                      </div>
                      <p className="text-slate-300 leading-snug">
                        Review II grid factor (<strong className="text-white font-mono">727 g CO₂/kWh</strong>) informed by CEA baseline database <Citation ids={[7, 14]} variant="subtle" />.
                      </p>
                    </div>
                  )}

                  {isSolar && (
                    <div className="mb-5 p-3 rounded-2xl bg-obsidian-950/90 border border-emerald-500/30 space-y-2 text-[11px]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold text-solar-lime inline-flex items-center gap-1">
                          <Sun className="w-3.5 h-3.5" />
                          PV Life-Cycle Reference
                        </span>
                        <Citation ids={[8, 9]} variant="subtle" />
                      </div>
                      <p className="text-slate-300 leading-snug">
                        Accounts for silicon PV module manufacturing & balance-of-system lifecycle <Citation id={8} variant="subtle" /> and building solar deployment <Citation id={9} variant="subtle" />.
                      </p>
                      <div className="h-px bg-white/10" />
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold text-amber-300 inline-flex items-center gap-1">
                          <Calculator className="w-3.5 h-3.5" />
                          Rounded Project Input
                        </span>
                        <Citation id={14} variant="subtle" />
                      </div>
                      <p className="text-slate-300 leading-snug">
                        Uses <strong className="text-white font-mono">40 g CO₂/kWh</strong> as a rounded project input — <em>not an exact value copied from IEA PVPS [8] or CPWD [9]</em>.
                      </p>
                    </div>
                  )}

                  {/* Structured Core Specs */}
                  <div className="space-y-3 mb-6 text-xs flex-1">
                    
                    {/* Energy Source */}
                    <div className="p-2.5 rounded-xl bg-obsidian-950/70 border border-white/5 flex flex-col gap-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                          Energy Source
                        </span>
                        <Citation ids={cites.energySource} variant="subtle" />
                      </div>
                      <span className="text-slate-100 font-semibold">
                        {sc.energySource}
                      </span>
                    </div>

                    {/* Energy Production */}
                    <div className="p-2.5 rounded-xl bg-obsidian-950/70 border border-white/5 flex flex-col gap-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                          Energy Production
                        </span>
                        <Citation ids={cites.energyProduction} variant="subtle" />
                      </div>
                      <span className="text-slate-200">
                        {sc.energyProduction}
                      </span>
                    </div>

                    {/* Energy Delivery */}
                    <div className="p-2.5 rounded-xl bg-obsidian-950/70 border border-white/5 flex flex-col gap-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                          Energy Delivery
                        </span>
                        <Citation ids={cites.energyDelivery} variant="subtle" />
                      </div>
                      <span className="text-slate-200">
                        {sc.energyDelivery}
                      </span>
                    </div>

                    {/* Driving Mechanism */}
                    <div className="p-2.5 rounded-xl bg-obsidian-950/70 border border-white/5 flex flex-col gap-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                          Driving Mechanism
                        </span>
                        <Citation ids={cites.drivingMechanism} variant="subtle" />
                      </div>
                      <span className="text-slate-200 font-medium">
                        {sc.drivingMechanism}
                      </span>
                    </div>

                    {/* Tailpipe Emissions */}
                    <div className="p-2.5 rounded-xl bg-obsidian-950/70 border border-white/5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                          Tailpipe Emissions
                        </span>
                        <Citation ids={cites.tailpipeEmissions} variant="subtle" />
                      </div>
                      <span
                        className={`font-mono font-bold text-xs px-2.5 py-0.5 rounded-md border flex items-center gap-1 ${
                          sc.tailpipeEmissions === 'Present'
                            ? 'bg-amber-500/15 text-amber-400 border-amber-500/40'
                            : 'bg-emerald-500/15 text-solar-lime border-emerald-500/40'
                        }`}
                      >
                        {sc.tailpipeEmissions === 'Present' ? (
                          <>
                            <AlertTriangle className="w-3 h-3" />
                            <span>Present</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3 h-3" />
                            <span>None</span>
                          </>
                        )}
                      </span>
                    </div>

                    {/* Main Emission Source */}
                    <div className="p-2.5 rounded-xl bg-obsidian-950/70 border border-white/5 flex flex-col gap-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                          Main Emission Source
                        </span>
                        <Citation ids={cites.mainEmissionSource} variant="subtle" />
                      </div>
                      <span className="text-slate-300 text-[11px] leading-relaxed">
                        {sc.mainEmissionSource}
                      </span>
                    </div>

                    <SectionSources
                      compact={true}
                      citationIds={isPetrol ? [4, 5, 14] : isGrid ? [6, 7, 14] : [8, 9, 6, 14]}
                      matlabCalculated={true}
                      sectionLabel={sc.name}
                      className="mt-4"
                    />

                  </div>
                </div>

                {/* Card Action: View Details Button */}
                <div className="p-5 bg-obsidian-950/80 border-t border-white/5 flex items-center gap-3">
                  <button
                    onClick={() => setSelectedModalScenario(sc)}
                    className="w-full py-3 rounded-xl bg-obsidian-800 hover:bg-obsidian-700 text-white font-display font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 border border-white/10 hover:border-white/20 transition-all shadow-md active:scale-95"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                  <button
                    onClick={() => {
                      onSelectScenario(sc.id);
                      const target = document.querySelector('#home');
                      if (target) target.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-3.5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors text-xs font-semibold shrink-0"
                    title="Spotlight on Hero visualizer"
                  >
                    Spotlight
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Modal: View Details Dialog */}
      {selectedModalScenario && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl rounded-3xl bg-obsidian-900 border border-white/15 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-white/10 mb-6">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-ev-cyan block mb-1">
                  Technical Specifications & Research Data
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                  {selectedModalScenario.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedModalScenario(null)}
                className="p-2 rounded-xl bg-obsidian-800 hover:bg-obsidian-700 text-slate-300 hover:text-white border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Vehicle Visual */}
            <div className="mb-6">
              <VehicleCardVisual scenarioId={selectedModalScenario.id} height={180} />
            </div>

            {/* Lifecycle Phase Metrics Grid */}
            <div className="grid grid-cols-3 gap-3 mb-6 text-center">
              <div className="p-3.5 rounded-2xl bg-obsidian-950 border border-white/5">
                <span className="text-[11px] font-mono text-slate-400 block mb-1">
                  Well-to-Tank (WTT)
                </span>
                <span className="text-xl font-bold font-mono text-white block">
                  {selectedModalScenario.wttCo2} <span className="text-xs text-slate-400">g/km</span>
                </span>
                <span className="text-[10px] text-slate-500 mt-1 inline-flex items-center gap-1">
                  Upstream <Citation ids={selectedModalScenario.id === 'petrol' ? [5, 14] : selectedModalScenario.id === 'evGrid' ? [7, 14] : [8, 14]} variant="subtle" />
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-obsidian-950 border border-white/5">
                <span className="text-[11px] font-mono text-slate-400 block mb-1">
                  Tank-to-Wheel (TTW)
                </span>
                <span className="text-xl font-bold font-mono text-white block">
                  {selectedModalScenario.ttwCo2} <span className="text-xs text-slate-400">g/km</span>
                </span>
                <span className="text-[10px] text-slate-500 mt-1 inline-flex items-center gap-1">
                  On-road <Citation ids={selectedModalScenario.id === 'petrol' ? [4, 5, 14] : [6]} variant="subtle" />
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-obsidian-950 border border-white/5">
                <span className="text-[11px] font-mono text-slate-400 block mb-1">
                  Total WTW Footprint
                </span>
                <span className="text-xl font-black font-mono text-ev-cyan block">
                  {selectedModalScenario.totalWtwCo2} <span className="text-xs text-slate-400">g/km</span>
                </span>
                <span className="text-[10px] text-slate-500 mt-1 inline-flex items-center gap-1">
                  Review 1 <Citation id={14} variant="subtle" />
                </span>
              </div>
            </div>

            {/* In-depth Specifications List */}
            <div className="space-y-3 mb-6 text-xs">
              <div className="p-3 rounded-xl bg-obsidian-950/60 flex items-center justify-between gap-2 border border-white/5">
                <span className="text-slate-400 inline-flex items-center gap-1.5">
                  Drivetrain & Motor <Citation id={selectedModalScenario.id === 'petrol' ? 4 : 6} variant="subtle" />
                </span>
                <span className="text-white font-medium text-right">{selectedModalScenario.drivetrain}</span>
              </div>
              <div className="p-3 rounded-xl bg-obsidian-950/60 flex items-center justify-between gap-2 border border-white/5">
                <span className="text-slate-400 inline-flex items-center gap-1.5">
                  Power & Torque <Citation id={selectedModalScenario.id === 'petrol' ? 4 : 6} variant="subtle" />
                </span>
                <span className="text-white font-mono text-right">{selectedModalScenario.powerHp} • {selectedModalScenario.torqueNm}</span>
              </div>
              <div className="p-3 rounded-xl bg-obsidian-950/60 flex items-center justify-between gap-2 border border-white/5">
                <span className="text-slate-400 inline-flex items-center gap-1.5">
                  Energy Consumption <Citation id={15} variant="subtle" />
                </span>
                <span className="text-white font-mono text-right">{selectedModalScenario.energyEfficiency}</span>
              </div>
              <div className="p-3 rounded-xl bg-obsidian-950/60 flex items-center justify-between gap-2 border border-white/5">
                <span className="text-slate-400 inline-flex items-center gap-1.5">
                  Transmission <Citation id={selectedModalScenario.id === 'petrol' ? 4 : 6} variant="subtle" />
                </span>
                <span className="text-white text-right">{selectedModalScenario.transmission}</span>
              </div>
              {selectedModalScenario.id === 'petrol' && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col gap-1">
                  <span className="text-amber-300 font-mono font-bold inline-flex items-center gap-1.5">
                    Project Calculation Input vs. OEM Data <Citation ids={[5, 14]} variant="subtle" />
                  </span>
                  <p className="text-slate-200 leading-relaxed">
                    While engine specs come from Tata Motors [4], the combustion emission factor of <strong className="font-mono text-white">2310 g CO₂/L</strong> is a project calculation input informed by fuel conversion factors [5].
                  </p>
                </div>
              )}
              {selectedModalScenario.id === 'evSolar' && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col gap-1">
                  <span className="text-solar-lime font-mono font-bold inline-flex items-center gap-1.5">
                    Rounded Solar Factor Notice <Citation ids={[8, 9, 14]} variant="subtle" />
                  </span>
                  <p className="text-slate-200 leading-relaxed">
                    Our project uses <strong className="font-mono text-white">40 g CO₂/kWh</strong> as a rounded solar emission factor — labeled explicitly as a project modeling input [14], not an exact figure copied from IEA PVPS [8] or CPWD [9].
                  </p>
                </div>
              )}
              <div className="p-3 rounded-xl bg-obsidian-950/60 flex flex-col gap-1 border border-white/5">
                <span className="text-slate-400">Key Engineering Finding</span>
                <p className="text-slate-200 italic leading-relaxed">
                  "{selectedModalScenario.keyObservation}"
                </p>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setSelectedModalScenario(null)}
                className="px-5 py-2.5 rounded-xl bg-obsidian-800 hover:bg-obsidian-700 text-slate-300 hover:text-white text-xs font-semibold transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onSelectScenario(selectedModalScenario.id);
                  setSelectedModalScenario(null);
                  const target = document.querySelector('#home');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-ev-blue to-sky-600 text-obsidian-950 text-xs font-bold font-display uppercase tracking-wider"
              >
                Spotlight on Visualizer
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
