import React, { useState, useMemo } from 'react';
import {
  Compass,
  Sliders,
  IndianRupee,
  Zap,
  Sun,
  Flame,
  TrendingDown,
  Clock,
  Info,
  Calculator,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import Badge from '../common/Badge';
import { Citation, SectionSources } from '../citations';

export default function BuyingGuideSection() {
  const [dailyKm, setDailyKm] = useState(40);
  const [budgetTier, setBudgetTier] = useState('mid'); // 'entry' | 'mid' | 'premium'
  const [hasDedicatedCharging, setHasDedicatedCharging] = useState(true);
  const [hasSolar, setHasSolar] = useState(false);

  // Sample Illustrative Financial Assumptions (explicitly labeled [15])
  const PETROL_PRICE_PER_LITRE = 100; // ₹100/litre
  const GRID_TARIFF_PER_KWH = 8; // ₹8/kWh
  const EV_PURCHASE_DIFF = 400000; // ₹4,00,000

  // Model Technical Inputs [14, 15]
  const PETROL_MILEAGE_KM_L = 14; // km/L
  const EV_PLUG_KWH_PER_KM = 0.1607 / 0.9; // ~0.1786 kWh/km at plug @ 90% charging efficiency

  const annualKm = dailyKm * 365;

  // Running Cost per km Calculations (Sample Illustrative Values)
  const petrolCostPerKm = PETROL_PRICE_PER_LITRE / PETROL_MILEAGE_KM_L; // ₹7.14/km
  const gridEvCostPerKm = EV_PLUG_KWH_PER_KM * GRID_TARIFF_PER_KWH; // ₹1.43/km

  // Annual Running Costs
  const petrolAnnualCost = petrolCostPerKm * annualKm;
  const gridEvAnnualCost = gridEvCostPerKm * annualKm;
  const annualFuelSavingsGrid = petrolAnnualCost - gridEvAnnualCost;

  // Payback Calculations
  const savingsPerKmGrid = petrolCostPerKm - gridEvCostPerKm;
  const paybackYearsGrid =
    annualFuelSavingsGrid > 0 ? EV_PURCHASE_DIFF / annualFuelSavingsGrid : Infinity;
  const breakEvenKmGrid =
    savingsPerKmGrid > 0 ? EV_PURCHASE_DIFF / savingsPerKmGrid : Infinity;

  // Solar Marginal Scenario (if rooftop solar offsets ₹8/kWh grid tariff)
  const solarAnnualSavingsVsPetrol = petrolAnnualCost; // assumes ₹0/kWh marginal captive solar electricity
  const paybackYearsSolar =
    solarAnnualSavingsVsPetrol > 0 ? EV_PURCHASE_DIFF / solarAnnualSavingsVsPetrol : Infinity;
  const breakEvenKmSolar =
    petrolCostPerKm > 0 ? EV_PURCHASE_DIFF / petrolCostPerKm : Infinity;

  // CO2 Reduction Calculations [14, 15]
  const petrolAnnualCo2Kg = (199 * annualKm) / 1000;
  const gridEvAnnualCo2Kg = (130 * annualKm) / 1000;
  const solarEvAnnualCo2Kg = (7 * annualKm) / 1000;

  const gridCo2SavedKg = petrolAnnualCo2Kg - gridEvAnnualCo2Kg;
  const solarCo2SavedKg = petrolAnnualCo2Kg - solarEvAnnualCo2Kg;

  // Recommendation Logic combining Commute, Budget, Charging, and Solar Availability
  const recommendation = useMemo(() => {
    if (budgetTier === 'entry') {
      return {
        scenario: 'Tata Nexon Petrol',
        accent: 'amber',
        citationIds: [4, 15],
        reason:
          'Within an ₹8–12 Lakh budget ceiling, the Tata Nexon Petrol [4] avoids the higher upfront EV purchase difference (₹4,00,000 sample differential [15]).',
      };
    }

    if (hasSolar && hasDedicatedCharging) {
      return {
        scenario: 'Tata Nexon EV (Solar Charged)',
        accent: 'solar',
        citationIds: [6, 8, 9, 14, 15],
        reason:
          'With dedicated home charging and rooftop solar availability, the Nexon.ev [6] achieves ~96% lower WTW CO₂ [14] and the fastest sample payback period [15].',
      };
    }

    if (hasDedicatedCharging && paybackYearsGrid <= 4.5) {
      return {
        scenario: 'Tata Nexon EV (Grid Charged)',
        accent: 'ev',
        citationIds: [6, 7, 14, 15],
        reason:
          'At your daily commute distance with dedicated AC charging, the Grid-charged Nexon.ev [6] delivers ~35% lower WTW CO₂ [14] (accounting for CEA grid context [7]) and recovers the ₹4,00,000 sample price differential within ~' +
          paybackYearsGrid.toFixed(1) +
          ' years [15].',
      };
    }

    if (!hasDedicatedCharging && dailyKm < 30) {
      return {
        scenario: 'Tata Nexon Petrol',
        accent: 'amber',
        citationIds: [4, 15],
        reason:
          'Without dedicated home/office charging and with a short daily commute (<30 km/day), the sample payback exceeds 5 years, making the Petrol ICE [4] more practical until charging access improves.',
      };
    }

    return {
      scenario: 'Tata Nexon EV (Grid Charged)',
      accent: 'ev',
      citationIds: [6, 7, 14, 15],
      reason:
        'A strong balance of zero urban tailpipe emissions [6], ~35% WTW CO₂ reduction under Indian grid generation [7, 14], and substantial fuel cost savings over petrol [15].',
    };
  }, [budgetTier, hasSolar, hasDedicatedCharging, paybackYearsGrid, dailyKm]);

  return (
    <section
      id="buying-guide"
      className="py-20 bg-obsidian-950 border-t border-white/5 relative overflow-hidden"
    >
      <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-ev-blue/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <Badge variant="ev" className="mb-3">
            Interactive Decision Tool
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase mb-4 flex items-center gap-3 flex-wrap">
            <span>Nexon Buying & Payback Guide</span>
            <Citation ids={[4, 6, 7, 15]} variant="subtle" />
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Evaluate how daily commute distance, budget, charging access, and solar availability affect running costs, CO₂ savings, and illustrative payback period across Tata Nexon Petrol <Citation id={4} variant="inline" /> and Nexon.ev <Citation id={6} variant="inline" /> scenarios under Indian grid conditions <Citation id={7} variant="inline" />.
          </p>
        </div>

        {/* Illustrative Financial Assumptions Banner */}
        <div className="mb-10 p-5 rounded-3xl bg-obsidian-900/90 border border-amber-500/35 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs">
                <span className="font-mono font-bold uppercase tracking-wider text-amber-400 inline-flex items-center gap-2 mb-1">
                  <span>Illustrative Financial Assumptions</span>
                  <Citation id={15} variant="subtle" />
                </span>
                <p className="text-slate-200 leading-relaxed">
                  "These are sample values used to demonstrate the buying-guide calculation. Actual purchase prices, fuel prices and electricity tariffs vary according to date, location and vehicle variant."
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0 font-mono text-xs">
              <span className="px-3 py-1.5 rounded-xl bg-obsidian-950 border border-amber-500/30 text-amber-300 font-bold">
                Petrol: ₹100/L
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-obsidian-950 border border-sky-500/30 text-ev-cyan font-bold">
                Grid: ₹8/kWh
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-obsidian-950 border border-white/15 text-white font-bold">
                EV Diff: ₹4,00,000
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Controls + Output Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: User Input Controls (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-3xl bg-obsidian-900/90 border border-white/10 shadow-2xl space-y-6">
            <h3 className="text-lg font-display font-bold text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-ev-cyan" />
              <span>Your Driving & Budget Profile</span>
            </h3>

            {/* 1. Daily Commute Slider */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <label htmlFor="buyingDailyKm" className="font-mono text-slate-300 font-semibold flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-ev-cyan" />
                  Daily Commute Distance
                </label>
                <span className="font-mono text-base font-extrabold text-white">
                  {dailyKm} km/day <span className="text-[11px] text-slate-400 font-normal">({annualKm.toLocaleString()} km/yr)</span>
                </span>
              </div>
              <input
                id="buyingDailyKm"
                type="range"
                min="10"
                max="150"
                step="5"
                value={dailyKm}
                onChange={(e) => setDailyKm(Number(e.target.value))}
                className="w-full h-2.5 bg-obsidian-800 rounded-lg appearance-none cursor-pointer accent-ev-cyan"
              />
            </div>

            {/* 2. Budget Selector */}
            <div>
              <span className="text-xs font-mono text-slate-300 font-semibold block mb-2">
                Approximate Purchase Budget <Citation ids={[4, 6]} variant="subtle" />
              </span>
              <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                {[
                  { key: 'entry', label: '₹8–12L', sub: 'ICE Range' },
                  { key: 'mid', label: '₹12–16L', sub: 'ICE / EV' },
                  { key: 'premium', label: '₹16–22L', sub: 'EV Long Range' },
                ].map((b) => (
                  <button
                    key={b.key}
                    type="button"
                    onClick={() => setBudgetTier(b.key)}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      budgetTier === b.key
                        ? 'bg-ev-blue/20 border-ev-blue text-white font-bold shadow-glow-ev'
                        : 'bg-obsidian-950 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="block">{b.label}</span>
                    <span className="text-[10px] opacity-75">{b.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Charging Availability */}
            <div>
              <span className="text-xs font-mono text-slate-300 font-semibold block mb-2">
                Home / Workplace Charging Availability <Citation ids={[6, 12]} variant="subtle" />
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setHasDedicatedCharging(true)}
                  className={`p-2.5 rounded-xl border transition-all ${
                    hasDedicatedCharging
                      ? 'bg-sky-500/20 border-sky-500/50 text-ev-cyan font-bold'
                      : 'bg-obsidian-950 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  Dedicated AC Point
                </button>
                <button
                  type="button"
                  onClick={() => setHasDedicatedCharging(false)}
                  className={`p-2.5 rounded-xl border transition-all ${
                    !hasDedicatedCharging
                      ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 font-bold'
                      : 'bg-obsidian-950 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  Public Charging Only
                </button>
              </div>
            </div>

            {/* 4. Solar Charging Availability */}
            <div>
              <span className="text-xs font-mono text-slate-300 font-semibold block mb-2">
                Rooftop Solar Charging Availability <Citation ids={[8, 9]} variant="subtle" />
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setHasSolar(true)}
                  className={`p-2.5 rounded-xl border transition-all ${
                    hasSolar
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-solar-lime font-bold'
                      : 'bg-obsidian-950 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  Solar PV Available
                </button>
                <button
                  type="button"
                  onClick={() => setHasSolar(false)}
                  className={`p-2.5 rounded-xl border transition-all ${
                    !hasSolar
                      ? 'bg-white/10 border-white/30 text-white font-bold'
                      : 'bg-obsidian-950 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  Grid Supply Only
                </button>
              </div>
            </div>

            {/* Recommendation Output Box */}
            <div
              className={`p-4 rounded-2xl border ${
                recommendation.accent === 'solar'
                  ? 'bg-emerald-500/10 border-emerald-500/40'
                  : recommendation.accent === 'ev'
                  ? 'bg-sky-500/10 border-sky-500/40'
                  : 'bg-amber-500/10 border-amber-500/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-300 font-bold">
                  Recommended Fit
                </span>
                <Citation ids={recommendation.citationIds} variant="subtle" />
              </div>
              <div className="text-lg font-display font-black text-white mb-1">
                {recommendation.scenario}
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {recommendation.reason}
              </p>
            </div>
          </div>

          {/* Right: Running Cost, CO2 & Payback Breakdown (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Running Cost & CO2 Comparison Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Petrol Running Cost */}
              <div className="p-5 rounded-2xl bg-obsidian-900/90 border border-amber-500/30">
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className="text-[11px] font-mono font-bold uppercase text-amber-400 flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5" />
                    Petrol Cost
                  </span>
                  <Citation ids={[4, 15]} variant="subtle" />
                </div>
                <div className="text-2xl font-black font-mono text-white">
                  ₹{petrolCostPerKm.toFixed(2)}
                  <span className="text-xs font-normal text-slate-400"> / km</span>
                </div>
                <div className="text-xs font-mono text-amber-300 mt-1">
                  ₹{Math.round(petrolAnnualCost).toLocaleString()} / yr
                </div>
                <div className="mt-3 pt-2.5 border-t border-white/5 text-[11px] font-mono text-slate-400">
                  Formula: ₹100/L ÷ 14 km/L
                </div>
              </div>

              {/* Grid EV Running Cost */}
              <div className="p-5 rounded-2xl bg-obsidian-900/90 border border-sky-500/30">
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className="text-[11px] font-mono font-bold uppercase text-ev-cyan flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" />
                    Grid EV Cost
                  </span>
                  <Citation ids={[6, 7, 15]} variant="subtle" />
                </div>
                <div className="text-2xl font-black font-mono text-white">
                  ₹{gridEvCostPerKm.toFixed(2)}
                  <span className="text-xs font-normal text-slate-400"> / km</span>
                </div>
                <div className="text-xs font-mono text-ev-cyan mt-1">
                  ₹{Math.round(gridEvAnnualCost).toLocaleString()} / yr
                </div>
                <div className="mt-3 pt-2.5 border-t border-white/5 text-[11px] font-mono text-slate-400">
                  0.1786 kWh/km × ₹8/kWh
                </div>
              </div>

              {/* CO2 & Cost Advantage */}
              <div className="p-5 rounded-2xl bg-obsidian-900/90 border border-emerald-500/30">
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className="text-[11px] font-mono font-bold uppercase text-solar-lime flex items-center gap-1">
                    <TrendingDown className="w-3.5 h-3.5" />
                    CO₂ Saved / Yr
                  </span>
                  <Citation ids={[7, 8, 14]} variant="subtle" />
                </div>
                <div className="text-2xl font-black font-mono text-solar-lime">
                  {Math.round(hasSolar ? solarCo2SavedKg : gridCo2SavedKg).toLocaleString()}
                  <span className="text-xs font-normal text-slate-400"> kg</span>
                </div>
                <div className="text-xs font-mono text-emerald-300 mt-1">
                  {hasSolar ? '~96.5% vs Petrol (Solar)' : '~34.7% vs Petrol (Grid)'}
                </div>
                <div className="mt-3 pt-2.5 border-t border-white/5 text-[11px] font-mono text-slate-400">
                  {hasSolar ? 'Solar: 7 vs 199 g/km' : 'Grid: 130 vs 199 g/km'}
                </div>
              </div>

            </div>

            {/* Payback Period Formula & Inputs Card */}
            <div className="p-6 rounded-3xl bg-obsidian-900/95 border border-white/10 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-ev-cyan" />
                  <h4 className="text-lg font-display font-bold text-white">
                    Payback Period Calculation (Sample Scenario)
                  </h4>
                </div>
                <Citation ids={[4, 6, 15]} variant="subtle" />
              </div>

              {/* Payback Results Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div className="p-4 rounded-2xl bg-obsidian-950 border border-sky-500/30">
                  <span className="text-[11px] font-mono uppercase text-ev-cyan font-bold block mb-1">
                    Grid EV Payback vs Petrol
                  </span>
                  <div className="text-3xl font-black font-mono text-white">
                    {paybackYearsGrid.toFixed(2)}{' '}
                    <span className="text-xs font-normal text-slate-400">years</span>
                  </div>
                  <div className="text-xs font-mono text-slate-300 mt-1">
                    Break-even distance: <strong className="text-ev-cyan">{Math.round(breakEvenKmGrid).toLocaleString()} km</strong>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 mt-2">
                    Annual fuel savings: ₹{Math.round(annualFuelSavingsGrid).toLocaleString()}/yr
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-obsidian-950 border border-emerald-500/30">
                  <span className="text-[11px] font-mono uppercase text-solar-lime font-bold block mb-1">
                    Captive Solar EV Payback (₹0/kWh marginal)
                  </span>
                  <div className="text-3xl font-black font-mono text-white">
                    {paybackYearsSolar.toFixed(2)}{' '}
                    <span className="text-xs font-normal text-slate-400">years</span>
                  </div>
                  <div className="text-xs font-mono text-slate-300 mt-1">
                    Break-even distance: <strong className="text-solar-lime">{Math.round(breakEvenKmSolar).toLocaleString()} km</strong>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 mt-2">
                    Annual fuel savings: ₹{Math.round(solarAnnualSavingsVsPetrol).toLocaleString()}/yr (excludes PV capex)
                  </div>
                </div>
              </div>

              {/* Explicit Payback Formula & Inputs */}
              <div className="p-4 rounded-2xl bg-obsidian-950/90 border border-white/10 space-y-2.5 text-xs font-mono">
                <div className="text-[10px] uppercase tracking-wider text-ev-cyan font-bold flex items-center gap-1.5">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Payback Formula & Exact Inputs Used</span>
                </div>
                <div className="text-slate-200">
                  Payback Period (years) = EV Purchase Price Difference (₹4,00,000) ÷ Annual Fuel Savings (₹/yr)
                </div>
                <div className="text-slate-300 text-[11px]">
                  Annual Fuel Savings = (₹{petrolCostPerKm.toFixed(2)}/km − ₹{gridEvCostPerKm.toFixed(2)}/km) × {annualKm.toLocaleString()} km/yr ={' '}
                  <strong className="text-white">₹{Math.round(annualFuelSavingsGrid).toLocaleString()}/yr</strong>
                </div>
                <div className="pt-2 border-t border-white/5 text-[11px] text-slate-400">
                  Inputs: Petrol ₹100/L [15] ÷ 14 km/L [15] | Grid ₹8/kWh [15] × 0.1786 kWh/km [15] | Price diff ₹4,00,000 [15] | Vehicle specs [4, 6] | Grid mix [7]
                </div>
              </div>
            </div>

          </div>

        </div>

        <SectionSources
          citationIds={[4, 6, 7, 15]}
          sectionLabel="Buying Guide"
        />
      </div>
    </section>
  );
}
