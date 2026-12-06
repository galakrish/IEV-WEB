import React, { useState, useRef, useEffect } from 'react';
import { BookOpen, Building2, Calculator } from 'lucide-react';
import {
  getReferenceById,
  SOURCE_CLASSIFICATIONS,
} from '../../data/references';
import { useCitation } from './CitationContext';
import SourceTooltip from './SourceTooltip';
import SourceDrawer from './SourceDrawer';

/**
 * Clickable IEEE-numbered citation pill/link with hover preview tooltip.
 *
 * Behavior:
 * - External published/manufacturer sources ([1]–[13]): clicking [n] opens
 *   the original source directly in a new browser tab (target="_blank").
 * - Internal project assumptions/calculations ([14]–[15]): clicking [n] opens
 *   the SourceDrawer with full assumption & MATLAB calculation disclosures.
 * - Hovering any [n] displays SourceTooltip with metadata and "Full Details" drawer trigger.
 */
export default function Citation({
  id,
  ids,
  variant = 'inline',
  showIcon = true,
  label = '',
  className = '',
}) {
  const citationContext = useCitation();
  const [hoveredId, setHoveredId] = useState(null);
  const [localDrawerId, setLocalDrawerId] = useState(null);
  const [localDrawerOpen, setLocalDrawerOpen] = useState(false);
  const closeTimerRef = useRef(null);

  const idList = ids && ids.length > 0 ? ids : id ? [id] : [];

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  if (idList.length === 0) return null;

  const handleMouseEnter = (refId) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setHoveredId(refId);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setHoveredId(null);
    }, 150);
  };

  const handleOpenSource = (refId) => {
    setHoveredId(null);
    if (citationContext?.openCitation) {
      citationContext.openCitation(refId);
    } else {
      setLocalDrawerId(refId);
      setLocalDrawerOpen(true);
    }
  };

  const getClassificationStyle = (classification) => {
    switch (classification) {
      case SOURCE_CLASSIFICATIONS.ASSUMPTION:
        return {
          text: 'text-amber-400 hover:text-amber-300',
          bg: 'bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/30',
          Icon: Calculator,
        };
      case SOURCE_CLASSIFICATIONS.MANUFACTURER:
        return {
          text: 'text-solar-lime hover:text-emerald-300',
          bg: 'bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/30',
          Icon: Building2,
        };
      case SOURCE_CLASSIFICATIONS.PUBLISHED:
      default:
        return {
          text: 'text-ev-cyan hover:text-sky-300',
          bg: 'bg-sky-500/10 hover:bg-sky-500/20 border-sky-500/30',
          Icon: BookOpen,
        };
    }
  };

  return (
    <>
      <span
        className={`inline-flex items-center flex-wrap gap-1 align-baseline ${className}`}
      >
        {label && (
          <span className="text-[11px] font-mono text-slate-400 mr-0.5">
            {label}
          </span>
        )}

        {idList.map((refId) => {
          const reference = getReferenceById(refId);
          if (!reference) return null;

          const { text, bg, Icon } = getClassificationStyle(
            reference.classification
          );
          const isHovered = hoveredId === reference.ieeeNumber;

          const pillStyle =
            variant === 'badge'
              ? `inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-mono font-bold transition-all ${bg} ${text}`
              : variant === 'subtle'
              ? `inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border border-white/10 bg-white/5 hover:bg-white/10 text-[10px] font-mono font-semibold transition-all ${text}`
              : `inline-flex items-center gap-0.5 px-1 py-0.5 rounded border text-[11px] font-mono font-bold leading-none transition-all ${bg} ${text}`;

          return (
            <span
              key={reference.ieeeNumber}
              className="relative inline-flex items-center"
              onMouseEnter={() => handleMouseEnter(reference.ieeeNumber)}
              onMouseLeave={handleMouseLeave}
            >
              {reference.url ? (
                <a
                  href={reference.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  onFocus={() => handleMouseEnter(reference.ieeeNumber)}
                  onBlur={handleMouseLeave}
                  className={pillStyle}
                  aria-label={`Open original source [${reference.ieeeNumber}]: ${reference.title}`}
                  title={`[${reference.ieeeNumber}] ${reference.title} — Click to open original source in new tab`}
                >
                  {showIcon && <Icon className="w-2.5 h-2.5 shrink-0 opacity-85" />}
                  <span>[{reference.ieeeNumber}]</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenSource(reference.ieeeNumber);
                  }}
                  onFocus={() => handleMouseEnter(reference.ieeeNumber)}
                  onBlur={handleMouseLeave}
                  className={pillStyle}
                  aria-label={`View model assumption [${reference.ieeeNumber}]: ${reference.title}`}
                  title={`[${reference.ieeeNumber}] ${reference.title}`}
                >
                  {showIcon && <Icon className="w-2.5 h-2.5 shrink-0 opacity-85" />}
                  <span>[{reference.ieeeNumber}]</span>
                </button>
              )}

              {isHovered && (
                <div
                  className="absolute bottom-full left-1/2 -translate-x-1/2 pb-2 z-50"
                  onMouseEnter={() => handleMouseEnter(reference.ieeeNumber)}
                  onMouseLeave={handleMouseLeave}
                >
                  <SourceTooltip
                    reference={reference}
                    onInspect={handleOpenSource}
                  />
                </div>
              )}
            </span>
          );
        })}
      </span>

      {/* Standalone fallback drawer if CitationProvider is not mounted */}
      {!citationContext && (
        <SourceDrawer
          isOpen={localDrawerOpen}
          referenceId={localDrawerId}
          onClose={() => setLocalDrawerOpen(false)}
          onSelectReference={setLocalDrawerId}
        />
      )}
    </>
  );
}
