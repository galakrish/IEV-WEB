import React from 'react';
import { Flame, Zap, Sun, Shield, Gauge, Cpu, CheckCircle2 } from 'lucide-react';
import { Citation } from '../citations';

export default function VehicleVisualizer({ scenario, className = '' }) {
  const isPetrol = scenario.id === 'petrol';
  const isGridEv = scenario.id === 'evGrid';
  const isSolarEv = scenario.id === 'evSolar';

  // Primary accent colors
  const accentColor = isPetrol ? '#F59E0B' : isGridEv ? '#00D2FF' : '#10B981';
  const glowColor = isPetrol
    ? 'rgba(245, 158, 11, 0.25)'
    : isGridEv
    ? 'rgba(0, 210, 255, 0.3)'
    : 'rgba(16, 185, 129, 0.3)';

  return (
    <div
      className={`relative w-full rounded-2xl bg-gradient-to-b from-obsidian-900/90 via-obsidian-900/50 to-obsidian-950 border border-white/10 p-6 sm:p-8 overflow-hidden transition-all duration-700 shadow-2xl ${className}`}
      style={{
        boxShadow: `0 20px 50px -15px ${glowColor}`,
      }}
    >
      {/* Background ambient lighting aura */}
      <div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-700"
        style={{ backgroundColor: accentColor }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-700"
        style={{ backgroundColor: accentColor }}
      />

      {/* Top Telemetry Header inside Visualizer */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div
            className="w-3 h-3 rounded-full animate-ping"
            style={{ backgroundColor: accentColor }}
          />
          <div>
            <span className="text-xs uppercase tracking-widest font-mono text-slate-400">
              Powertrain Telemetry Mode
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-wide">
              {scenario.name}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-lg bg-obsidian-800/80 border border-white/10 flex items-center gap-2">
            <span className="text-xs text-slate-400">Total WTW:</span>
            <span
              className="font-mono font-bold text-base"
              style={{ color: accentColor }}
            >
              {scenario.totalWtwCo2} g CO₂/km
            </span>
            <Citation id={14} variant="subtle" />
          </div>

          <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-slate-300">
            {scenario.badge}
          </div>
        </div>
      </div>

      {/* Main Vehicle Graphic / Silhouette Render */}
      <div className="relative py-6 sm:py-10 flex items-center justify-center">
        {/* Modern Vector Silhouette of Tata Nexon Coupe-SUV */}
        <div className="w-full max-w-2xl relative">
          <svg
            viewBox="0 0 900 380"
            className="w-full h-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E2638" />
                <stop offset="40%" stopColor="#111622" />
                <stop offset="100%" stopColor="#0B0E14" />
              </linearGradient>

              <linearGradient id="glassGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#28354D" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#0B0E14" stopOpacity="0.95" />
              </linearGradient>

              <linearGradient id="accentGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={accentColor} stopOpacity="0.8" />
                <stop offset="100%" stopColor={accentColor} stopOpacity="0.2" />
              </linearGradient>

              <radialGradient id="wheelGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#1F2837" />
                <stop offset="85%" stopColor="#0B0D12" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>

              <filter id="laserGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Road reflection horizon */}
            <ellipse cx="450" cy="340" rx="380" ry="16" fill="black" opacity="0.6" />
            <path
              d="M 100 340 L 800 340"
              stroke={accentColor}
              strokeWidth="1.5"
              strokeDasharray="8 8"
              opacity="0.3"
            />

            {/* Aerodynamic Airflow lines */}
            <path
              d="M 50 160 Q 220 150 360 80 T 700 90 T 850 170"
              stroke={accentColor}
              strokeWidth="1.5"
              strokeDasharray="4 6"
              opacity="0.25"
              className="animate-pulse"
            />
            <path
              d="M 40 190 Q 240 180 340 130 T 680 130 T 860 210"
              stroke={accentColor}
              strokeWidth="1"
              strokeDasharray="6 8"
              opacity="0.15"
            />

            {/* Tata Nexon Signature Coupe SUV Body Outer Shell */}
            <path
              d="M 120 250 
                 L 140 210 
                 Q 170 180 230 175 
                 L 320 170 
                 Q 360 165 420 100 
                 L 530 85 
                 Q 640 85 710 135 
                 L 770 175 
                 Q 810 195 825 240 
                 L 830 270 
                 Q 825 285 790 290 
                 L 720 290 
                 A 65 65 0 0 0 590 290 
                 L 350 290 
                 A 65 65 0 0 0 220 290 
                 L 140 290 
                 Q 115 285 120 250 Z"
              fill="url(#bodyGradient)"
              stroke="#334155"
              strokeWidth="2.5"
            />

            {/* Signature Floating Roofline (Two-Tone Tata Styling) */}
            <path
              d="M 330 170 
                 L 415 102 
                 L 535 88 
                 Q 635 88 705 138 
                 L 760 175 
                 L 745 178 
                 Q 630 102 530 102 
                 L 425 115 
                 L 330 170 Z"
              fill="#0F172A"
              stroke={accentColor}
              strokeWidth="1.5"
              opacity="0.9"
            />

            {/* Cabin Glasshouse Windows */}
            <path
              d="M 350 165 
                 L 425 110 
                 L 525 100 
                 L 525 165 
                 Z"
              fill="url(#glassGradient)"
              stroke="#475569"
              strokeWidth="1.5"
            />
            <path
              d="M 535 100 
                 L 630 100 
                 Q 675 115 710 155 
                 L 715 165 
                 L 535 165 
                 Z"
              fill="url(#glassGradient)"
              stroke="#475569"
              strokeWidth="1.5"
            />

            {/* Signature Tata Front LED DRL Light Bar */}
            <path
              d="M 125 210 L 225 200"
              stroke={accentColor}
              strokeWidth="3.5"
              strokeLinecap="round"
              filter="url(#laserGlow)"
            />
            {/* Front Headlamp Projector cluster */}
            <circle cx="155" cy="225" r="7" fill={accentColor} opacity="0.9" />

            {/* Rear Connected X-Factor LED Tail Lamps */}
            <path
              d="M 790 195 L 825 235"
              stroke={isPetrol ? '#EF4444' : accentColor}
              strokeWidth="3.5"
              strokeLinecap="round"
              filter="url(#laserGlow)"
            />

            {/* Character Aerodynamic Crease Line */}
            <path
              d="M 230 205 Q 460 215 780 205"
              stroke="white"
              strokeWidth="1.2"
              opacity="0.3"
            />

            {/* Wheels & Alloy Rims (R16 Aero Alloy) */}
            {/* Front Wheel */}
            <g transform="translate(285, 290)">
              <circle cx="0" cy="0" r="54" fill="url(#wheelGlow)" stroke="#334155" strokeWidth="6" />
              <circle cx="0" cy="0" r="38" fill="#1E293B" stroke={accentColor} strokeWidth="1.5" strokeDasharray="16 8" />
              <circle cx="0" cy="0" r="14" fill="#0F172A" stroke="white" strokeWidth="1" />
              <circle cx="0" cy="0" r="4" fill={accentColor} />
            </g>

            {/* Rear Wheel */}
            <g transform="translate(655, 290)">
              <circle cx="0" cy="0" r="54" fill="url(#wheelGlow)" stroke="#334155" strokeWidth="6" />
              <circle cx="0" cy="0" r="38" fill="#1E293B" stroke={accentColor} strokeWidth="1.5" strokeDasharray="16 8" />
              <circle cx="0" cy="0" r="14" fill="#0F172A" stroke="white" strokeWidth="1" />
              <circle cx="0" cy="0" r="4" fill={accentColor} />
            </g>

            {/* Scenario-Specific Powertrain Component X-Ray Overlay */}
            {isPetrol && (
              <g className="animate-in fade-in duration-500">
                {/* 1.2L Revotron Engine Bay (Front) */}
                <rect x="180" y="215" width="75" height="48" rx="6" fill="#F59E0B" fillOpacity="0.25" stroke="#F59E0B" strokeWidth="2" />
                <text x="217" y="244" fill="#FBBF24" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  1.2L TURBO
                </text>
                {/* Fuel Tank (Rear) */}
                <rect x="540" y="245" width="55" height="30" rx="4" fill="#F59E0B" fillOpacity="0.2" stroke="#F59E0B" strokeWidth="1.5" />
                <text x="567" y="264" fill="#FBBF24" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  44L PETROL
                </text>
                {/* Exhaust Pipe & Tailpipe Emissions (142 g/km direct) */}
                <path d="M 255 255 L 815 265" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="4 4" opacity="0.7" />
                <circle cx="825" cy="265" r="5" fill="#EF4444" />
                {/* Exhaust Smoke Plume Graphic */}
                <path
                  d="M 830 265 Q 860 250 880 230"
                  stroke="#F59E0B"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.8"
                />
              </g>
            )}

            {(isGridEv || isSolarEv) && (
              <g className="animate-in fade-in duration-500">
                {/* Floor Skateboard Battery Pack (40.5 - 45 kWh Liquid-Cooled LFP) */}
                <rect
                  x="350"
                  y="262"
                  width="240"
                  height="22"
                  rx="4"
                  fill={accentColor}
                  fillOpacity="0.25"
                  stroke={accentColor}
                  strokeWidth="2"
                />
                <text
                  x="470"
                  y="277"
                  fill={accentColor}
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  HIGH-VOLTAGE TRACTION BATTERY (45 kWh)
                </text>

                {/* Permanent Magnet Synchronous Motor (Front Axle) */}
                <circle cx="285" cy="240" r="18" fill={accentColor} fillOpacity="0.3" stroke={accentColor} strokeWidth="2" />
                <text x="285" y="244" fill="white" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  PMSM
                </text>

                {/* High Voltage Orange/Cyan Cabling */}
                <path d="M 303 240 L 350 268" stroke={accentColor} strokeWidth="3" strokeDasharray="4 2" />

                {/* Charging Port at Rear Quarter */}
                <circle cx="765" cy="205" r="6" fill={accentColor} filter="url(#laserGlow)" />
                <path
                  d="M 765 205 L 830 180"
                  stroke={accentColor}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Zero Tailpipe Badge */}
                <rect x="800" y="250" width="80" height="22" rx="4" fill="#0B0F17" stroke={accentColor} strokeWidth="1" />
                <text x="840" y="265" fill={accentColor} fontSize="9" fontWeight="bold" textAnchor="middle">
                  0g TAILPIPE
                </text>
              </g>
            )}

            {isSolarEv && (
              /* Sun rays and photovoltaic stream */
              <g className="animate-in fade-in duration-700">
                <path
                  d="M 440 20 L 480 85 M 500 20 L 520 85 M 560 20 L 550 85"
                  stroke="#10B981"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  opacity="0.8"
                />
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10">
        <div className="p-3 rounded-xl bg-obsidian-800/60 border border-white/5">
          <div className="flex items-center justify-between gap-1 mb-1">
            <span className="text-[11px] font-mono text-slate-400">
              Well-to-Tank (WTT)
            </span>
            <Citation ids={isPetrol ? [5, 14] : isGridEv ? [7, 14] : [8, 14]} variant="subtle" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold font-mono text-white">
              {scenario.wttCo2}
            </span>
            <span className="text-xs text-slate-400">g CO₂/km</span>
          </div>
          <span className="text-[10px] text-slate-500 block truncate mt-0.5">
            {isPetrol ? 'Crude extraction & refining' : isGridEv ? 'CEA thermal grid combustion' : 'Solar PV amortized'}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-obsidian-800/60 border border-white/5">
          <div className="flex items-center justify-between gap-1 mb-1">
            <span className="text-[11px] font-mono text-slate-400">
              Tank-to-Wheel (TTW)
            </span>
            <Citation ids={isPetrol ? [4, 5, 14] : [6]} variant="subtle" />
          </div>
          <div className="flex items-baseline gap-1">
            <span
              className={`text-xl font-bold font-mono ${
                scenario.ttwCo2 === 0 ? 'text-solar-lime' : 'text-petrol-amber'
              }`}
            >
              {scenario.ttwCo2}
            </span>
            <span className="text-xs text-slate-400">g CO₂/km</span>
          </div>
          <span className="text-[10px] text-slate-500 block truncate mt-0.5">
            {scenario.ttwCo2 === 0 ? 'Zero on-road tailpipe emissions' : 'Direct tailpipe exhaust'}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-obsidian-800/60 border border-white/5">
          <div className="flex items-center justify-between gap-1 mb-1">
            <span className="text-[11px] font-mono text-slate-400">
              Energy Efficiency
            </span>
            <Citation ids={isPetrol ? [4, 15] : [6, 15]} variant="subtle" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold font-mono text-white truncate">
              {isPetrol ? '14 km/L' : '0.1607 kWh/km'}
            </span>
          </div>
          <span className="text-[10px] text-slate-500 block truncate mt-0.5">
            {isPetrol ? 'Model real-world mileage' : '0.1786 kWh/km @ plug (90% eff.)'}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-obsidian-800/60 border border-white/5">
          <div className="flex items-center justify-between gap-1 mb-1">
            <span className="text-[11px] font-mono text-slate-400">
              CO₂ Delta vs Petrol
            </span>
            <Citation ids={[14, 15]} variant="subtle" />
          </div>
          <div className="flex items-baseline gap-1">
            <span
              className="text-xl font-bold font-mono"
              style={{ color: accentColor }}
            >
              {scenario.reductionVsPetrol === 0
                ? 'Baseline'
                : `-${scenario.reductionVsPetrol.toFixed(1)}%`}
            </span>
          </div>
          <span className="text-[10px] text-slate-500 block truncate mt-0.5">
            {scenario.reductionVsPetrol === 0 ? 'Reference benchmark' : 'Net lifecycle reduction'}
          </span>
        </div>
      </div>
    </div>
  );
}
