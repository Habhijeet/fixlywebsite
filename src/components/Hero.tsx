/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Drill, ShieldCheck, Activity, Terminal, Sparkles, CheckCircle2 } from 'lucide-react';
import Logo from './Logo';

interface HeroProps {
  onBookRepair: () => void;
  onExploreServices: () => void;
}

const diagnosticTriggers = [
  { item: "OLED Panel Sub-assembly", action: "MICROSCOPIC COAT ANALYSIS", val: "99.2% PASS" },
  { item: "GaN-Fast Power Chipset", action: "VOLTAGE IMPEDANCE SWEEP", val: "120W STABLE" },
  { item: "Li-Polymer Battery Core", action: "THERMAL STRAIN CYCLING", val: "0.02° VAR" },
  { item: "Type-C Gold Terminal Lines", action: "CONDUCTIVITY GAP AUDIT", val: "0.00 Ohm RE" },
  { item: "ArmorGlass Nano-Shock Shield", action: "9H SURFACE CRACK RADAR", val: "ZERO ANOMALIES" }
];

export default function Hero({ onBookRepair, onExploreServices }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-brand-navy-dark text-white select-none min-h-[85vh] flex items-center pt-16 pb-20 lg:pt-24 lg:pb-32">
      {/* Background radial soft light orbs matching Matte Black / Gold glow style */}
      <div className="absolute top-[20%] left-[20%] w-[55vw] h-[55vw] rounded-full bg-brand-navy-light/10 blur-[130px] animate-glow-navy pointer-events-none" />
      <div className="absolute bottom-[10%] right-[20%] w-[50vw] h-[50vw] rounded-full bg-brand-gold/5 blur-[160px] animate-glow-gold pointer-events-none" />

      {/* Grid line layer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(250,190,21,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(250,190,21,0.015)_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center flex flex-col items-center">
        
        {/* Visual Mini Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-gold/10 border border-brand-gold/25 font-mono text-[10px] text-brand-gold tracking-widest uppercase mb-8"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          THE GOLD STANDARD OF SPARE PARTS CERTIFICATION
        </motion.div>

        {/* Headline Display */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-5xl lg:text-7xl tracking-tight text-white mb-8 leading-[1.15]"
        >
          Certified Quality Spare Parts.<br />
          <span className="bg-gradient-to-r from-brand-gold via-brand-gold-bright to-brand-gold bg-clip-text text-transparent text-glow">
            Trusted Repair Solutions.
          </span>
        </motion.h1>

        {/* Subtext description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-slate-400 text-lg sm:text-xl lg:text-2xl font-sans font-light max-w-2xl mb-12 leading-relaxed"
        >
          Fixly ensures every spare part passes strict quality control and quality assurance before reaching repair centers and customers. We operate an unbroken verification shield.
        </motion.p>

        {/* Buttons Row with robust layout and animations */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={onBookRepair}
            id="hero-cta-booking"
            className="flex items-center justify-center gap-2 cursor-pointer bg-gradient-to-r from-brand-gold to-brand-gold-dark hover:from-brand-gold-bright hover:to-brand-gold text-brand-navy-dark px-10 py-5 rounded-full font-display font-bold text-sm tracking-widest uppercase transition-all duration-300 transform hover:scale-[1.03] shadow-[0_0_20px_rgba(250,190,21,0.25)] hover:shadow-[0_0_25px_rgba(250,190,21,0.5)] w-full sm:w-auto"
          >
            Book Repair
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
          
          <button
            onClick={onExploreServices}
            id="hero-cta-explore"
            className="flex items-center justify-center gap-2 cursor-pointer bg-brand-navy-light/60 hover:bg-brand-navy-light border border-brand-gold/25 hover:border-brand-gold/50 text-white px-10 py-5 rounded-full font-display font-medium text-sm tracking-widest uppercase transition-all duration-300 hover:scale-[1.02] w-full sm:w-auto"
          >
            Explore Services
          </button>
        </motion.div>

      </div>
    </section>
  );
}
