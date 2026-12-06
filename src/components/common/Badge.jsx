import React from 'react';

export default function Badge({ children, variant = 'default', className = '' }) {
  const variantStyles = {
    default: 'bg-obsidian-800 text-slate-300 border-white/10',
    ev: 'bg-sky-500/10 text-ev-cyan border-sky-500/30 shadow-[0_0_12px_rgba(0,210,255,0.15)]',
    solar: 'bg-emerald-500/10 text-solar-lime border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.15)]',
    petrol: 'bg-amber-500/10 text-petrol-gold border-amber-500/30 shadow-[0_0_12px_rgba(245,158,11,0.15)]',
    outline: 'bg-transparent text-slate-400 border-white/20',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium tracking-wide uppercase border backdrop-blur-sm transition-all duration-300 ${variantStyles[variant] || variantStyles.default} ${className}`}
    >
      {children}
    </span>
  );
}
