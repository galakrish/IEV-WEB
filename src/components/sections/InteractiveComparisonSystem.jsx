import React, { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import {
  GitCompare,
  Check,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Zap,
  Sun,
  TrendingDown,
  Info,
  Award,
  Sparkles,
  Layers,
  ArrowRight,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import Badge from '../common/Badge';
import { Citation, SectionSources } from '../citations';
import {
  COMPARISON_SCENARIOS,
  COMPARISON_TABLE_PARAMETERS,
  INPUT_DATA_AND_ASSUMPTIONS
} from '../../data/scenariosData';

const TABLE_CELL_CITATIONS = {
  tableEnergySource: {
    petrol: [4],
    evGrid: [7],
    evSolar: [8, 9],
    note: 'Petrol fuel specification from Tata Motors [4]; Grid mix from CEA [7]; Solar PV context from IEA PVPS [8] and CPWD [9].',
  },
  tableEnergyProduction: {
    petrol: [5],
    evGrid: [7],
    evSolar: [8, 9],
    note: 'Upstream crude refining context from fuel conversion standards [5]; Indian thermal/hydro/RE power mix from CEA [7]; PV module production LCA from IEA PVPS [8] & CPWD [9].',
  },
  tableEnergyDelivery: {
    petrol: [15],
    evGrid: [7, 15],
    evSolar: [8, 9, 15],
    note: 'Fuel tanker logistics and EV wallbox delivery assumptions modeled in project scope [15]; Indian grid transmission context from CEA [7]; solar supply from [8, 9].',
  },
  tableChargingLosses: {
    petrol: [],
    evGrid: [15],
    evSolar: [15],
    note: 'Not applicable to petrol refueling. EV scenarios use a 90% charging efficiency modelling assumption (~10% AC-to-DC onboard loss) [15].',
  },
  tableDrivingMechanism: {
    petrol: [4],
    evGrid: [6],
    evSolar: [6],
    note: 'Manufacturer powertrain data: 1.2L Revotron petrol engine [4] vs. Tata Nexon.ev Permanent Magnet Synchronous Motor (PMSM) [6].',
  },
  tableTailpipeCo2: {
    petrol: [4, 5, 14],
    evGrid: [6],
    evSolar: [6],
    note: 'Petrol combustion produces direct tailpipe CO₂ (165 g/km model output [14] using 2310 g CO₂/L [5, 14] at 14 km/L [15]); Nexon.ev produces zero tailpipe emissions [6].',
  },
  tableMainEmissionSource: {
    petrol: [5, 14],
    evGrid: [7, 14],
    evSolar: [8, 14],
    note: 'Petrol emissions stem from fuel refining & combustion [5, 14]; Grid EV from CEA thermal power generation [7, 14]; Solar EV from PV manufacturing lifecycle share (40 g CO₂/kWh rounded project input) [8, 14].',
  },
  tableWtwCo2: {
    petrol: [14],
    evGrid: [14],
    evSolar: [14],
    note: 'Methodology framework grounded in ICCT & Hawkins et al. [1, 2, 3]. Specific values (199, 130, and 7 g/km) are preliminary Review 1 PPT estimates pending verification [14].',
  },
};

export default function InteractiveComparisonSystem({ activeScenarioId, onSelectScenario }) {
  // Selection state: array of selected scenario IDs. Defaults to all 3.
  const [selectedIds, setSelectedIds] = useState(['petrol', 'evGrid', 'evSolar']);
  const [expandedRowKey, setExpandedRowKey] = useState(null);

  // Quick preset handlers
  const handlePreset = (preset) => {
    switch (preset) {
      case 'all':
        setSelectedIds(['petrol', 'evGrid', 'evSolar']);
        break;
      case 'petrol-vs-grid':
        setSelectedIds(['petrol', 'evGrid']);
        break;
      case 'petrol-vs-solar':
        setSelectedIds(['petrol', 'evSolar']);
        break;
      case 'grid-vs-solar':
        setSelectedIds(['evGrid', 'evSolar']);
        break;
      default:
        break;
    }
  };

  // Toggle selection with minimum of 2 vehicles constraint
  const toggleVehicle = (id) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length <= 2) {
        // Enforce comparing at least two vehicles
        return;
      }
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  // Active selected scenario objects
  const selectedScenarios = useMemo(() => {
    return COMPARISON_SCENARIOS.filter((sc) => selectedIds.includes(sc.id));
  }, [selectedIds]);

  // Baseline Petrol object (always referenced for reduction calculations)
  const petrolBaseline = COMPARISON_SCENARIOS.find((s) => s.id === 'petrol');
  const baselineWtw = petrolBaseline ? petrolBaseline.totalWtwCo2 : 199;

  // Dynamic calculations for emissions dashboard
  const chartData = useMemo(() => {
    return selectedScenarios.map((sc) => {
      // Dynamic reduction calculation vs petrol
      const reductionPercent =
        baselineWtw > 0 ? ((baselineWtw - sc.totalWtwCo2) / baselineWtw) * 100 : 0;

      return {
        id: sc.id,
        name: sc.name,
        shortName: sc.shortName,
        wtwCo2: sc.totalWtwCo2,
        wttCo2: sc.wttCo2,
        ttwCo2: sc.ttwCo2,
        reductionPercent: reductionPercent,
        reductionFormatted:
          reductionPercent === 0
            ? 'Baseline Reference'
            : `-${reductionPercent.toFixed(1)}% vs Petrol`,
        color: sc.themeHex,
      };
    });
  }, [selectedScenarios, baselineWtw]);

  // Identify highest and lowest emission scenarios dynamically among selected
  const lowestScenario = useMemo(() => {
    if (!selectedScenarios.length) return null;
    return selectedScenarios.reduce(
      (min, item) => (item.totalWtwCo2 < min.totalWtwCo2 ? item : min),
      selectedScenarios[0]
    );
  }, [selectedScenarios]);

  const highestScenario = useMemo(() => {
    if (!selectedScenarios.length) return null;
    return selectedScenarios.reduce(
      (max, item) => (item.totalWtwCo2 > max.totalWtwCo2 ? item : max),
      selectedScenarios[0]
    );
  }, [selectedScenarios]);

  // Net CO2 spread saved
  const netSavingsSpread =
    highestScenario && lowestScenario
      ? highestScenario.totalWtwCo2 - lowestScenario.totalWtwCo2
      : 0;

  // Custom Tooltip for Recharts
  const CustomChartTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="p-3.5 rounded-xl bg-obsidian-950 border border-white/20 shadow-2xl backdrop-blur-xl text-xs font-mono">
          <p className="font-display font-bold text-sm text-white mb-1.5">{data.name}</p>
          <div className="space-y-1 py-1 border-b border-white/10 text-[11px]">
            <div className="flex items-center justify-between gap-4">
              <span className="text-slate-400">WTT (Upstream):</span>
              <span className="text-slate-200 font-semibold">{data.wttCo2} g/km</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-slate-400">TTW (Tailpipe):</span>
              <span className="text-slate-200 font-semibold">{data.ttwCo2} g/km</span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4 py-1.5 border-b border-white/10">
            <span className="text-slate-400">Total WTW Emissions:</span>
            <span className="text-base font-bold" style={{ color: data.color }}>
              {data.wtwCo2} g CO₂/km
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 pt-1.5">
            <span className="text-slate-400">Derived Delta vs Petrol:</span>
            <span
              className={`font-semibold ${
                data.reductionPercent > 0 ? 'text-solar-lime' : 'text-amber-400'
              }`}
            >
              {data.reductionFormatted}
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <section id="comparison" className="py-20 bg-obsidian-900/60 border-t border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <Badge variant="ev">Interactive System</Badge>
            <Badge variant="outline">Dynamic Telemetry</Badge>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase mb-4">
            Interactive Comparison System
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Select and contrast any two vehicles or all three simultaneously. Both the comparative specification matrix and emissions telemetry graph update in real time.
          </p>
        </div>

        {/* 1. VEHICLE SELECTION CONTROLS */}
        <div className="p-6 rounded-3xl bg-obsidian-950/90 border border-white/10 backdrop-blur-xl shadow-2xl mb-12">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Step 1: Choose Vehicles to Compare
              </span>
              <p className="text-xs text-slate-400">
                Compare any two scenarios or all three side-by-side (minimum 2 selected).
              </p>
            </div>

            {/* Quick Preset Selector Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mr-1">
                Presets:
              </span>
              <button
                onClick={() => handlePreset('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all ${
                  selectedIds.length === 3
                    ? 'bg-white text-obsidian-950 shadow-sm'
                    : 'bg-obsidian-850 hover:bg-obsidian-800 text-slate-300 border border-white/10'
                }`}
              >
                All Three (3)
              </button>
              <button
                onClick={() => handlePreset('petrol-vs-grid')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all ${
                  selectedIds.length === 2 &&
                  selectedIds.includes('petrol') &&
                  selectedIds.includes('evGrid')
                    ? 'bg-ev-blue text-obsidian-950 shadow-sm'
                    : 'bg-obsidian-850 hover:bg-obsidian-800 text-slate-300 border border-white/10'
                }`}
              >
                Petrol vs Grid
              </button>
              <button
                onClick={() => handlePreset('petrol-vs-solar')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all ${
                  selectedIds.length === 2 &&
                  selectedIds.includes('petrol') &&
                  selectedIds.includes('evSolar')
                    ? 'bg-solar-lime text-obsidian-950 shadow-sm'
                    : 'bg-obsidian-850 hover:bg-obsidian-800 text-slate-300 border border-white/10'
                }`}
              >
                Petrol vs Solar
              </button>
              <button
                onClick={() => handlePreset('grid-vs-solar')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all ${
                  selectedIds.length === 2 &&
                  selectedIds.includes('evGrid') &&
                  selectedIds.includes('evSolar')
                    ? 'bg-white text-obsidian-950 shadow-sm'
                    : 'bg-obsidian-850 hover:bg-obsidian-800 text-slate-300 border border-white/10'
                }`}
              >
                Grid vs Solar
              </button>
            </div>
          </div>

          {/* 3 Interactive Vehicle Select Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {COMPARISON_SCENARIOS.map((sc) => {
              const isSelected = selectedIds.includes(sc.id);
              const isPetrol = sc.id === 'petrol';
              const isGrid = sc.id === 'evGrid';

              return (
                <div
                  key={sc.id}
                  onClick={() => toggleVehicle(sc.id)}
                  className={`cursor-pointer p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between ${
                    isSelected
                      ? isPetrol
                        ? 'bg-amber-500/15 border-amber-500/50 shadow-glow-petrol'
                        : isGrid
                        ? 'bg-sky-500/15 border-sky-500/50 shadow-glow-ev'
                        : 'bg-emerald-500/15 border-emerald-500/50 shadow-glow-solar'
                      : 'bg-obsidian-900/60 border-white/5 opacity-50 hover:opacity-80'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Checkbox indicator */}
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all ${
                        isSelected
                          ? isPetrol
                            ? 'bg-amber-500 border-amber-400 text-obsidian-950'
                            : isGrid
                            ? 'bg-ev-blue border-ev-cyan text-obsidian-950'
                            : 'bg-solar-lime border-emerald-400 text-obsidian-950'
                          : 'border-white/20 bg-obsidian-800'
                      }`}
                    >
                      {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>

                    <div>
                      <h4 className="text-sm font-display font-bold text-white">
                        {sc.name}
                      </h4>
                      <span className="text-xs font-mono text-slate-400 block mt-0.5">
                        {sc.totalWtwCo2} g CO₂/km
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span
                      className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                        isPetrol
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : isGrid
                          ? 'bg-sky-500/20 text-sky-200 border-sky-500/40'
                          : 'bg-emerald-500/20 text-emerald-200 border-emerald-500/40'
                      }`}
                    >
                      {sc.badge}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {selectedIds.length === 2 && (
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-400 font-mono">
              <Info className="w-3.5 h-3.5 text-ev-cyan" />
              <span>Comparing 2 scenarios. Click any unselected vehicle to compare all three.</span>
            </div>
          )}
        </div>

        {/* 2. DYNAMIC COMPARISON TABLE */}
        <div className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                Step 2: Technical Specification Matrix
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                Detailed Parameter Comparison
              </h3>
            </div>
            <div className="text-xs font-mono text-slate-400">
              Comparing <strong className="text-white">{selectedScenarios.length}</strong> vehicles
            </div>
          </div>

          <div className="rounded-3xl bg-obsidian-950/90 border border-white/10 overflow-hidden shadow-2xl backdrop-blur-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                
                {/* Dynamic Table Header */}
                <thead>
                  <tr className="border-b border-white/10 bg-obsidian-900/90">
                    <th className="p-4 sm:p-5 font-mono font-bold uppercase tracking-wider text-slate-400 text-xs w-1/4 min-w-[180px]">
                      Parameter
                    </th>
                    {selectedScenarios.map((sc) => {
                      const isLowest = lowestScenario && lowestScenario.id === sc.id;
                      const isPetrol = sc.id === 'petrol';

                      return (
                        <th
                          key={sc.id}
                          className={`p-4 sm:p-5 min-w-[200px] transition-all ${
                            isLowest ? 'bg-emerald-500/10 border-l border-r border-emerald-500/20' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <span className="text-sm sm:text-base font-display font-extrabold text-white block">
                                {sc.name}
                              </span>
                              <span className="text-[11px] font-mono text-slate-400">
                                {sc.shortName}
                              </span>
                            </div>
                            {isLowest && (
                              <span className="flex items-center gap-1 text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-solar-lime border border-emerald-500/40">
                                <Award className="w-3 h-3" />
                                Lowest
                              </span>
                            )}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody className="divide-y divide-white/5">
                  {COMPARISON_TABLE_PARAMETERS.map((param, idx) => {
                    const isWtwRow = param.isHighlight;
                    const rowMeta = TABLE_CELL_CITATIONS[param.key] || {};
                    const isExpanded = expandedRowKey === param.key;

                    return (
                      <React.Fragment key={param.key}>
                        <tr
                          className={`transition-colors ${
                            isWtwRow
                              ? 'bg-obsidian-900/80 font-bold border-t-2 border-b-2 border-white/15'
                              : idx % 2 === 0
                              ? 'bg-transparent'
                              : 'bg-obsidian-900/30'
                          } hover:bg-white/5`}
                        >
                          {/* Parameter Label Column */}
                          <td className="p-4 sm:p-5 font-mono font-semibold text-slate-300 align-top">
                            <div className="flex items-center gap-2 flex-wrap">
                              {isWtwRow && <Sparkles className="w-4 h-4 text-ev-cyan" />}
                              <span className={isWtwRow ? 'text-white text-sm' : ''}>
                                {param.label}
                              </span>
                              {isWtwRow && <Citation ids={[1, 2, 3]} variant="subtle" />}
                            </div>
                            {rowMeta.note && (
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedRowKey(isExpanded ? null : param.key)
                                }
                                className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-mono font-normal text-slate-400 hover:text-ev-cyan transition-colors"
                              >
                                {isExpanded ? (
                                  <>
                                    <ChevronUp className="w-3 h-3" />
                                    <span>Hide source note</span>
                                  </>
                                ) : (
                                  <>
                                    <ChevronDown className="w-3 h-3" />
                                    <span>Source details</span>
                                  </>
                                )}
                              </button>
                            )}
                          </td>

                          {/* Parameter Value Columns */}
                          {selectedScenarios.map((sc) => {
                            const val = sc[param.key];
                            const isLowest = lowestScenario && lowestScenario.id === sc.id;
                            const isTailpipe = param.key === 'tableTailpipeCo2';
                            const isLosses = param.key === 'tableChargingLosses';
                            const cellCitations = rowMeta[sc.id] || [];

                            return (
                              <td
                                key={sc.id}
                                className={`p-4 sm:p-5 transition-all align-top ${
                                  isLowest ? 'bg-emerald-500/5 border-l border-r border-emerald-500/20' : ''
                                }`}
                              >
                                {isWtwRow ? (
                                  /* Large Highlighted WTW Number */
                                  <div>
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span
                                        className="text-2xl sm:text-3xl font-black font-mono"
                                        style={{ color: sc.themeHex }}
                                      >
                                        {val}
                                      </span>
                                      <Citation ids={cellCitations} variant="subtle" />
                                    </div>
                                    <span className="text-[11px] font-mono text-slate-400 block mt-1">
                                      {sc.id === 'petrol'
                                        ? 'Baseline comparator'
                                        : `${((199 - sc.totalWtwCo2) / 199 * 100).toFixed(1)}% lower than Petrol`}
                                    </span>
                                  </div>
                                ) : isTailpipe ? (
                                  /* Tailpipe Status Pill */
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span
                                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono font-bold text-xs border ${
                                        val === 'Present'
                                          ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                                          : 'bg-emerald-500/15 text-solar-lime border-emerald-500/30'
                                      }`}
                                    >
                                      {val === 'Present' ? (
                                        <>
                                          <AlertTriangle className="w-3.5 h-3.5" />
                                          <span>Present (165 g/km)</span>
                                        </>
                                      ) : (
                                        <>
                                          <CheckCircle2 className="w-3.5 h-3.5" />
                                          <span>None (0 g/km)</span>
                                        </>
                                      )}
                                    </span>
                                    {cellCitations.length > 0 && (
                                      <Citation ids={cellCitations} variant="subtle" />
                                    )}
                                  </div>
                                ) : isLosses ? (
                                  /* Charging Losses Pill */
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span
                                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-xs border ${
                                        val === 'Not applicable'
                                          ? 'bg-slate-800 text-slate-400 border-white/10'
                                          : 'bg-sky-500/15 text-ev-cyan border-sky-500/30 font-semibold'
                                      }`}
                                    >
                                      {val === 'Not applicable' ? 'Not applicable' : 'Present (90% eff.)'}
                                    </span>
                                    {cellCitations.length > 0 && (
                                      <Citation ids={cellCitations} variant="subtle" />
                                    )}
                                  </div>
                                ) : (
                                  /* Standard Parameter Text with subtle source icon */
                                  <div className="flex items-start justify-between gap-2">
                                    <span className="text-slate-200 font-medium">
                                      {val}
                                    </span>
                                    {cellCitations.length > 0 && (
                                      <Citation
                                        ids={cellCitations}
                                        variant="subtle"
                                        className="shrink-0"
                                      />
                                    )}
                                  </div>
                                )}
                              </td>
                            );
                          })}
                        </tr>

                        {/* Expandable Source Details Row */}
                        {isExpanded && rowMeta.note && (
                          <tr className="bg-obsidian-900/90 border-b border-ev-blue/20 animate-in fade-in duration-200">
                            <td
                              colSpan={selectedScenarios.length + 1}
                              className="px-4 py-3 sm:px-5 text-[11px] font-mono text-slate-300"
                            >
                              <div className="flex items-start gap-2">
                                <Info className="w-3.5 h-3.5 text-ev-cyan shrink-0 mt-0.5" />
                                <div>
                                  <span className="text-ev-cyan font-bold uppercase mr-2">
                                    {param.label} Source Breakdown:
                                  </span>
                                  <span>{rowMeta.note}</span>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <SectionSources
            citationIds={[1, 2, 4, 6, 7, 14, 15]}
            sectionLabel="Interactive Comparison"
            className="mt-6"
          />
        </div>

        {/* 3. CO₂ EMISSIONS DASHBOARD (RECHARTS BAR CHART & DYNAMIC STATS) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                Step 3: Emissions Dashboard
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white flex items-center gap-2 flex-wrap">
                <span>Well-to-Wheel CO₂ Emissions Comparison</span>
                <Citation ids={[14, 15]} variant="subtle" />
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Model outputs derived from our input parameters <Citation ids={[5, 7, 8, 9, 14, 15]} variant="subtle" />.
              </p>
            </div>
            <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Real-Time Recharts Telemetry</span>
            </div>
          </div>

          {/* Dynamic KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
            
            {/* KPI 1: Lowest Emission Scenario (Dynamically Highlighted) */}
            <div className="p-5 rounded-2xl bg-obsidian-950/90 border border-emerald-500/40 shadow-glow-solar flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold uppercase text-solar-lime flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    Lowest-Emission Scenario
                  </span>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-solar-lime">
                    Winner
                  </span>
                </div>
                <h4 className="text-lg font-display font-extrabold text-white mb-1">
                  {lowestScenario?.name}
                </h4>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-black font-mono text-solar-lime">
                    {lowestScenario?.totalWtwCo2}
                  </span>
                  <span className="text-xs font-mono text-slate-400">g CO₂/km</span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 text-xs text-slate-300 font-mono">
                {lowestScenario?.id === 'petrol' ? (
                  <span>Reference Baseline</span>
                ) : (
                  <span>
                    <strong className="text-solar-lime">
                      {((199 - lowestScenario.totalWtwCo2) / 199 * 100).toFixed(1)}%
                    </strong>{' '}
                    lower than Petrol baseline
                  </span>
                )}
              </div>
            </div>

            {/* KPI 2: Highest Emission Scenario */}
            <div className="p-5 rounded-2xl bg-obsidian-950/90 border border-amber-500/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold uppercase text-amber-400 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Highest-Emission Scenario
                  </span>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                    Max CO₂
                  </span>
                </div>
                <h4 className="text-lg font-display font-extrabold text-white mb-1">
                  {highestScenario?.name}
                </h4>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-black font-mono text-amber-400">
                    {highestScenario?.totalWtwCo2}
                  </span>
                  <span className="text-xs font-mono text-slate-400">g CO₂/km</span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 text-xs text-slate-400 font-mono">
                {highestScenario?.id === 'petrol'
                  ? 'Internal combustion reference baseline'
                  : 'Highest emission in selected comparison set'}
              </div>
            </div>

            {/* KPI 3: Dynamic Abatement Spread */}
            <div className="p-5 rounded-2xl bg-obsidian-950/90 border border-sky-500/30 flex flex-col justify-between shadow-glow-ev">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold uppercase text-ev-cyan flex items-center gap-1">
                    <TrendingDown className="w-3.5 h-3.5" />
                    Net Carbon Delta
                  </span>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-sky-500/20 text-ev-cyan">
                    Abatement
                  </span>
                </div>
                <h4 className="text-lg font-display font-extrabold text-white mb-1">
                  Maximum CO₂ Savings
                </h4>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-black font-mono text-ev-cyan">
                    {netSavingsSpread}
                  </span>
                  <span className="text-xs font-mono text-slate-400">g CO₂/km spread</span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 text-xs text-slate-300 font-mono">
                Between <strong>{highestScenario?.shortName}</strong> and{' '}
                <strong>{lowestScenario?.shortName}</strong>
              </div>
            </div>

          </div>

          {/* Interactive Recharts Bar Chart Container */}
          <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-950/90 border border-white/10 shadow-2xl backdrop-blur-xl mb-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
              <div>
                <h4 className="text-base font-display font-bold text-white flex items-center gap-2 flex-wrap">
                  <span>CO₂ Emissions per Kilometre (g CO₂/km)</span>
                  <Citation ids={[14, 15]} variant="subtle" />
                </h4>
                <span className="text-xs font-mono text-slate-400">
                  Lower value represents superior environmental performance
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-amber-500" /> Petrol (199g)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-ev-blue" /> Grid EV (130g)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-solar-lime" /> Solar EV (7g)
                </span>
              </div>
            </div>

            <div className="h-80 sm:h-96 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 25, right: 30, left: 15, bottom: 25 }}
                  barSize={60}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.08)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    stroke="#94A3B8"
                    tick={{ fill: '#E2E8F0', fontSize: 13, fontFamily: 'Outfit', fontWeight: 600 }}
                    axisLine={{ stroke: 'rgba(255,255,255,0.15)' }}
                    tickLine={false}
                  />
                  <YAxis
                    stroke="#94A3B8"
                    domain={[0, 220]}
                    tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'monospace' }}
                    axisLine={{ stroke: 'rgba(255,255,255,0.15)' }}
                    tickLine={false}
                    label={{
                      value: 'g CO₂ / km',
                      angle: -90,
                      position: 'insideLeft',
                      fill: '#94A3B8',
                      fontSize: 11,
                    }}
                  />
                  <Tooltip content={<CustomChartTooltip />} />
                  <Bar
                    dataKey="wtwCo2"
                    name="WTW CO₂"
                    radius={[8, 8, 0, 0]}
                    animationDuration={800}
                    animationEasing="ease-out"
                  >
                    {chartData.map((entry) => (
                      <Cell
                        key={`cell-${entry.id}`}
                        fill={entry.color}
                        stroke={entry.id === lowestScenario?.id ? '#FFFFFF' : 'none'}
                        strokeWidth={entry.id === lowestScenario?.id ? 2 : 0}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Visual dynamic percentage reduction & WTT/TTW breakdown below chart */}
            <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {chartData.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    item.id === lowestScenario?.id
                      ? 'bg-emerald-500/10 border-emerald-500/30'
                      : 'bg-obsidian-900 border-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-display font-bold text-white">
                      {item.shortName}
                    </span>
                    <Citation ids={item.id === 'petrol' ? [5, 14, 15] : item.id === 'evGrid' ? [7, 14, 15] : [8, 9, 14, 15]} variant="subtle" />
                  </div>

                  {/* WTT / TTW / Total Breakdown */}
                  <div className="space-y-1 text-[11px] font-mono text-slate-300 border-b border-white/10 pb-2.5 mb-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">WTT (Upstream):</span>
                      <span className="font-semibold text-white">{item.wttCo2} g/km</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">TTW (Tailpipe):</span>
                      <span className="font-semibold text-white">{item.ttwCo2} g/km</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-slate-300 font-bold">Total WTW:</span>
                      <span className="text-base font-black" style={{ color: item.color }}>
                        {item.wtwCo2} g/km
                      </span>
                    </div>
                  </div>

                  {/* Derived Percentage Reduction */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-mono font-semibold ${
                        item.reductionPercent > 0 ? 'text-solar-lime' : 'text-slate-400'
                      }`}
                    >
                      {item.reductionFormatted}
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-400 border border-white/10">
                      {item.reductionPercent === 0 ? 'Baseline' : 'Derived calc.'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Dynamic Percentage Reduction Formula Note */}
            <div className="mt-5 p-4 rounded-2xl bg-obsidian-900/80 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-mono font-bold text-ev-cyan uppercase tracking-wider text-[11px]">
                    Derived Percentage Reduction Formula
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
                    Derived Calculation (Not copied from literature)
                  </span>
                  <Citation id={15} variant="subtle" />
                </div>
                <p className="font-mono text-slate-200 text-xs">
                  Reduction (%) = (Petrol emissions − Selected scenario emissions) / Petrol emissions × 100
                </p>
              </div>
              <div className="text-[11px] font-mono text-slate-400 md:text-right shrink-0">
                Grid EV: ~35% lower • Solar EV: ~96% lower
              </div>
            </div>

          </div>

          {/* Required Calculated Model Outputs Disclaimer */}
          <div className="p-4 sm:p-5 rounded-2xl bg-obsidian-950/90 border border-amber-500/35 flex items-start gap-3.5 text-xs text-slate-300 mb-6">
            <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-400 uppercase tracking-wider mb-1 font-mono inline-flex items-center gap-2">
                <span>Model Output Attribution Notice</span>
                <Citation ids={[14, 15]} variant="subtle" />
              </span>
              <p className="leading-relaxed text-slate-200 font-medium">
                "These results are calculated outputs from our engineering model using the listed input parameters. They are not direct emission figures published by Tata Motors or ICCT."
              </p>
            </div>
          </div>

          {/* 5. VALIDATION: Source & Assumptions Panel underneath Dashboard */}
          <div className="p-5 sm:p-6 rounded-3xl bg-obsidian-950/90 border border-white/10 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-ev-cyan block">
                  Dashboard Validation Panel
                </span>
                <h4 className="text-base font-display font-bold text-white">
                  Model Input Parameters & Source Provenance
                </h4>
              </div>
              <a
                href="#methodology"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-ev-cyan hover:underline shrink-0"
              >
                <span>View Full Input Table & Formulas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[11px] font-mono">
              {INPUT_DATA_AND_ASSUMPTIONS.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-obsidian-900/90 border border-white/5 flex flex-col justify-between gap-1.5"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-slate-400 truncate" title={item.parameter}>
                      {item.parameter}
                    </span>
                    <Citation ids={item.citations} variant="subtle" />
                  </div>
                  <div className="text-sm font-extrabold text-white">
                    {item.modelValue}
                  </div>
                  <span className="text-[10px] text-amber-300/90">
                    {item.classification}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <SectionSources
            citationIds={[1, 2, 7, 14, 15]}
            matlabCalculated={true}
            sectionLabel="CO₂ Emissions Dashboard"
            className="mt-6"
          />

        </div>

      </div>
    </section>
  );
}
