import React, { useEffect, useState } from 'react';
import {
  X,
  ExternalLink,
  BookOpen,
  Building2,
  Calculator,
  AlertTriangle,
  CheckCircle2,
  Copy,
  Check,
  FileText,
  Calendar,
  Tag,
  UserCheck,
  ShieldAlert,
} from 'lucide-react';
import {
  REFERENCES,
  CLASSIFICATION_META,
  SOURCE_CLASSIFICATIONS,
  getReferenceById,
} from '../../data/references';

/**
 * Slide-over Source Inspection Drawer showing complete IEEE metadata,
 * source classification, extracted project usage, verification notice,
 * and direct external link to the original publication.
 */
export default function SourceDrawer({
  isOpen,
  referenceId,
  onClose,
  onSelectReference,
}) {
  const [copied, setCopied] = useState(false);

  const reference = getReferenceById(referenceId);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    setCopied(false);
  }, [referenceId, isOpen]);

  if (!isOpen || !reference) return null;

  const meta =
    CLASSIFICATION_META[reference.classification] ||
    CLASSIFICATION_META[SOURCE_CLASSIFICATIONS.PUBLISHED];

  const isAssumption =
    reference.classification === SOURCE_CLASSIFICATIONS.ASSUMPTION;
  const isManufacturer =
    reference.classification === SOURCE_CLASSIFICATIONS.MANUFACTURER;

  const handleCopyIeee = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(reference.ieeeFormatted);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="source-drawer-title"
      onClick={() => onClose?.()}
    >
      {/* Slide-over panel */}
      <div
        className="relative w-full max-w-xl h-full bg-obsidian-950 border-l border-white/15 shadow-2xl flex flex-col justify-between overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Strip */}
        <div
          className="h-1.5 w-full shrink-0"
          style={{ backgroundColor: meta.iconColor }}
        />

        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 bg-obsidian-900/80 flex items-start justify-between gap-4 shrink-0">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-mono text-xs font-black px-2.5 py-0.5 rounded-md bg-white/10 text-white border border-white/15">
                IEEE Reference [{reference.ieeeNumber}]
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border ${meta.badgeClass}`}
              >
                {isAssumption ? (
                  <Calculator className="w-3.5 h-3.5" />
                ) : isManufacturer ? (
                  <Building2 className="w-3.5 h-3.5" />
                ) : (
                  <BookOpen className="w-3.5 h-3.5" />
                )}
                <span>{reference.classification}</span>
              </span>
            </div>
            <h2
              id="source-drawer-title"
              className="text-lg sm:text-xl font-display font-extrabold text-white leading-snug"
            >
              {reference.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onClose?.()}
            className="p-2 rounded-xl bg-obsidian-800 hover:bg-obsidian-700 text-slate-300 hover:text-white border border-white/10 transition-colors shrink-0"
            aria-label="Close source details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          
          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-obsidian-900/80 border border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                <UserCheck className="w-3.5 h-3.5 text-ev-cyan" />
                Author / Organisation
              </span>
              <p className="text-slate-100 font-semibold leading-relaxed">
                {reference.authorOrOrg}
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-obsidian-900/80 border border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                <Calendar className="w-3.5 h-3.5 text-ev-cyan" />
                Publication Year
              </span>
              <p className="text-slate-100 font-mono font-semibold">
                {reference.year}
              </p>
            </div>

            <div className="sm:col-span-2 p-3.5 rounded-2xl bg-obsidian-900/80 border border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                <Tag className="w-3.5 h-3.5 text-ev-cyan" />
                Source Category
              </span>
              <p className="text-slate-100 font-semibold">
                {reference.category}
              </p>
            </div>
          </div>

          {/* What Information Was Used */}
          <div className="p-4 sm:p-5 rounded-2xl bg-obsidian-900/90 border border-white/10">
            <span className="text-[11px] font-mono uppercase tracking-wider text-ev-cyan font-bold flex items-center gap-1.5 mb-2">
              <FileText className="w-4 h-4" />
              Information Used in This Study
            </span>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {reference.usedFor}
            </p>
          </div>

          {/* Verification Status Box */}
          <div
            className={`p-4 rounded-2xl border flex items-start gap-3 text-xs ${
              isAssumption
                ? 'bg-amber-500/10 border-amber-500/35 text-amber-200'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
            }`}
          >
            {isAssumption ? (
              <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-solar-lime shrink-0 mt-0.5" />
            )}
            <div>
              <span className="font-mono font-bold uppercase tracking-wider block mb-1">
                {isAssumption
                  ? 'Unverified Assumption / Project Calculation'
                  : 'Verified Source Attribution'}
              </span>
              <p className="leading-relaxed opacity-90">
                {reference.verificationNote}
              </p>
            </div>
          </div>

          {/* IEEE Formatted Citation Block */}
          <div className="p-4 rounded-2xl bg-obsidian-900/70 border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                IEEE Citation Format
              </span>
              <button
                type="button"
                onClick={handleCopyIeee}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] font-mono text-slate-300 hover:text-white border border-white/10 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-solar-lime" />
                    <span className="text-solar-lime">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs font-mono text-slate-300 leading-relaxed break-words bg-obsidian-950 p-3 rounded-xl border border-white/5">
              {reference.ieeeFormatted}
            </p>
          </div>

          {/* Original Source Action Link */}
          {reference.url ? (
            <a
              href={reference.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-ev-blue to-sky-600 hover:from-sky-400 hover:to-ev-blue text-obsidian-950 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2.5 shadow-lg shadow-ev-blue/25 transition-all"
            >
              <span>Open Original Source</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <div className="w-full py-3 px-4 rounded-2xl bg-obsidian-900 border border-amber-500/30 text-amber-300 font-mono text-xs flex items-center justify-center gap-2 text-center">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>
                Internal Student Project Model — No External Publication URL
              </span>
            </div>
          )}
        </div>

        {/* Footer Quick Index Switcher */}
        <div className="p-4 border-t border-white/10 bg-obsidian-900/90 shrink-0">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-2">
            Browse All Citations ({REFERENCES.length})
          </span>
          <div className="flex flex-wrap gap-1.5">
            {REFERENCES.map((item) => {
              const isCurrent = item.ieeeNumber === reference.ieeeNumber;
              return (
                <button
                  key={item.ieeeNumber}
                  type="button"
                  onClick={() => onSelectReference?.(item.ieeeNumber)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border transition-all ${
                    isCurrent
                      ? 'bg-white text-obsidian-950 border-white shadow-sm'
                      : 'bg-obsidian-950 text-slate-400 hover:text-white border-white/10 hover:border-white/25'
                  }`}
                  title={item.title}
                >
                  [{item.ieeeNumber}]
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
