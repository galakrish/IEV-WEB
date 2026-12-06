import React, { useState } from 'react';
import {
  BatteryCharging,
  Cpu,
  PlugZap,
  Sliders,
  Zap,
  Cog,
  RefreshCw,
  Cable,
  BookOpen,
  Building2,
  ChevronDown,
  ChevronUp,
  Info
} from 'lucide-react';
import Badge from '../common/Badge';
import { Citation, SectionSources } from '../citations';

const EV_ARCHITECTURE_COMPONENTS = [
  {
    id: 'battery-pack',
    number: '01',
    name: 'Battery Pack',
    icon: BatteryCharging,
    generalCitations: [10, 11],
    tataCitations: [6, 12],
    generalExplanation:
      'Stores electrical energy chemically in high-voltage lithium-ion modules to supply DC traction power to the drivetrain and auxiliary systems.',
    tataSpecification:
      'Tata Nexon.ev utilizes an IP67-rated, liquid-cooled Lithium Iron Phosphate (LFP) high-voltage battery pack (40.5 kWh Medium Range / 45 kWh Long Range) mounted under the floor.',
    diagramRole: 'High-Voltage DC Energy Storage',
  },
  {
    id: 'bms',
    number: '02',
    name: 'Battery Management System (BMS)',
    icon: Cpu,
    generalCitations: [11],
    tataCitations: [6, 12],
    generalExplanation:
      'Continuously monitors individual cell voltages, pack current, and temperatures; manages cell balancing, State of Charge (SoC), State of Health (SoH), and over-current protection.',
    tataSpecification:
      'Integrated Ziptron BMS enforces thermal cut-offs, active liquid-cooling circulation, and safe high-voltage isolation during fast charging or collision events.',
    diagramRole: 'Real-Time Safety & Cell Balancing',
  },
  {
    id: 'onboard-charger',
    number: '03',
    name: 'Onboard Charger (OBC)',
    icon: PlugZap,
    generalCitations: [10, 11],
    tataCitations: [6, 12],
    generalExplanation:
      'Converts incoming Alternating Current (AC) from residential or public AC EVSE outlets into regulated Direct Current (DC) suitable for charging the high-voltage battery pack.',
    tataSpecification:
      'Equipped with a 3.3 kW or 7.2 kW AC onboard charger (variant-dependent) enabling home wall-box charging with built-in AC-to-DC power factor correction.',
    diagramRole: 'AC-to-DC Rectification (~10–12% heat loss)',
  },
  {
    id: 'power-electronics',
    number: '04',
    name: 'Power Electronics Controller',
    icon: Sliders,
    generalCitations: [10, 11],
    tataCitations: [6, 12],
    generalExplanation:
      'Coordinates energy flow between the battery pack, traction inverter, and auxiliary 12V DC-DC converter based on accelerator pedal demand and thermal limits.',
    tataSpecification:
      'Manages Nexon.ev selectable drive modes (Eco, City, Sport), progressive torque mapping, and 12V auxiliary system stepping without a conventional alternator.',
    diagramRole: 'High-Voltage Power Distribution & Control',
  },
  {
    id: 'inverter',
    number: '05',
    name: 'Traction Inverter',
    icon: Zap,
    generalCitations: [10, 11],
    tataCitations: [6, 12],
    generalExplanation:
      'Transforms high-voltage DC from the battery pack into variable-frequency, three-phase AC to control electric motor speed and torque, and reverses flow during regeneration.',
    tataSpecification:
      'High-efficiency bidirectional power inverter calibrated for smooth low-speed city drivability and instant throttle response across Nexon.ev drive profiles.',
    diagramRole: 'Bidirectional DC ↔ 3-Phase AC Conversion',
  },
  {
    id: 'traction-motor',
    number: '06',
    name: 'Electric Traction Motor',
    icon: Cog,
    generalCitations: [10, 11],
    tataCitations: [6, 12],
    generalExplanation:
      'Converts three-phase electrical energy into mechanical rotation at the wheels via electromagnetic torque, typically achieving 85–95% conversion efficiency without multi-gear shifting.',
    tataSpecification:
      'Permanent Magnet Synchronous Motor (PMSM) delivering up to 106.4 kW (145 PS) peak power and 215 Nm instant torque through a single-speed reduction gearbox.',
    diagramRole: 'Electromechanical Propulsion (0 g/km TTW)',
  },
  {
    id: 'regenerative-braking',
    number: '07',
    name: 'Regenerative Braking',
    icon: RefreshCw,
    generalCitations: [10, 11, 12],
    tataCitations: [6, 12],
    generalExplanation:
      'Operates the traction motor as a generator during deceleration and braking, capturing vehicle kinetic energy and returning electrical energy to the battery pack.',
    tataSpecification:
      'Features 4 selectable regenerative braking levels (Levels 0–3) controlled via steering-mounted paddle shifters to maximize urban range recovery.',
    diagramRole: 'Kinetic Energy Recovery System',
  },
  {
    id: 'charging-system',
    number: '08',
    name: 'Charging System (AC & DC)',
    icon: Cable,
    generalCitations: [10, 11],
    tataCitations: [6, 12],
    generalExplanation:
      'Encompasses the vehicle charge port, pilot communication handshake, and external EVSE interface supporting both AC onboard charging and direct DC fast charging bypassing the OBC.',
    tataSpecification:
      'Standardized CCS2 (Combined Charging System Type 2) port supporting 15A home socket, 7.2 kW AC wall-box, and rapid DC fast charging (10–80% in ~40–56 minutes depending on pack/charger).',
    diagramRole: 'Grid / Solar Energy Transfer Interface',
  },
];

export default function EvArchitectureSection() {
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'energy' | 'propulsion'
  const [showFlowSummary, setShowFlowSummary] = useState(false);

  const visibleComponents =
    filterMode === 'all'
      ? EV_ARCHITECTURE_COMPONENTS
      : filterMode === 'energy'
      ? EV_ARCHITECTURE_COMPONENTS.filter((c) =>
          ['battery-pack', 'bms', 'onboard-charger', 'charging-system'].includes(c.id)
        )
      : EV_ARCHITECTURE_COMPONENTS.filter((c) =>
          ['power-electronics', 'inverter', 'traction-motor', 'regenerative-braking'].includes(c.id)
        );

  return (
    <section
      id="ev-architecture"
      className="py-20 bg-obsidian-900/40 border-t border-white/5 relative overflow-hidden"
    >
      {/* Subtle Ambient Lighting */}
      <div className="absolute top-16 right-10 w-80 h-80 rounded-full bg-ev-blue/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-16 left-10 w-80 h-80 rounded-full bg-solar-green/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <Badge variant="ev" className="mb-3">
              Electric Powertrain Engineering
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase mb-4">
              EV Architecture & Key Subsystems
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Inside an electric vehicle powertrain <Citation ids={[10, 11]} variant="inline" />, clearly distinguishing universal automotive engineering principles from Tata Nexon.ev manufacturer specifications <Citation ids={[6, 12]} variant="inline" />.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-obsidian-950 border border-white/10 font-mono text-xs shrink-0 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterMode === 'all'
                  ? 'bg-white text-obsidian-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All 8 Subsystems
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('energy')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterMode === 'energy'
                  ? 'bg-ev-blue text-obsidian-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Energy & Charging
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('propulsion')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterMode === 'propulsion'
                  ? 'bg-solar-lime text-obsidian-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Drive & Regen
            </button>
          </div>
        </div>

        {/* Distinction Legend Banner (General Engineering vs Tata-Specific Specs) */}
        <div className="mb-10 p-4 sm:p-5 rounded-2xl bg-obsidian-950/90 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/10 text-ev-cyan border border-sky-500/30 font-mono font-semibold">
                <BookOpen className="w-3.5 h-3.5" />
                General Engineering Principle
              </span>
              <Citation ids={[10, 11]} variant="subtle" />
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-solar-lime border border-emerald-500/30 font-mono font-semibold">
                <Building2 className="w-3.5 h-3.5" />
                Tata Nexon.ev Specification
              </span>
              <Citation ids={[6, 12]} variant="subtle" />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowFlowSummary(!showFlowSummary)}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-ev-cyan transition-colors self-start md:self-auto"
          >
            <Info className="w-3.5 h-3.5 text-ev-cyan" />
            <span>{showFlowSummary ? 'Hide Architecture Source Note' : 'Architecture Source Overview'}</span>
            {showFlowSummary ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Expandable Source Overview */}
        {showFlowSummary && (
          <div className="mb-10 p-5 rounded-2xl bg-obsidian-950 border border-ev-blue/25 text-xs text-slate-300 leading-relaxed space-y-2 animate-in fade-in duration-200">
            <p>
              <strong className="text-ev-cyan font-mono">General EV Powertrain Theory:</strong>{' '}
              Subsystem functions for the traction battery, onboard charger, power electronics controller, inverter, electric motor, and regenerative braking are grounded in the U.S. Department of Energy AFDC guide <Citation id={10} variant="subtle" /> and Ehsani et al. (3rd ed.) <Citation id={11} variant="subtle" />.
            </p>
            <p>
              <strong className="text-solar-lime font-mono">Tata Nexon.ev OEM Implementation:</strong>{' '}
              Vehicle-specific values (40.5/45 kWh LFP pack, IP67 protection, 106.4 kW / 215 Nm PMSM, 4-level paddle regen, and CCS2 charging) are sourced exclusively from Tata Motors official specifications <Citation id={6} variant="subtle" /> and the Nexon.ev Owner’s Manual <Citation id={12} variant="subtle" />.
            </p>
          </div>
        )}

        {/* 8 Architecture Component Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleComponents.map((comp) => {
            const Icon = comp.icon;

            return (
              <div
                key={comp.id}
                className="group rounded-3xl bg-obsidian-950/90 border border-white/10 hover:border-ev-blue/40 transition-all duration-300 p-5 flex flex-col justify-between shadow-xl hover:-translate-y-1"
              >
                <div>
                  {/* Card Top Header */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-ev-cyan group-hover:bg-sky-500/20 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-500">
                      SYS {comp.number}
                    </span>
                  </div>

                  {/* Component Title & Role */}
                  <h3 className="text-base font-display font-extrabold text-white mb-1 leading-snug">
                    {comp.name}
                  </h3>
                  <span className="text-[11px] font-mono text-ev-cyan/90 block mb-4">
                    {comp.diagramRole}
                  </span>

                  {/* 1. General Engineering Explanation */}
                  <div className="p-3 rounded-2xl bg-obsidian-900/90 border border-white/5 mb-3">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-300 inline-flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />
                        General Function
                      </span>
                      <Citation ids={comp.generalCitations} variant="subtle" />
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      {comp.generalExplanation}
                    </p>
                  </div>

                  {/* 2. Tata-Specific Specification */}
                  <div className="p-3 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-solar-lime inline-flex items-center gap-1">
                        <Building2 className="w-3 h-3" />
                        Tata Nexon.ev
                      </span>
                      <Citation ids={comp.tataCitations} variant="subtle" />
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      {comp.tataSpecification}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <SectionSources
          citationIds={[6, 10, 11, 12]}
          sectionLabel="EV Architecture"
        />

      </div>
    </section>
  );
}
