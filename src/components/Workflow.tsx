/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Factory, ShieldCheck, Cpu, Database, Truck, Wrench, CheckCircle, ArrowRight } from 'lucide-react';
import { workflowSteps } from '../data';

interface WorkflowProps {
  onLearnMore?: (view: 'explore-services') => void;
}

const stepIcons = [
  Factory,
  ShieldCheck,
  Cpu,
  Database,
  Truck,
  Wrench
];

export default function Workflow({ onLearnMore }: WorkflowProps) {
  const [activeStep, setActiveStep] = useState(1);
  const [simulationActive, setSimulationActive] = useState(true);

  useEffect(() => {
    if (!simulationActive) return;
    
    // Cycle active step highlighting to simulate material flow
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev % workflowSteps.length) + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, [simulationActive]);

  const activeStepData = workflowSteps.find(s => s.id === activeStep) || workflowSteps[0];
  const IconComponent = stepIcons[activeStep - 1] || Factory;

  return (
    <section className="relative py-20 bg-brand-navy-dark overflow-hidden border-t border-slate-900 select-none" id="workflow-section">
      {/* Background aesthetics */}
      <div className="absolute top-[30%] right-[5%] w-[35vw] h-[35vw] bg-brand-navy-light/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-[35vw] h-[35vw] bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs text-brand-gold tracking-widest uppercase bg-brand-gold/10 border border-brand-gold/15 px-3 py-1 rounded-full">
            Ecosystem Pipeline
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mt-4">
            How Fixly Fuses Quality & Logistics
          </h2>
          <p className="font-sans text-slate-400 text-base sm:text-lg mt-3 font-light">
            An unbroken chain of precision. We track every replacement piece from raw production through diagnostic release inside our certified network.
          </p>
        </div>

        {/* WORKFLOW PIPELINE PATHS (Desktop view connectors) */}
        <div className="relative mb-12 hidden lg:block" id="workflow-line-connector-track">
          {/* Connector Rail Line */}
          <div className="absolute top-1/2 left-0 w-full h-[1.5px] bg-slate-800 -translate-y-1/2 z-0" />
          
          {/* Glowing particle traveler */}
          <motion.div
            className="absolute top-1/2 left-0 h-[2px] bg-gradient-to-r from-brand-gold-dark via-brand-gold to-transparent w-40 -translate-y-1/2 z-1"
            animate={{ 
              left: ['0%', '100%']
            }}
            transition={{ 
              duration: 10, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          />

          <div className="grid grid-cols-6 relative z-10">
            {workflowSteps.map((step) => {
              const StepIcon = stepIcons[step.id - 1];
              const isPassed = step.id < activeStep;
              const isActive = step.id === activeStep;

              return (
                <div key={step.id} className="flex flex-col items-center">
                  <button
                    onClick={() => {
                      setActiveStep(step.id);
                      setSimulationActive(false); // Stop cycling on interaction
                    }}
                    className={`w-14 h-14 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 relative ${
                      isActive 
                        ? 'bg-brand-gold text-brand-navy-dark ring-8 ring-brand-gold/15 scale-110 shadow-[0_0_20px_rgba(250,190,21,0.4)]'
                        : isPassed
                          ? 'bg-brand-navy-light text-brand-gold-bright border border-brand-gold/30'
                          : 'bg-slate-900 text-slate-500 border border-slate-800 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    <StepIcon className="w-5 h-5 stroke-[2]" />
                    {isActive && (
                      <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-brand-gold-bright text-[9px] text-brand-navy-dark font-extrabold items-center justify-center">!</span>
                      </span>
                    )}
                  </button>
                  <span className={`font-display text-xs font-bold mt-4 tracking-wider transition-colors duration-300 ${
                    isActive ? 'text-brand-gold text-glow' : 'text-slate-400'
                  }`}>
                    {step.title.split('. ')[1]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* WORKFLOW CARDS (Mobile list & interactive panel) */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Compact status tracker lists (Excellent for mobile scrolling) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Interactive controller indicator */}
            <div className="flex justify-between items-center font-mono text-[10px] text-gray-500 border-b border-slate-800 pb-3 mb-1">
              <span>SIMULATOR CONSOLE:</span>
              <button 
                onClick={() => setSimulationActive(!simulationActive)} 
                className={`py-1 px-2.5 rounded text-[9px] hover:text-white transition-colors cursor-pointer ${
                  simulationActive ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-950 text-slate-500'
                }`}
              >
                {simulationActive ? 'AUTO CYCLING ON' : 'PAUSED (CLICK TO CYCLE)'}
              </button>
            </div>

            {workflowSteps.map((step) => {
              const StepIcon = stepIcons[step.id - 1];
              const isActive = step.id === activeStep;

              return (
                <div
                  key={step.id}
                  onClick={() => {
                    setActiveStep(step.id);
                    setSimulationActive(false);
                  }}
                  className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-300 border ${
                    isActive 
                      ? 'glass-panel border-brand-gold/30 bg-brand-navy-light/40 translate-x-1 shadow-[0_0_15px_rgba(250,190,21,0.06)]' 
                      : 'bg-slate-900/40 border-transparent hover:bg-slate-900/80 hover:border-slate-800/60'
                  }`}
                  id={`workflow-selector-step-${step.id}`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                    isActive ? 'bg-brand-gold text-brand-navy-dark' : 'bg-slate-950 text-slate-400'
                  }`}>
                    <StepIcon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] font-mono text-gray-400 tracking-widest">{step.badge}</span>
                    <span className="block font-display font-bold text-sm text-white mt-0.5">{step.title}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right panel: Expansive detail view container */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="h-full rounded-2xl glass-panel-glow border-brand-gold/15 p-6 sm:p-8 flex flex-col justify-between"
                id="workflow-step-detail-view"
              >
                {/* Header indicators */}
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-mono text-xs text-brand-gold font-bold tracking-widest bg-brand-gold/10 border border-brand-gold/20 px-2.5 py-1 rounded">
                      {activeStepData.phase}
                    </span>
                    <div className="flex items-center gap-2 font-mono text-[10px] text-gray-500">
                      <span>VERIFICATION METRICS: LEVEL-V</span>
                    </div>
                  </div>

                  {/* Body elements */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                      <IconComponent className="w-6 h-6 stroke-[2]" />
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                      {activeStepData.title}
                    </h3>
                  </div>

                  <p className="font-sans text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
                    {activeStepData.longDescription}
                  </p>
                </div>

                {/* Sub technical statistics panel */}
                <div>
                  <div className="grid sm:grid-cols-2 gap-4 border-y border-slate-800/50 py-6 mb-8">
                    <div>
                      <span className="block font-mono text-[10px] text-gray-500 uppercase">Audit Performance Indicators</span>
                      <span className="block font-sans font-bold text-sm text-white mt-1">
                        {activeStepData.techLabel}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] text-gray-500 uppercase">Operational Status</span>
                      <span className="block font-mono font-bold text-sm text-[#FABE15] mt-1">
                        {activeStepData.techStat}
                      </span>
                    </div>
                  </div>

                  {/* Redirection link of explore pages */}
                  {onLearnMore && (
                    <button
                      onClick={() => onLearnMore('explore-services')}
                      className="flex items-center gap-2 cursor-pointer text-brand-gold font-display font-bold text-xs tracking-wider uppercase hover:text-brand-gold-bright transition-colors group"
                    >
                      Inspect Stage Specific Services
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  )}
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
