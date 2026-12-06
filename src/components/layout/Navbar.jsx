import React, { useState, useEffect } from 'react';
import {
  Zap,
  Sun,
  Flame,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  GitCompare,
  Sparkles
} from 'lucide-react';
import { COMPARISON_SCENARIOS } from '../../data/scenariosData';

export default function Navbar({ activeScenarioId, onSelectScenario }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Vehicles', href: '#vehicles' },
    { name: 'Comparison', href: '#comparison' },
    { name: 'Emissions', href: '#emissions' },
    { name: 'WTW Explained', href: '#wtw-explained' },
    { name: 'Methodology', href: '#methodology' },
    { name: 'Limitations', href: '#limitations' },
    { name: 'References', href: '#references' },
  ];

  const scenarioIcons = {
    petrol: <Flame className="w-3.5 h-3.5 text-petrol-amber" />,
    evGrid: <Zap className="w-3.5 h-3.5 text-ev-blue" />,
    evSolar: <Sun className="w-3.5 h-3.5 text-solar-green" />,
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-obsidian-950/90 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3'
          : 'bg-gradient-to-b from-obsidian-950/95 via-obsidian-950/60 to-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand & Academic Emblem */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-obsidian-800 to-obsidian-900 border border-white/15 flex items-center justify-center shadow-lg group-hover:border-ev-blue/50 transition-all">
                <span className="font-display font-black text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-ev-cyan">
                  T
                </span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-display font-extrabold text-sm sm:text-base tracking-wider text-white uppercase group-hover:text-ev-cyan transition-colors">
                    Tata Nexon
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-1.5 py-0.5 rounded bg-ev-blue/15 text-ev-cyan border border-ev-blue/30">
                    WTW
                  </span>
                </div>
                <span className="text-[10px] sm:text-[11px] text-slate-400 font-mono tracking-tight hidden xs:inline">
                  Environmental Lifecycle Comparison
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-5 text-xs font-semibold text-slate-300 tracking-wide uppercase">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="hover:text-white transition-colors py-1 relative hover:after:content-[''] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-ev-blue"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Cluster: Quick Pills & Prominent "Compare Now" Button */}
          <div className="flex items-center gap-3">
            
            {/* Quick Scenario Selector Pills (Desktop) */}
            <div className="hidden lg:flex items-center bg-obsidian-900/90 border border-white/10 p-1 rounded-xl shadow-inner">
              {COMPARISON_SCENARIOS.map((sc) => {
                const isActive = activeScenarioId === sc.id;
                return (
                  <button
                    key={sc.id}
                    onClick={() => onSelectScenario(sc.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold tracking-wide transition-all ${
                      isActive
                        ? sc.id === 'petrol'
                          ? 'bg-amber-500/20 text-petrol-gold border border-amber-500/40'
                          : sc.id === 'evGrid'
                          ? 'bg-sky-500/20 text-ev-cyan border border-sky-500/40'
                          : 'bg-emerald-500/20 text-solar-lime border border-emerald-500/40'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                    }`}
                    title={sc.name}
                  >
                    {scenarioIcons[sc.id]}
                    <span>{sc.shortName}</span>
                    <span className="font-mono text-[10px] opacity-80">
                      {sc.totalWtwCo2}g
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Prominent "Compare Now" CTA Button */}
            <a
              href="#comparison"
              onClick={(e) => handleNavClick(e, '#comparison')}
              className="relative group overflow-hidden rounded-xl p-[1px] focus:outline-none focus:ring-2 focus:ring-ev-cyan focus:ring-offset-2 focus:ring-offset-obsidian-950 transition-transform active:scale-95"
            >
              {/* Animated gradient border glow */}
              <span className="absolute inset-0 bg-gradient-to-r from-ev-blue via-emerald-400 to-amber-400 rounded-xl animate-pulse group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2 px-4 py-2 rounded-xl bg-obsidian-950 hover:bg-obsidian-900 transition-colors text-xs font-bold text-white tracking-wider uppercase font-display shadow-lg shadow-ev-blue/20">
                <GitCompare className="w-3.5 h-3.5 text-ev-cyan group-hover:rotate-12 transition-transform" />
                <span>Compare Now</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 group-hover:text-white transition-all" />
              </span>
            </a>

            {/* Mobile Hamburger Toggle Button */}
            <div className="flex xl:hidden items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl bg-obsidian-900 border border-white/10 text-slate-300 hover:text-white hover:bg-obsidian-800 transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-3 pt-4 pb-6 border-t border-white/10 flex flex-col gap-4 bg-obsidian-950/95 backdrop-blur-2xl rounded-2xl p-4 shadow-2xl animate-in fade-in slide-in-from-top-3 duration-200">
            {/* Quick Scenario Toggles for Mobile */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider px-1">
                Active Scenario Inspection
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {COMPARISON_SCENARIOS.map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => {
                      onSelectScenario(sc.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all ${
                      activeScenarioId === sc.id
                        ? sc.id === 'petrol'
                          ? 'bg-amber-500/20 text-petrol-gold border-amber-500/40'
                          : sc.id === 'evGrid'
                          ? 'bg-sky-500/20 text-ev-cyan border-sky-500/40'
                          : 'bg-emerald-500/20 text-solar-lime border-emerald-500/40'
                        : 'bg-obsidian-900 border-white/10 text-slate-400'
                    }`}
                  >
                    <span className="text-xs font-bold">{sc.shortName}</span>
                    <span className="text-[10px] font-mono">{sc.totalWtwCo2} g/km</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px bg-white/10 my-1" />

            {/* Mobile Nav Links */}
            <div className="flex flex-col gap-1 font-semibold text-xs tracking-wider uppercase text-slate-300">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-3 py-2.5 rounded-xl hover:bg-white/5 flex items-center justify-between text-slate-300 hover:text-white transition-colors"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </a>
              ))}
            </div>

            {/* Prominent Mobile Compare Button */}
            <a
              href="#comparison"
              onClick={(e) => handleNavClick(e, '#comparison')}
              className="mt-2 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-ev-blue to-sky-600 text-obsidian-950 font-display font-extrabold text-xs tracking-wider uppercase shadow-lg shadow-ev-blue/30"
            >
              <GitCompare className="w-4 h-4" />
              <span>Launch Comparison Matrix</span>
            </a>

            <div className="p-3 rounded-xl bg-obsidian-900 border border-white/10 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-ev-cyan shrink-0" />
              <div className="text-xs text-slate-400">
                <span className="font-semibold text-slate-200">SAKEC EXTC Engineering</span>
                <p className="text-[10px] text-slate-500">Guide: Dr. Rohan Borgalli • Review 1</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
