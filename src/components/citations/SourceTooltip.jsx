import React from 'react';
import {
  ExternalLink,
  BookOpen,
  Building2,
  Calculator,
  AlertCircle,
  Info,
} from 'lucide-react';
import {
  CLASSIFICATION_META,
  SOURCE_CLASSIFICATIONS,
} from '../../data/references';

/**
 * Rich hover/focus preview tooltip for an IEEE reference.
 * Positioned relative to a parent citation wrapper (not nested inside a button).
 */
export default function SourceTooltip({ reference, onInspect, className = '' }) {
  if (!reference) return null;

  const meta =
    CLASSIFICATION_META[reference.classification] ||
    CLASSIFICATION_META[SOURCE_CLASSIFICATIONS.PUBLISHED];

  const isAssumption =
    reference.classification === SOURCE_CLASSIFICATIONS.ASSUMPTION;
  const isManufacturer =
    reference.classification === SOURCE_CLASSIFICATIONS.MANUFACTURER;

  return (
    <div
      role="tooltip"
      className={`w-80 max-w-[90vw] p-4 rounded-2xl bg-obsidian-950/95 border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl text-left z-50 transition-all duration-200 ${className}`}
    >
      {/* Top Row: IEEE Number & Source Classification */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="font-mono text-xs font-extrabold text-white px-2 py-0.5 rounded-md bg-white/10 border border-white/10">
          [{reference.ieeeNumber}]
        </span>
        <span
          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold border ${meta.badgeClass}`}
        >
          {isAssumption ? (
            <Calculator className="w-3 h-3" />
          ) : isManufacturer ? (
            <Building2 className="w-3 h-3" />
          ) : (
            <BookOpen className="w-3 h-3" />
          )}
          <span>{meta.shortLabel}</span>
        </span>
      </div>

      {/* Publication Title */}
      <h4 className="text-xs sm:text-sm font-display font-bold text-white leading-snug mb-1.5">
        {reference.title}
      </h4>

      {/* Author / Org & Year */}
      <div className="text-[11px] font-mono text-slate-400 mb-2.5 space-y-0.5">
        <div className="text-slate-300 truncate" title={reference.authorOrOrg}>
          {reference.authorOrOrg}
        </div>
        <div className="flex items-center justify-between text-slate-500">
          <span>{reference.category}</span>
          <span>{reference.year}</span>
        </div>
      </div>

      {/* Used For Snippet */}
      <div className="p-2.5 rounded-xl bg-obsidian-900/90 border border-white/5 text-[11px] text-slate-300 leading-relaxed mb-3">
        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-0.5">
          Information Used:
        </span>
        <p className="line-clamp-3">{reference.usedFor}</p>
      </div>

      {/* Verification / Unverified Assumption Note */}
      {isAssumption && (
        <div className="mb-3 flex items-start gap-1.5 text-[10px] text-amber-300/90 bg-amber-500/10 border border-amber-500/25 rounded-lg p-2 font-mono">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>Preliminary project assumption / calculation. Not independently verified.</span>
        </div>
      )}

      {/* Footer Actions */}
      <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/10">
        {onInspect && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect(reference.ieeeNumber);
            }}
            className="text-[11px] font-mono font-semibold text-slate-300 hover:text-white inline-flex items-center gap-1 transition-colors"
          >
            <Info className="w-3 h-3 text-ev-cyan" />
            <span>Full Details</span>
          </button>
        )}

        {reference.url ? (
          <a
            href={reference.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-ev-blue/15 hover:bg-ev-blue/25 text-ev-cyan border border-ev-blue/30 text-[11px] font-mono font-semibold transition-colors"
          >
            <span>Open Source</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <span className="ml-auto text-[10px] font-mono text-amber-400/90">
            Internal Study Model
          </span>
        )}
      </div>
    </div>
  );
}
