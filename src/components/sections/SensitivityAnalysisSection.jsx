import React, { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine
} from 'recharts';
import {
  Activity,
  Zap,
  BatteryCharging,
  Flame,
  Sliders,
  Info,
  AlertTriangle
} from 'lucide-react';
import Badge from '../common/Badge';
import { Citation, SectionSources } from '../citations';

export default function SensitivityAnalysisSection() {
  // Interactive one-at-a-time sliders initialized to Review II baselines
  const [gridFactor, setGridFactor] = useState(727); // g CO2/kWh
  const [chargingEff, setChargingEff] = useState(90); // %
  const [petrolMileage, setPetrolMileage] = useState(14); // km/L

  // Baseline Constants from Model [14, 15]
  const BASELINE_EV_BATTERY_KWH_KM = 0.1607;
  const BASELINE_CHARGING_EFF = 0.9;
  const BASELINE_GRID_FACTOR = 727;
  const BASELINE_PETROL_FACTOR_TOTAL = 2310 + 480; // 2790 g CO2/L
  const BASELINE_PETROL_WTW = 199;

  // Dynamic One-at-a-Time Calculations
  const gridVariedCo2 = Math.round(
    (BASELINE_EV_BATTERY_KWH_KM / BASELINE_CHARGING_EFF) * gridFactor
  );
  const effVariedCo2 = Math.round(
    (BASELINE_EV_BATTERY_KWH_KM / (chargingEff / 100)) * BASELINE_GRID_FACTOR
  );
  const petrolVariedCo2 = Math.round(BASELINE_PETROL_FACTOR_TOTAL / petrolMileage);

  // Sensitivity Benchmark Datasets for Charts
  const gridChartData = useMemo(
    () => [
      { label: '400 g/kWh', value: Math.round((0.1607 / 0.9) * 400), isBaseline: false },
      { label: '550 g/kWh', value: Math.round((0.1607 / 0.9) * 550), isBaseline: false },
      { label: '727 g/kWh (Base)', value: 130, isBaseline: true },
      { label: '850 g/kWh', value: Math.round((0.1607 / 0.9) * 850), isBaseline: false },
      { label: `Selected (${gridFactor})`, value: gridVariedCo2, isSelected: true },
    ],
    [gridFactor, gridVariedCo2]
  );

  const effChartData = useMemo(
    () => [
      { label: '80% Eff.', value: Math.round((0.1607 / 0.8) * 727), isBaseline: false },
      { label: '85% Eff.', value: Math.round((0.1607 / 0.85) * 727), isBaseline: false },
      { label: '90% (Base)', value: 130, isBaseline: true },
      { label: '95% Eff.', value: Math.round((0.1607 / 0.95) * 727), isBaseline: false },
      { label: `Selected (${chargingEff}%)`, value: effVariedCo2, isSelected: true },
    ],
    [chargingEff, effVariedCo2]
  );

  const petrolChartData = useMemo(
    () => [
      { label: '10 km/L', value: Math.round(2790 / 10), isBaseline: false },
      { label: '12 km/L', value: Math.round(2790 / 12), isBaseline: false },
      { label: '14 km/L (Base)', value: 199, isBaseline: true },
      { label: '17.44 km/L', value: Math.round(2790 / 17.44), isBaseline: false },
      { label: `Selected (${petrolMileage})`, value: petrolVariedCo2, isSelected: true },
    ],
    [petrolMileage, petrolVariedCo2]
  );

  const CustomSensitivityTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="p-2.5 rounded-xl bg-obsidian-950 border border-white/15 shadow-xl text-xs font-mono">
          <div className="text-slate-300 font-bold">{item.label}</div>
          <div className="text-ev-cyan font-black text-sm mt-0.5">{item.value} g CO₂/km</div>
        </div>
      );
    }
    return null;
  };

  return (
    <section
      id="sensitivity"
      className="py-20 bg-obsidian-900/50 border-t border-white/5 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <Badge variant="outline" className="mb-3">
            One-at-a-Time Parametric Analysis
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase mb-4 flex items-center gap-3 flex-wrap">
            <span>Sensitivity Analysis</span>
            <Citation ids={[1, 7, 12, 15]} variant="subtle" />
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Explore how real-world variations in Indian electricity grid carbon intensity <Citation ids={[1, 7]} variant="inline" />, onboard AC–DC charging efficiency <Citation ids={[11, 12]} variant="inline" />, and petrol fuel economy <Citation ids={[1, 4]} variant="inline" /> shift Well-to-Wheel CO₂ emissions.
          </p>
        </div>

        {/* Required Sensitivity Disclaimer Banner */}
        <div className="mb-10 p-4 sm:p-5 rounded-2xl bg-obsidian-950/90 border border-amber-500/35 flex items-start gap-3.5 text-xs text-slate-200">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-mono font-bold uppercase tracking-wider text-amber-400 inline-flex items-center gap-2 mb-0.5">
              <span>Sensitivity Model Disclaimer</span>
              <Citation id={15} variant="subtle" />
            </span>
            <p className="leading-relaxed">
              "These values are generated by varying one model input at a time. They are project calculations rather than published results copied from the cited studies."
            </p>
          </div>
        </div>

        {/* 3 Interactive Sensitivity Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* PANEL 1: GRID EMISSION FACTOR VARIATION */}
          <div className="p-6 rounded-3xl bg-obsidian-950/90 border border-sky-500/30 shadow-glow-ev flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-ev-cyan flex items-center gap-1.5">
                  <Zap className="w-4 h-4" />
                  Grid Factor Variation
                </span>
                <Citation ids={[1, 7]} variant="subtle" />
              </div>

              <h3 className="text-lg font-display font-bold text-white mb-2">
                Electricity Grid Intensity
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                As India adds solar and wind capacity, grid carbon intensity drops below the CEA thermal-heavy baseline <Citation id={7} variant="subtle" />, directly lowering Grid EV emissions as highlighted in ICCT’s India review <Citation id={1} variant="subtle" />.
              </p>

              {/* Interactive Slider */}
              <div className="p-3.5 rounded-2xl bg-obsidian-900 border border-white/10 mb-4">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <label htmlFor="gridFactorSlider" className="text-slate-400">
                    Grid Factor:
                  </label>
                  <span className="text-white font-bold">{gridFactor} g CO₂/kWh</span>
                </div>
                <input
                  id="gridFactorSlider"
                  type="range"
                  min="400"
                  max="900"
                  step="5"
                  value={gridFactor}
                  onChange={(e) => setGridFactor(Number(e.target.value))}
                  className="w-full h-2 bg-obsidian-800 rounded-lg appearance-none cursor-pointer accent-ev-cyan"
                />
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/5 text-xs font-mono">
                  <span className="text-slate-400">Grid EV WTW Output:</span>
                  <span className="text-lg font-black text-ev-cyan">{gridVariedCo2} g/km</span>
                </div>
              </div>

              {/* Mini Recharts Bar Chart */}
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={gridChartData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 9 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 220]} tick={{ fill: '#94A3B8', fontSize: 9 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomSensitivityTooltip />} />
                    <ReferenceLine y={BASELINE_PETROL_WTW} stroke="#F59E0B" strokeDasharray="3 3" />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]} animationDuration={500}>
                      {gridChartData.map((entry, idx) => (
                        <Cell
                          key={`grid-cell-${idx}`}
                          fill={entry.isSelected ? '#00F0FF' : entry.isBaseline ? '#0284C7' : '#1E293B'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-white/5 text-[11px] font-mono text-slate-400 flex items-center justify-between">
              <span>Fixed: 0.1607 kWh/km @ 90%</span>
              <Citation id={15} variant="subtle" />
            </div>
          </div>

          {/* PANEL 2: CHARGING EFFICIENCY VARIATION */}
          <div className="p-6 rounded-3xl bg-obsidian-950/90 border border-emerald-500/30 shadow-glow-solar flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-solar-lime flex items-center gap-1.5">
                  <BatteryCharging className="w-4 h-4" />
                  Charging Efficiency
                </span>
                <Citation ids={[11, 12]} variant="subtle" />
              </div>

              <h3 className="text-lg font-display font-bold text-white mb-2">
                AC–DC Charging Losses
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Higher thermal losses during charging increase plug draw for the same driving distance <Citation id={11} variant="subtle" />. Proper AC wall-box practices and battery thermal management outlined in the Tata Nexon.ev Owner’s Manual <Citation id={12} variant="subtle" /> help preserve efficiency.
              </p>

              {/* Interactive Slider */}
              <div className="p-3.5 rounded-2xl bg-obsidian-900 border border-white/10 mb-4">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <label htmlFor="chargingEffSlider" className="text-slate-400">
                    Efficiency (η):
                  </label>
                  <span className="text-white font-bold">{chargingEff}%</span>
                </div>
                <input
                  id="chargingEffSlider"
                  type="range"
                  min="75"
                  max="95"
                  step="1"
                  value={chargingEff}
                  onChange={(e) => setChargingEff(Number(e.target.value))}
                  className="w-full h-2 bg-obsidian-800 rounded-lg appearance-none cursor-pointer accent-solar-lime"
                />
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/5 text-xs font-mono">
                  <span className="text-slate-400">Grid EV WTW Output:</span>
                  <span className="text-lg font-black text-solar-lime">{effVariedCo2} g/km</span>
                </div>
              </div>

              {/* Mini Recharts Bar Chart */}
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={effChartData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 9 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 220]} tick={{ fill: '#94A3B8', fontSize: 9 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomSensitivityTooltip />} />
                    <ReferenceLine y={BASELINE_PETROL_WTW} stroke="#F59E0B" strokeDasharray="3 3" />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]} animationDuration={500}>
                      {effChartData.map((entry, idx) => (
                        <Cell
                          key={`eff-cell-${idx}`}
                          fill={entry.isSelected ? '#4ADE80' : entry.isBaseline ? '#059669' : '#1E293B'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-white/5 text-[11px] font-mono text-slate-400 flex items-center justify-between">
              <span>Fixed: 0.1607 kWh/km × 727 g/kWh</span>
              <Citation id={15} variant="subtle" />
            </div>
          </div>

          {/* PANEL 3: PETROL MILEAGE VARIATION */}
          <div className="p-6 rounded-3xl bg-obsidian-950/90 border border-amber-500/30 shadow-glow-petrol flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Flame className="w-4 h-4" />
                  Petrol Mileage Variation
                </span>
                <Citation ids={[1, 4]} variant="subtle" />
              </div>

              <h3 className="text-lg font-display font-bold text-white mb-2">
                Real-World Fuel Economy
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                ICCT’s India review <Citation id={1} variant="subtle" /> shows real-world ICE fuel consumption is often 24–34% higher than laboratory test cycles. Heavy urban traffic and AC usage lower Nexon Petrol <Citation id={4} variant="subtle" /> economy well below highway figures.
              </p>

              {/* Interactive Slider */}
              <div className="p-3.5 rounded-2xl bg-obsidian-900 border border-white/10 mb-4">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <label htmlFor="petrolMileageSlider" className="text-slate-400">
                    Mileage:
                  </label>
                  <span className="text-white font-bold">{petrolMileage} km/L</span>
                </div>
                <input
                  id="petrolMileageSlider"
                  type="range"
                  min="10"
                  max="18"
                  step="0.5"
                  value={petrolMileage}
                  onChange={(e) => setPetrolMileage(Number(e.target.value))}
                  className="w-full h-2 bg-obsidian-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/5 text-xs font-mono">
                  <span className="text-slate-400">Petrol WTW Output:</span>
                  <span className="text-lg font-black text-amber-400">{petrolVariedCo2} g/km</span>
                </div>
              </div>

              {/* Mini Recharts Bar Chart */}
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={petrolChartData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 9 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 300]} tick={{ fill: '#94A3B8', fontSize: 9 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomSensitivityTooltip />} />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]} animationDuration={500}>
                      {petrolChartData.map((entry, idx) => (
                        <Cell
                          key={`petrol-cell-${idx}`}
                          fill={entry.isSelected ? '#FBBF24' : entry.isBaseline ? '#D97706' : '#1E293B'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-white/5 text-[11px] font-mono text-slate-400 flex items-center justify-between">
              <span>Fixed: (2310 + 480) g CO₂/L</span>
              <Citation ids={[5, 14, 15]} variant="subtle" />
            </div>
          </div>

        </div>

        <SectionSources
          citationIds={[1, 4, 7, 11, 12, 14, 15]}
          matlabCalculated={true}
          sectionLabel="Sensitivity Analysis"
        />

      </div>
    </section>
  );
}
