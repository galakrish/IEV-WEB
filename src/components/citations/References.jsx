import React, { useState, useMemo } from 'react';
import {
  ExternalLink,
  BookOpen,
  Building2,
  Calculator,
  CheckCircle2,
  ShieldAlert,
  Info,
} from 'lucide-react';
import {
  REFERENCES,
  SOURCE_CLASSIFICATIONS,
  CLASSIFICATION_META,
} from '../../data/references';
import { useCitation } from './CitationContext';
import SourceDrawer from './SourceDrawer';

/**
 * Reusable IEEE-formatted Academic References List Component.
 * Powered dynamically by src/data/references.js with classification filters,
 * clickable external links, and detailed source inspection drawer support.
 */
export default function References({ showHeader = true, className = '' }) {
  const citationContext = useCitation();
  const [selectedClassification, setSelectedClassification] = useState('ALL');
  const [localDrawerId, setLocalDrawerId] = useState(null);
  const [localDrawerOpen, setLocalDrawerOpen] = useState(false);

  const filteredReferences = useMemo(() => {
    if (selectedClassification === 'ALL') return REFERENCES;
    return REFERENCES.filter(
      (ref) => ref.classification === selectedClassification
    );
  }, [selectedClassification]);

  const filterTabs = [
    { key: 'ALL', label: `All (${REFERENCES.length})` },
    {
      key: SOURCE_CLASSIFICATIONS.PUBLISHED,
      label: `Published Reference Data (${
        REFERENCES.filter(
          (r) => r.classification === SOURCE_CLASSIFICATIONS.PUBLISHED
        ).length
      })`,
    },
    {
      key: SOURCE_CLASSIFICATIONS.MANUFACTURER,
      label: `Manufacturer Data (${
        REFERENCES.filter(
          (r) => r.classification === SOURCE_CLASSIFICATIONS.MANUFACTURER
        ).length
      })`,
    },
    {
      key: SOURCE_CLASSIFICATIONS.ASSUMPTION,
      label: `Project Model Assumptions (${
        REFERENCES.filter(
          (r) => r.classification === SOURCE_CLASSIFICATIONS.ASSUMPTION
        ).length
      })`,
    },
  ];

  const handleOpenDetails = (ieeeNumber) => {
    if (citationContext?.openCitation) {
      citationContext.openCitation(ieeeNumber);
    } else {
      setLocalDrawerId(ieeeNumber);
      setLocalDrawerOpen(true);
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {showHeader && (
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-white/5 text-slate-300 border border-white/15">
              IEEE Citation Standard
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-sky-500/10 text-ev-cyan border border-sky-500/30">
              Verified & Classified Sources
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight uppercase mb-2">
            Central Reference Registry
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
            Every figure, specification, and equation across this platform maps to a consistent IEEE-numbered source below, strictly separated into Published Reference Data, Manufacturer Data, and Project Model Assumptions.
          </p>
        </div>
      )}

      {/* Classification Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {filterTabs.map((tab) => {
          const isActive = selectedClassification === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSelectedClassification(tab.key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border transition-all ${
                isActive
                  ? 'bg-white text-obsidian-950 border-white shadow-md'
                  : 'bg-obsidian-900/80 hover:bg-obsidian-800 text-slate-300 border-white/10'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Reference Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredReferences.map((ref) => {
          const meta =
            CLASSIFICATION_META[ref.classification] ||
            CLASSIFICATION_META[SOURCE_CLASSIFICATIONS.PUBLISHED];
          const isAssumption =
            ref.classification === SOURCE_CLASSIFICATIONS.ASSUMPTION;
          const isManufacturer =
            ref.classification === SOURCE_CLASSIFICATIONS.MANUFACTURER;

          return (
            <div
              key={ref.ieeeNumber}
              id={`ref-${ref.ieeeNumber}`}
              className="group p-6 rounded-3xl bg-obsidian-900/85 hover:bg-obsidian-900 border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div>
                {/* Header Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-black px-2.5 py-1 rounded-lg bg-white/10 text-white border border-white/15">
                      [{ref.ieeeNumber}]
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold uppercase px-2.5 py-0.5 rounded-full border ${meta.badgeClass}`}
                    >
                      {isAssumption ? (
                        <Calculator className="w-3 h-3" />
                      ) : isManufacturer ? (
                        <Building2 className="w-3 h-3" />
                      ) : (
                        <BookOpen className="w-3 h-3" />
                      )}
                      <span>{ref.classification}</span>
                    </span>
                  </div>

                  <span className="text-[11px] font-mono text-slate-400">
                    {ref.year}
                  </span>
                </div>

                {/* Title & Author */}
                <h4 className="text-base sm:text-lg font-display font-bold text-white mb-1 leading-snug">
                  {ref.title}
                </h4>
                <p className="text-xs font-mono text-slate-400 mb-3">
                  {ref.authorOrOrg} • <span className="text-slate-500">{ref.category}</span>
                </p>

                {/* Used For */}
                <div className="p-3 rounded-2xl bg-obsidian-950/80 border border-white/5 text-xs text-slate-300 leading-relaxed mb-4">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
                    Information Used in Project:
                  </span>
                  {ref.usedFor}
                </div>

                {/* Verification Indicator */}
                <div
                  className={`p-2.5 rounded-xl border text-[11px] font-mono flex items-start gap-2 mb-4 ${
                    isAssumption
                      ? 'bg-amber-500/10 border-amber-500/25 text-amber-300'
                      : 'bg-emerald-500/5 border-emerald-500/20 text-emerald-300/90'
                  }`}
                >
                  {isAssumption ? (
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-400" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-solar-lime" />
                  )}
                  <span className="leading-relaxed">{ref.verificationNote}</span>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleOpenDetails(ref.ieeeNumber)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/10 text-xs font-mono font-semibold transition-colors"
                >
                  <Info className="w-3.5 h-3.5 text-ev-cyan" />
                  <span>View Citation Details</span>
                </button>

                {ref.url ? (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-ev-blue/15 hover:bg-ev-blue/25 text-ev-cyan border border-ev-blue/35 text-xs font-mono font-bold transition-colors"
                  >
                    <span>Open Original Source</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-[11px] font-mono text-amber-400/90">
                    Internal Model Assumption
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Standalone fallback drawer if CitationProvider is not mounted */}
      {!citationContext && (
        <SourceDrawer
          isOpen={localDrawerOpen}
          referenceId={localDrawerId}
          onClose={() => setLocalDrawerOpen(false)}
          onSelectReference={setLocalDrawerId}
        />
      )}
    </div>
  );
}
