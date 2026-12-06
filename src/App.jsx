import React, { useState } from 'react';
import { CitationProvider } from './components/citations';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';
import VehicleShowcase from './components/sections/VehicleShowcase';
import InteractiveComparisonSystem from './components/sections/InteractiveComparisonSystem';
import EmissionSimulator from './components/sections/EmissionSimulator';
import BuyingGuideSection from './components/sections/BuyingGuideSection';
import SensitivityAnalysisSection from './components/sections/SensitivityAnalysisSection';
import EvArchitectureSection from './components/sections/EvArchitectureSection';
import WtwBreakdownSection from './components/sections/WtwBreakdownSection';
import AcademicScopeSection from './components/sections/AcademicScopeSection';
import StudyLimitationsSection from './components/sections/StudyLimitationsSection';
import ReferencesSection from './components/sections/ReferencesSection';
import Footer from './components/layout/Footer';

export default function App() {
  const [activeScenarioId, setActiveScenarioId] = useState('evGrid');

  return (
    <CitationProvider>
      <div className="min-h-screen bg-obsidian-950 text-slate-100 flex flex-col font-sans automotive-grid-bg selection:bg-ev-blue selection:text-obsidian-950">
      {/* 1. Global Navigation Bar with Compare Now CTA */}
      <Navbar
        activeScenarioId={activeScenarioId}
        onSelectScenario={setActiveScenarioId}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 2. Hero Section: Headline, 3 Vehicle Visuals & 3 Action CTAs */}
        <HeroSection
          activeScenarioId={activeScenarioId}
          onSelectScenario={setActiveScenarioId}
        />

        {/* 3. Vehicle Showcase: 3 Dedicated Cards with Core Parameters & Modals */}
        <VehicleShowcase
          onSelectScenario={setActiveScenarioId}
        />

        {/* 4. Interactive Comparison System: Dynamic Table & Recharts CO2 Dashboard */}
        <InteractiveComparisonSystem
          activeScenarioId={activeScenarioId}
          onSelectScenario={setActiveScenarioId}
        />

        {/* 5. Real-World Annual Distance & Tree Offset Simulator */}
        <EmissionSimulator />

        {/* 6. Interactive Nexon Buying & Sample Payback Guide */}
        <BuyingGuideSection />

        {/* 7. One-at-a-Time Parametric Sensitivity Analysis */}
        <SensitivityAnalysisSection />

        {/* 8. EV Architecture & Key Subsystems (General Engineering vs Tata Nexon.ev) */}
        <EvArchitectureSection />

        {/* 7. What is Well-to-Wheel (WTW)? & 3 Energy Flow Diagrams */}
        <WtwBreakdownSection />

        {/* 7. Emission Calculation Methodology & Why Energy Source Matters */}
        <AcademicScopeSection />

        {/* 8. Study Limitations (7 Clear Boundaries & Operational LCA Statement) */}
        <StudyLimitationsSection />

        {/* 9. Core Takeaway Banner & Academic References with Clickable Links */}
        <ReferencesSection />
      </main>

      {/* 10. Official Institutional College Footer */}
      <Footer />
      </div>
    </CitationProvider>
  );
}
