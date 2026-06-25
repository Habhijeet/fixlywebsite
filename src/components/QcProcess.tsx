/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, CheckSquare, Zap, Layers, FileText, ClipboardList, HardDrive, Cpu, Terminal, RefreshCw, 
  Activity, AlertTriangle, Search, XCircle, TrendingUp, ChevronLeft, ChevronRight, CheckCircle2, ListFilter
} from 'lucide-react';
import { qcSteps } from '../data';

const stepIcons = [
  ClipboardList, // 1. Goods Receipt
  Layers,        // 2. Batch ID
  RefreshCw,     // 3. Sampling
  Eye,           // 4. Visual
  CheckSquare,   // 5. Spec
  Zap,           // 6. Functional
  Activity,      // 7. Defect Rate Check
  Cpu,           // 8. Classification
  Terminal,      // 9. Tagging
  AlertTriangle, // 10. Full Inspection Mode
  Search,        // 11. Defect Re-Evaluation
  XCircle,       // 12. Reject Batch Action
  HardDrive,     // 13. Storage & Release
  FileText,      // 14. Documentation Published
  TrendingUp     // 15. Continuous Improvement
];

export default function QcProcess() {
  const [selectedStep, setSelectedStep] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const activeStepData = qcSteps[selectedStep];
  const StepIcon = stepIcons[selectedStep] || ClipboardList;

  // Auto-scroll mobile track to active item
  useEffect(() => {
    if (scrollContainerRef.current) {
      const activeEl = scrollContainerRef.current.children[selectedStep] as HTMLElement;
      if (activeEl) {
        scrollContainerRef.current.scrollTo({
          left: activeEl.offsetLeft - 16,
          behavior: 'smooth'
        });
      }
    }
  }, [selectedStep]);

  const handlePrev = () => {
    setSelectedStep(prev => (prev === 0 ? qcSteps.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedStep(prev => (prev === qcSteps.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative py-24 bg-gradient-to-b from-brand-navy-dark via-[#070b15] to-brand-navy-dark overflow-hidden border-t border-slate-900 select-none text-white font-sans" id="qc-process-section">
      {/* Background neon visual glows matching SOP atmosphere */}
      <div className="absolute top-[15%] left-[-10%] w-[45vw] h-[45vw] bg-brand-gold/5 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[15%] right-[-10%] w-[45vw] h-[45vw] bg-brand-navy-light/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs text-brand-gold tracking-widest uppercase bg-brand-gold/10 border border-brand-gold/15 px-3 py-1.5 rounded-full">
            Laboratory SOP Guidelines
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mt-5">
            Fixly Quality Control & Assurance Flowchart
          </h2>
          <p className="font-sans text-slate-400 text-sm sm:text-base mt-2.5 font-light leading-relaxed max-w-2xl mx-auto">
            Our standard operating procedures for certified spare parts. We enforce a 15-stage inspection track monitoring component integrity from intake to final release.
          </p>
        </div>

        {/* WORKFLOW FOCUS SHELL */}
        <div className="w-full max-w-6xl mx-auto space-y-8">
          
          {/* MOBILE & TABLET LAYOUT: Swipeable snapping navigation belt (Hidden on Desktop md) */}
          <div className="block md:hidden">
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="font-mono text-[10px] text-zinc-500 flex items-center gap-1.5">
                <ListFilter className="w-3.5 h-3.5 text-brand-gold" />
                SWIPE STEPS TO AUDIT ({selectedStep + 1}/15)
              </span>
              
              <div className="flex gap-1.5">
                <button 
                  onClick={handlePrev}
                  className="w-8 h-8 rounded-full bg-slate-950 border border-slate-850 flex items-center justify-center text-slate-400 active:text-brand-gold active:bg-brand-navy-light cursor-pointer active:scale-95 transition-all"
                  aria-label="Previous SOP Step"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={handleNext}
                  className="w-8 h-8 rounded-full bg-slate-950 border border-slate-850 flex items-center justify-center text-slate-400 active:text-brand-gold active:bg-brand-navy-light cursor-pointer active:scale-95 transition-all"
                  aria-label="Next SOP Step"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Microscopic Horizontal Scroller Belt with dynamic tactile snap */}
            <div 
              ref={scrollContainerRef}
              className="flex overflow-x-auto gap-3 pb-4 px-1 snap-x snap-mandatory no-scrollbar cursor-grab active:cursor-grabbing"
              style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}
            >
              {qcSteps.map((step, idx) => {
                const IconComp = stepIcons[idx] || ClipboardList;
                const isSelected = selectedStep === idx;
                
                return (
                  <div
                    key={step.id}
                    onClick={() => setSelectedStep(idx)}
                    className={`shrink-0 w-[46vw] sm:w-[32vw] snap-start p-4 rounded-xl border flex flex-col justify-between h-[115px] cursor-pointer transition-all duration-300 ${
                      isSelected 
                        ? 'bg-gradient-to-b from-brand-navy-light to-brand-navy-dark/80 border-brand-gold/40 shadow-[0_4px_15px_rgba(250,190,21,0.08)]' 
                        : 'bg-slate-950/60 border-slate-900 hover:bg-slate-900/60'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected ? 'bg-brand-gold text-brand-navy-dark' : 'bg-slate-900 text-slate-400'
                    }`}>
                      <IconComp className="w-4 h-4 stroke-[2]" />
                    </div>
                    <div>
                      <span className="block font-mono text-[8px] text-brand-gold tracking-widest uppercase font-bold">
                        PHASE {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h4 className="text-[11px] font-display font-semibold text-white truncate leading-tight mt-0.5">
                        {step.title}
                      </h4>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Responsive Animated Progress Indicator Trail */}
            <div className="w-full bg-slate-950 h-1 rounded-full relative overflow-hidden mb-8">
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-brand-gold to-orange-400 transition-all duration-500 rounded-full" 
                style={{ width: `${((selectedStep + 1) / qcSteps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* DESKTOP LAYOUT: Beautiful Grid Matrix (Hidden on Mobile) */}
          <div className="hidden md:grid grid-cols-5 gap-3">
            {qcSteps.map((step, idx) => {
              const IconComp = stepIcons[idx] || ClipboardList;
              const isSelected = selectedStep === idx;

              return (
                <div
                  key={step.id}
                  onClick={() => setSelectedStep(idx)}
                  className={`flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-all duration-300 border h-[105px] group ${
                    isSelected 
                      ? 'bg-brand-navy-light border-brand-gold/40 shadow-[0_0_20px_rgba(250,190,21,0.08)] scale-[1.02]' 
                      : 'bg-slate-950/40 border-slate-900 hover:bg-slate-900/40 hover:border-slate-800'
                  }`}
                  id={`qc-step-card-${idx}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isSelected 
                      ? 'bg-brand-gold text-brand-navy-dark shadow-[0_0_12px_rgba(250,190,21,0.3)]' 
                      : 'bg-slate-950 text-slate-500 group-hover:bg-slate-900 group-hover:text-slate-300'
                  }`}>
                    <IconComp className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div className="flex flex-col justify-center min-w-0">
                    <span className="block font-mono text-[9px] text-[#FABE15] tracking-widest font-bold">
                      PHASE {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="block font-display font-semibold text-xs sm:text-sm text-slate-200 mt-1 truncate group-hover:text-white transition-colors">
                      {step.title}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* SINGLE DETAIL PRESENTATION CARD WITH PREMIUM FADE ANIMATION AND REJECT CHANNELS */}
          <div className="relative mt-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="glass-panel-glow rounded-3xl border-brand-gold/25 p-6 sm:p-10 w-full block bg-slate-900/30 overflow-hidden relative"
                id="qc-selected-step-details"
              >
                {/* Visual grid indicators overlay */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-brand-gold/[0.01] rounded-full blur-3xl pointer-events-none" />
                
                {/* Card Title Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800/60 pb-6 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold shrink-0">
                      <StepIcon className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div>
                      <span className="font-mono text-xs text-brand-gold font-bold uppercase tracking-wider block">
                        SOP STANDARD OPERATION — PHASE {selectedStep + 1}
                      </span>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white mt-0.5">
                        {activeStepData.title}
                      </h3>
                    </div>
                  </div>

                  <div className="bg-slate-950/80 px-4 py-2 border border-slate-850 rounded-xl flex items-center gap-2 font-mono text-xs text-zinc-500">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>SECURE LOG:</span>
                    <span className="text-slate-300 font-bold uppercase select-none">{activeStepData.indicator}</span>
                  </div>
                </div>

                {/* Main description and interactive checklist */}
                <div className="grid lg:grid-cols-12 gap-8 items-stretch">
                  
                  {/* Detailed summary */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                    <div>
                      <h4 className="font-display font-bold text-sm uppercase tracking-wider text-slate-300 mb-2">Procedural Description</h4>
                      <p className="font-sans font-light text-slate-400 text-sm sm:text-base leading-relaxed">
                        {activeStepData.details}
                      </p>
                    </div>

                    {/* SOP Flowchart highlights and reject channel descriptions */}
                    <div className="pt-4 border-t border-slate-800/40">
                      <h5 className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest mb-3 font-semibold">FLOWCHART PROTOCOLS</h5>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-emerald-500/15 border border-emerald-500/20 rounded-full font-mono text-[9px] text-emerald-400 uppercase">
                          ACCEPT CHAIN: SOP PHASE {selectedStep === 14 ? 15 : selectedStep + 2}
                        </span>
                        {(selectedStep === 2 || selectedStep === 5 || selectedStep === 6 || selectedStep === 10) && (
                          <span className="px-3 py-1 bg-red-500/15 border border-red-500/20 rounded-full font-mono text-[9px] text-red-400 uppercase">
                            REJECT CHAIN: QUARANTINE ROUTE 12
                          </span>
                        )}
                        {(selectedStep === 6) && (
                          <span className="px-3 py-1 bg-brand-gold/15 border border-brand-gold/20 rounded-full font-mono text-[9px] text-brand-gold uppercase">
                            DEFECT THRESHOLD: REDIRECT TO 10
                          </span>
                        )}
                        <span className="px-3 py-1 bg-slate-950 border border-slate-850 rounded-full font-mono text-[9px] text-slate-400 uppercase">
                          SOP REF: SEC-{selectedStep + 1}A
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* High fidelity logs check inside terminal simulator */}
                  <div className="lg:col-span-5 flex flex-col">
                    <div className="bg-slate-950 border border-slate-850 rounded-2xl flex flex-col h-full overflow-hidden shadow-inner">
                      {/* Terminal header */}
                      <div className="px-4 py-3 border-b border-slate-900 bg-slate-950 flex items-center justify-between">
                        <div className="flex gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
                          <span className="w-2.5 h-2.5 rounded-full bg-brand-gold/30" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/30" />
                        </div>
                        <span className="font-mono text-[9px] text-zinc-600 tracking-wider">LABORATORY TELEMETRY SYSTEM</span>
                      </div>

                      {/* Display Log list */}
                      <div className="p-5 flex-1 flex flex-col gap-3 font-mono text-[10px] sm:text-xs">
                        {activeStepData.inspectionLog.map((log, i) => (
                          <div key={i} className="flex items-start gap-2.5 pl-1">
                            <span className="text-emerald-500 font-bold shrink-0">›</span>
                            <span className="text-emerald-400/90 leading-normal">{log}</span>
                          </div>
                        ))}
                        
                        {/* Static simulation logs */}
                        <div className="mt-auto pt-4 border-t border-slate-900 text-zinc-500 text-[9px] sm:text-[10px] space-y-1">
                          <div className="flex justify-between">
                            <span>SOP STANDARD AUDITED:</span>
                            <span className="text-slate-400">ANSI/ASQ APPROVED</span>
                          </div>
                          <div className="flex justify-between">
                            <span>TIMESTAMP INDEX:</span>
                            <span className="text-slate-400">SYSTEM LOCAL CLOCK</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
