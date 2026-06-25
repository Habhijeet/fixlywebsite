/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Activity, Search, ShieldAlert, Cpu, Database, Truck, Wrench, ShoppingBag, X, CheckSquare, Sparkles, AlertCircle, Check } from 'lucide-react';
import { services } from '../data';
import { Service } from '../types';

interface ServicesDetailProps {
  onBackToHome: () => void;
  onBookRepair: () => void;
}

const serviceIcons = [
  Cpu,          // QC
  ShieldCheck,  // QA
  Database,     // Inventory
  Truck,        // Distribution
  Wrench,       // Repairs
  ShoppingBag   // Accessories
];

export default function ServicesDetail({ onBackToHome, onBookRepair }: ServicesDetailProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [inquireStatus, setInquireStatus] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquireStatus(true);
    setTimeout(() => {
      setSelectedService(null);
      setInquireStatus(false);
    }, 2800);
  };

  return (
    <div className="min-h-screen bg-brand-navy-dark text-white select-none relative overflow-x-hidden pt-8 pb-20" id="explore-services-view">
      
      {/* Cinematic vector glowing nodes */}
      <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-brand-navy-light/10 blur-[130px] animate-glow-navy pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-brand-gold/5 blur-[150px] animate-glow-gold pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(250,190,21,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(250,190,21,0.015)_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full mb-12">
        
        {/* BACK TO HOME CTA */}
        <div className="mb-12">
          <button
            onClick={onBackToHome}
            className="group flex items-center gap-2 cursor-pointer font-mono text-xs tracking-widest text-[#FABE15] hover:text-brand-gold-bright transition-colors"
            id="services-back-to-home-btn"
          >
            <span className="transition-transform group-hover:-translate-x-1">‹</span> BACK TO OVERVIEW PORTAL
          </button>
        </div>

        {/* SERVICES PAGE HERO */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/25 font-mono text-[9px] text-brand-gold tracking-widest uppercase mb-6"
          >
            <Sparkles className="w-3 h-3 text-brand-gold fill-current" />
            FIXLY DIVISION ARCHITECTURES // LEVEL-V
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white mb-6 leading-[1.1]"
          >
            Built for Quality.<br />
            <span className="bg-gradient-to-r from-brand-gold via-brand-gold-bright to-brand-gold bg-clip-text text-transparent text-glow font-bold">
              Powered by Precision.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-sans text-slate-400 text-base sm:text-lg lg:text-xl font-light leading-relaxed max-w-2xl mx-auto"
          >
            Fixly provides verified spare parts, professional quality assurance, inventory systems, and trusted repair solutions.
          </motion.p>
        </div>

        {/* LARGE INTERACTIVE SERVICES CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv, idx) => {
            const IconComp = serviceIcons[idx] || Cpu;
            
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
                onClick={() => setSelectedService(srv)}
                className="group cursor-pointer rounded-2xl glass-panel hover:glass-panel-glow border-brand-gold/10 hover:border-brand-gold/30 p-6 md:p-8 flex flex-col justify-between h-96 relative shadow-lg transition-all"
                id={`explore-service-card-${srv.id}`}
              >
                {/* Internal gradient light flare */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-brand-gold/5 into-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div>
                  {/* Decorative card header */}
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-12 h-12 rounded-xl bg-slate-900/80 group-hover:bg-brand-gold group-hover:text-brand-navy-dark text-[#FABE15] flex items-center justify-center border border-slate-800 transition-colors">
                      <IconComp className="w-6 h-6 stroke-[1.8]" />
                    </div>
                    <span className="font-mono text-[9px] tracking-widest text-[#FABE15] bg-[#FABE15]/10 border border-[#FABE15]/15 px-2.5 py-1 rounded">
                      {srv.statusBadge}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-white group-hover:text-brand-gold transition-colors">
                    {srv.title}
                  </h3>
                  <span className="block font-mono text-[10px] text-gray-500 uppercase tracking-wider mt-1">{srv.subheadline}</span>
                  
                  <p className="font-sans font-light text-slate-400 text-xs mt-4 leading-relaxed line-clamp-3">
                    {srv.description}
                  </p>
                </div>

                <div className="border-t border-slate-800/60 pt-4 flex items-center justify-between font-mono text-[10px] text-slate-400 group-hover:text-brand-gold transition-colors">
                  <span>INSPECT SPECIFICATION FILE</span>
                  <span className="text-sm font-bold transition-transform group-hover:translate-x-1">→</span>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* DETAILED MODAL SHEET POPUP */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop Blur overlay click of close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-brand-navy-dark/90 backdrop-blur-md cursor-pointer"
            />

            {/* Modal box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-2xl w-full rounded-2xl glass-panel-heavy border-brand-gold/15 p-6 md:p-8 overflow-hidden"
              id="service-detail-deep-dive-panel"
            >
              
              {/* Header block */}
              <div className="flex justify-between items-start border-b border-slate-800/60 pb-5 mb-6">
                <div>
                  <span className="font-mono text-[9px] tracking-widest text-[#FABE15] px-2.5 py-1 rounded border border-[#FABE15]/20 uppercase">
                    {selectedService.statusBadge}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white mt-2">{selectedService.title}</h3>
                  <span className="font-mono text-[9px] text-zinc-500 uppercase block tracking-wider mt-0.5">{selectedService.subheadline}</span>
                </div>
                <button 
                  onClick={() => setSelectedService(null)}
                  className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 transition-colors text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {inquireStatus ? (
                <div className="py-16 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6">
                    <Check className="w-8 h-8 stroke-[2.5]" />
                  </div>
                  <h4 className="font-display font-bold text-xl text-white mb-2">Inquiry Confirmed</h4>
                  <p className="font-sans text-xs text-slate-400 max-w-xs leading-relaxed">
                    We have successfully synchronized your inquiry with the respective division leaders. An expert logs consultant will contact you promptly.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  
                  {/* Detailed Description */}
                  <p className="font-sans font-light text-slate-300 text-sm leading-relaxed border-b border-slate-800/40 pb-5">
                    {selectedService.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-6">
                    
                    {/* Points */}
                    <div>
                      <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest mb-3 border-b border-slate-900 pb-1 font-bold">Standard Operations (SOP):</span>
                      <ul className="space-y-3">
                        {selectedService.points.map((pt, index) => (
                          <li key={index} className="flex items-start gap-2 font-sans text-xs text-slate-300 leading-normal">
                            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technical spec sheets */}
                    <div>
                      <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest mb-3 border-b border-slate-900 pb-1 font-bold">Technical Specifications:</span>
                      <div className="space-y-2.5 bg-slate-950 p-4 rounded-xl border border-slate-850">
                        {Object.entries(selectedService.specSheet).map(([key, val]) => (
                          <div key={key} className="flex flex-col text-[10px] font-mono border-b border-slate-900 pb-1.5 last:border-0 last:pb-0">
                            <span className="text-zinc-500 text-[8px] uppercase">{key}:</span>
                            <span className="text-white font-bold mt-0.5 tracking-wide">{val}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Booking / Corporate Contact dynamic form trigger */}
                  <div className="border-t border-slate-800/60 pt-6">
                    <form onSubmit={handleInquirySubmit} className="flex flex-col sm:flex-row gap-4 items-stretch">
                      <input
                        type="email"
                        required
                        placeholder="corporate@yourcompany.com"
                        className="flex-1 px-4 py-3 bg-slate-950 border border-slate-850 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-brand-gold/50"
                      />
                      <button
                        type="submit"
                        className="px-6 py-3 bg-brand-gold hover:bg-brand-gold-bright text-brand-navy-dark rounded-xl font-display font-bold text-xs tracking-wider uppercase transition-all shadow-[0_0_12px_rgba(250,190,21,0.1)] cursor-pointer select-none shrink-0"
                      >
                        Inquire Specifications
                      </button>
                    </form>
                  </div>

                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
