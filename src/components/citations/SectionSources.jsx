import React, { useState } from 'react';
import {
  ExternalLink,
  BookOpen,
  Building2,
  Calculator,
  ChevronDown,
  ChevronUp,
  Info,
  Cpu
} from 'lucide-react';
import {
  getReferencesByIds,
  SOURCE_CLASSIFICATIONS,
} from '../../data/references';
import { useCitation } from './CitationContext';

/**
 * Reusable section-level bibliography strip displaying ONLY the sources
 * relevant to the enclosing section under "📚 Sources & References for This Section".
 */
export default function SectionSources({
  citationIds = [],
  matlabCalculated = false,
  matlabNote = 'Source: Project MATLAB calculation using the stated input assumptions.',
  sectionLabel = '',
  compact = false,
  className = '',
}) {
  const [expanded, setExpanded] = useState(true);
  const citationContext = useCitation();

  const refs = getReferencesByIds(citationIds);
  if (refs.length === 0 && !matlabCalculated) return null;

  const getClassificationBadge = (ref) => {
    if (ref.classification === SOURCE_CLASSIFICATIONS.MANUFACTURER) {
      return {
        label: 'Manufacturer Specifications',
        badgeClass: 'bg-emerald-500/15 text-solar-lime border-emerald-500/35',
        Icon: Building2,
      };
    }
    if (ref.classification === SOURCE_CLASSIFICATIONS.ASSUMPTION) {
      return {
        label:
          ref.ieeeNumber === 14
            ? 'Calculated Results / Model Inputs'
            : 'Project Model Assumptions',
        badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
        Icon: Calculator,
      };
    }
    return {
      label: 'Published Reference Data',
      badgeClass: 'bg-sky-500/15 text-ev-cyan border-sky-500/35',
      Icon: BookOpen,
    };
  };

  return (
    <div
      className={`mt-10 rounded-2xl bg-obsidian-950/90 border border-white/10 backdrop-blur-md shadow-xl overflow-hidden ${className}`}
    >
      {/* Header Bar */}
      <div className="px-4 sm:px-5 py-3.5 bg-obsidian-900/80 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h4 className="text-xs sm:text-sm font-display font-extrabold text-white tracking-wide">
            📚 Sources &amp; References for This Section
          </h4>
          {sectionLabel && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/10">
              {sectionLabel}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-ev-cyan transition-colors"
          aria-expanded={expanded}
        >
          <span>{expanded ? 'Hide Sources' : `Show Sources (${refs.length})`}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {expanded && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Explicit MATLAB / Model Calculation Transparency Notice */}
          {matlabCalculated && (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs">
              <Cpu className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="font-mono text-amber-200 leading-relaxed">
                <strong className="text-amber-300 uppercase tracking-wider text-[10px] block mb-0.5">
                  Calculated Results Notice
                </strong>
                <span>{matlabNote}</span>
              </div>
            </div>
          )}

          {/* Section-Specific Reference Cards */}
          <div
            className={`grid gap-3 ${
              compact
                ? 'grid-cols-1'
                : refs.length === 1
                ? 'grid-cols-1'
                : refs.length === 2
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {refs.map((ref) => {
              const { label, badgeClass, Icon } = getClassificationBadge(ref);

              return (
                <div
                  key={ref.ieeeNumber}
                  className="p-3.5 rounded-xl bg-obsidian-900/80 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between gap-3"
                >
                  <div>
                    {/* Top Row: [n] + Classification Badge */}
                    <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                      {ref.url ? (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs font-black px-2 py-0.5 rounded bg-white/10 hover:bg-ev-blue/20 text-white hover:text-ev-cyan border border-white/15 transition-colors"
                          title={`Open [${ref.ieeeNumber}] in new tab`}
                        >
                          [{ref.ieeeNumber}]
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => citationContext?.openCitation?.(ref.ieeeNumber)}
                          className="font-mono text-xs font-black px-2 py-0.5 rounded bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/35 transition-colors"
                        >
                          [{ref.ieeeNumber}]
                        </button>
                      )}

                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border ${badgeClass}`}
                      >
                        <Icon className="w-2.5 h-2.5" />
                        <span>{label}</span>
                      </span>
                    </div>

                    {/* Publication Title */}
                    <h5 className="text-xs font-display font-bold text-white leading-snug mb-1">
                      {ref.title}
                    </h5>

                    {/* Author/Org + Year */}
                    <p className="text-[11px] font-mono text-slate-400 leading-snug">
                      {ref.authorOrOrg} • <span className="text-slate-300">{ref.year}</span>
                    </p>
                  </div>

                  {/* Card Footer: Clickable View Original Source Link */}
                  <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-2 text-[11px] font-mono">
                    <button
                      type="button"
                      onClick={() => citationContext?.openCitation?.(ref.ieeeNumber)}
                      className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                    >
                      <Info className="w-3 h-3 text-ev-cyan" />
                      <span>Details</span>
                    </button>

                    {ref.url ? (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-ev-cyan hover:text-sky-300 font-semibold hover:underline"
                      >
                        <span>View Original Source</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => citationContext?.openCitation?.(ref.ieeeNumber)}
                        className="text-amber-300/90 hover:text-amber-200 font-semibold"
                      >
                        Internal Project Model
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
