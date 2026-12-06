import React from 'react';
import { Sparkles } from 'lucide-react';
import Badge from '../common/Badge';
import { References, SourceTraceabilityTable } from '../citations';

export default function ReferencesSection() {
  return (
    <section id="references" className="py-20 bg-obsidian-950 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Main Takeaway Banner */}
        <div className="mb-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-obsidian-900 via-obsidian-850 to-obsidian-900 border border-ev-blue/30 shadow-[0_20px_60px_-15px_rgba(0,210,255,0.2)] relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-ev-blue/10 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-solar-green/10 blur-[100px] pointer-events-none" />

          <div className="relative max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-300 mb-6 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-ev-cyan" />
              <span>Core Engineering Takeaway</span>
            </div>

            <blockquote className="text-2xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase leading-[1.15] mb-6">
              "The vehicle may be electric, but its environmental impact also depends on where its energy comes from."
            </blockquote>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Decarbonizing road transport requires a twin revolution: adopting energy-efficient electric powertrains on the roads, and aggressively cleaning the electrical generation grid that powers them.
            </p>
          </div>
        </div>

        {/* References Header */}
        <div className="max-w-3xl mb-10">
          <Badge variant="outline" className="mb-3">
            Academic Attribution
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase mb-4">
            References & Data Sources
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            All statutory standards, peer-reviewed literature, official manufacturer specifications, and project model assumptions cited across the website are indexed below using IEEE numbering.
          </p>
        </div>

        {/* 3. Expandable Source Traceability Table */}
        <SourceTraceabilityTable defaultExpanded={true} />

        {/* Central IEEE References Registry */}
        <References showHeader={false} />

      </div>
    </section>
  );
}
