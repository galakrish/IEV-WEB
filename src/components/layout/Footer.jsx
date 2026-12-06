import React from 'react';
import { ArrowUp, BookOpen, GraduationCap, Heart, ShieldCheck } from 'lucide-react';
import { PROJECT_METADATA } from '../../data/scenariosData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Vehicles', href: '#vehicles' },
    { name: 'Comparison', href: '#comparison' },
    { name: 'Emissions', href: '#emissions' },
    { name: 'Buying Guide', href: '#buying-guide' },
    { name: 'Sensitivity Analysis', href: '#sensitivity' },
    { name: 'EV Architecture', href: '#ev-architecture' },
    { name: 'WTW Explained', href: '#wtw-explained' },
    { name: 'Methodology', href: '#methodology' },
    { name: 'Limitations', href: '#limitations' },
    { name: 'References', href: '#references' },
  ];

  return (
    <footer className="bg-obsidian-950 border-t border-white/10 pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand & Academic Project Identity (Exact User Requirements) */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-obsidian-800 border border-white/15 flex items-center justify-center font-display font-black text-white text-base shadow-lg">
                T
              </div>
              <div>
                <h3 className="font-display font-extrabold text-base sm:text-lg text-white tracking-wider uppercase">
                  Tata Nexon Environmental Comparison
                </h3>
                <span className="text-xs font-mono font-semibold text-ev-cyan block">
                  Shah & Anchor Kutchhi Engineering College
                </span>
                <span className="text-[11px] font-mono text-slate-400 block">
                  Engineering Student Project
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-md">
              A comprehensive decision-support and life-cycle comparison evaluating the Well-to-Wheel (WTW) carbon emissions of the Tata Nexon Petrol against the Tata Nexon EV powered by the Indian grid and captive solar energy.
            </p>

            <div className="pt-2 text-[11px] text-slate-400 font-mono space-y-1">
              <div>
                <strong className="text-slate-200">Department: </strong>
                {PROJECT_METADATA.department}
              </div>
              <div>
                <strong className="text-slate-200">Institution: </strong>
                Mahavir Education Trust's Shah & Anchor Kutchhi Engineering College (SAKEC), Chembur, Mumbai - 400088
              </div>
              <div>
                <strong className="text-slate-200">Under the Guidance of: </strong>
                <span className="text-white font-semibold">{PROJECT_METADATA.guide}</span>
              </div>
            </div>
          </div>

          {/* Quick Platform Navigation Links */}
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-white font-bold block mb-4">
              Platform Navigation
            </span>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-ev-cyan transition-colors flex items-center justify-between text-slate-300 hover:text-white"
                  >
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Reference Shortcuts */}
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-white font-bold block mb-4">
              Institutional Citations
            </span>
            <ul className="space-y-2.5 text-[11px] text-slate-400 font-mono">
              <li>
                <a
                  href="https://cea.nic.in/cdm-co2-baseline-view?mappingId=234&lang=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ev-cyan transition-colors block text-slate-300 truncate"
                >
                  • [7] Central Electricity Authority (CEA)
                </a>
              </li>
              <li>
                <a
                  href="https://theicct.org/publication/review-of-ghg-life-cycle-assessments-of-passenger-cars-in-india-jun25/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ev-cyan transition-colors block text-slate-300 truncate"
                >
                  • [1] ICCT India LCA Review (2025)
                </a>
              </li>
              <li>
                <a
                  href="https://ev.tata.cars/nexon/ev.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ev-cyan transition-colors block text-slate-300 truncate"
                >
                  • [6] Tata Motors Official Nexon.ev
                </a>
              </li>
              <li>
                <a
                  href="#references"
                  className="hover:text-ev-cyan transition-colors block text-slate-300"
                >
                  • Full IEEE Registry [1]–[15]
                </a>
              </li>
            </ul>

            <div className="mt-6 p-3 rounded-xl bg-obsidian-900 border border-white/5 text-[10px] text-slate-400 font-mono">
              <span className="text-ev-cyan font-bold block mb-0.5">Academic Status</span>
              SLA Review 1 Benchmark Data • Autonomous Institute Affiliated to University of Mumbai
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <div>
            <span>
              Tata Nexon Environmental Comparison • Shah & Anchor Kutchhi Engineering College • Engineering Student Project
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-400">Review 1 Rubric Aligned</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-obsidian-900 border border-white/10 text-slate-300 hover:text-white hover:border-white/20 transition-all shadow-sm"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3 text-ev-cyan" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
