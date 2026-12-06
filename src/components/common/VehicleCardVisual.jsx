import React from 'react';
import { Flame, Zap, Sun } from 'lucide-react';

export default function VehicleCardVisual({ scenarioId, className = '', height = 200 }) {
  const isPetrol = scenarioId === 'petrol';
  const isGrid = scenarioId === 'evGrid';
  const isSolar = scenarioId === 'evSolar';

  const accentColor = isPetrol ? '#F59E0B' : isGrid ? '#00D2FF' : '#10B981';
  const bodyGradientStart = isPetrol ? '#1F2430' : isGrid ? '#15202E' : '#122520';
  const bodyGradientEnd = isPetrol ? '#0D1017' : isGrid ? '#091018' : '#081410';

  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden flex items-center justify-center p-4 transition-all duration-500 ${className}`}
      style={{
        background: `radial-gradient(ellipse at 50% 60%, ${accentColor}18 0%, rgba(11,14,20,0.95) 75%)`,
      }}
    >
      {/* Background Glow Ring */}
      <div
        className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />
      <div
        className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />

      {/* SVG Automotive Render of Tata Nexon */}
      <svg
        viewBox="0 0 750 320"
        className="w-full max-w-md h-auto drop-shadow-[0_12px_24px_rgba(0,0,0,0.9)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`bodyGrad-${scenarioId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={bodyGradientStart} />
            <stop offset="60%" stopColor="#121722" />
            <stop offset="100%" stopColor={bodyGradientEnd} />
          </linearGradient>

          <linearGradient id={`roofGrad-${scenarioId}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0B0E14" />
            <stop offset="100%" stopColor="#1E2638" />
          </linearGradient>

          <filter id={`glowFilter-${scenarioId}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient Ground Shadow */}
        <ellipse cx="375" cy="285" rx="310" ry="14" fill="#000000" opacity="0.75" />
        <ellipse cx="375" cy="285" rx="200" ry="8" fill={accentColor} opacity="0.2" />

        {/* Dynamic Energy Stream Background */}
        {isPetrol && (
          <path
            d="M 660 225 Q 710 215 740 195"
            stroke="#EF4444"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
            strokeDasharray="4 4"
          />
        )}
        {isGrid && (
          <path
            d="M 120 180 Q 250 160 400 160 T 680 180"
            stroke="#00D2FF"
            strokeWidth="1.5"
            strokeDasharray="8 6"
            opacity="0.3"
          />
        )}
        {isSolar && (
          <g opacity="0.6">
            <line x1="320" y1="20" x2="360" y2="70" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="390" y1="10" x2="410" y2="70" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="460" y1="20" x2="440" y2="70" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
          </g>
        )}

        {/* Main Body Shell (Tata Nexon Aerodynamic Silhouette) */}
        <path
          d="M 90 205
             L 110 170 
             Q 135 145 185 140 
             L 260 135 
             Q 295 130 345 78 
             L 440 65 
             Q 535 65 595 108 
             L 645 140 
             Q 680 155 690 195 
             L 695 220 
             Q 690 235 660 240 
             L 600 240 
             A 55 55 0 0 0 490 240 
             L 290 240 
             A 55 55 0 0 0 180 240 
             L 110 240 
             Q 85 235 90 205 Z"
          fill={`url(#bodyGrad-${scenarioId})`}
          stroke="#334155"
          strokeWidth="2.5"
        />

        {/* Two-Tone Signature Floating Roof */}
        <path
          d="M 270 135 
             L 340 80 
             L 440 68 
             Q 530 68 590 110 
             L 635 140 
             L 620 142 
             Q 525 80 440 80 
             L 350 90 
             L 270 135 Z"
          fill="#0B0E14"
          stroke={accentColor}
          strokeWidth="1.5"
          opacity="0.9"
        />

        {/* Side Windows */}
        <path
          d="M 285 130 L 350 88 L 435 80 L 435 130 Z"
          fill="#1A2232"
          stroke="#475569"
          strokeWidth="1.2"
        />
        <path
          d="M 445 80 L 525 80 Q 565 92 595 125 L 600 130 L 445 130 Z"
          fill="#1A2232"
          stroke="#475569"
          strokeWidth="1.2"
        />

        {/* Front Signature Connected DRL Light Bar */}
        <path
          d="M 95 170 L 175 162"
          stroke={accentColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          filter={`url(#glowFilter-${scenarioId})`}
        />
        <circle cx="120" cy="182" r="6" fill={accentColor} opacity="0.95" />

        {/* Rear Connected X-Factor LED Tail Lamps */}
        <path
          d="M 660 160 L 690 190"
          stroke={isPetrol ? '#EF4444' : accentColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          filter={`url(#glowFilter-${scenarioId})`}
        />

        {/* Distinctive Powertrain Badge inside wheel-base */}
        <rect
          x="300"
          y="218"
          width="180"
          height="16"
          rx="3"
          fill="#0B0E14"
          stroke={accentColor}
          strokeWidth="1"
          opacity="0.8"
        />
        <text
          x="390"
          y="230"
          fill={accentColor}
          fontSize="9"
          fontFamily="monospace"
          fontWeight="bold"
          textAnchor="middle"
        >
          {isPetrol ? '1.2L TURBO REVOTRON ICE' : isGrid ? 'NEXON.EV (GRID CHARGED)' : 'NEXON.EV (SOLAR CHARGED)'}
        </text>

        {/* Wheels (Aero Alloy R16) */}
        {/* Front Wheel */}
        <g transform="translate(235, 240)">
          <circle cx="0" cy="0" r="44" fill="#0C0E14" stroke="#334155" strokeWidth="5" />
          <circle cx="0" cy="0" r="30" fill="#1E293B" stroke={accentColor} strokeWidth="1.5" strokeDasharray="12 6" />
          <circle cx="0" cy="0" r="12" fill="#0F172A" stroke="white" strokeWidth="1" />
          <circle cx="0" cy="0" r="3" fill={accentColor} />
        </g>

        {/* Rear Wheel */}
        <g transform="translate(545, 240)">
          <circle cx="0" cy="0" r="44" fill="#0C0E14" stroke="#334155" strokeWidth="5" />
          <circle cx="0" cy="0" r="30" fill="#1E293B" stroke={accentColor} strokeWidth="1.5" strokeDasharray="12 6" />
          <circle cx="0" cy="0" r="12" fill="#0F172A" stroke="white" strokeWidth="1" />
          <circle cx="0" cy="0" r="3" fill={accentColor} />
        </g>
      </svg>

      {/* Floating Status Badge */}
      <div className="absolute bottom-3 left-4 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-obsidian-950/80 border border-white/10 backdrop-blur-md">
        {isPetrol ? (
          <Flame className="w-3.5 h-3.5 text-petrol-amber" />
        ) : isGrid ? (
          <Zap className="w-3.5 h-3.5 text-ev-blue" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-solar-green" />
        )}
        <span className="text-[11px] font-mono font-bold text-white tracking-wide">
          {isPetrol ? '199 g/km' : isGrid ? '130 g/km' : '7 g/km'}
        </span>
      </div>
    </div>
  );
}
