/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, CheckSquare, Truck, Database, LifeBuoy, Sparkles, Star, CalendarClock, X } from 'lucide-react';

import Loader from './components/Loader';
import Header from './components/Header';
import Hero from './components/Hero';
import Workflow from './components/Workflow';
import QcProcess from './components/QcProcess';
import ServicesDetail from './components/ServicesDetail';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import Footer from './components/Footer';

type ViewType = 'home' | 'explore-services' | 'about' | 'contact';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState<ViewType>('home');
  const [showSoonModal, setShowSoonModal] = useState(false);

  // Smooth anchor scroller helper
  const handleScrollToSection = (sectionId: string) => {
    setView('home');
    // Allow slight render lag for state update
    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 180);
  };

  const handleLearnMore = (targetView: 'explore-services') => {
    setView(targetView);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const selectHeroBooking = () => {
    setShowSoonModal(true);
  };

  const selectHeroExplore = () => {
    setView('explore-services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-navy-dark text-white selection:bg-brand-gold selection:text-brand-navy-dark">
      {/* Starting Loading Screen */}
      <Loader onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <div className="flex flex-col min-h-screen">
          {/* Main sticky navigation bar */}
          <Header 
            currentView={view} 
            setView={setView} 
            onScrollToSection={handleScrollToSection} 
            onBookRepairClick={() => setShowSoonModal(true)} 
          />

          {/* Interactive Screen routes styled using smooth slide fade sequences */}
          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {view === 'home' && (
                  <div id="home-view-shell">
                    {/* Cinematic hero with live lab dashboard */}
                    <Hero onBookRepair={selectHeroBooking} onExploreServices={selectHeroExplore} />
                    
                    {/* Operating connected workflow steps */}
                    <Workflow onLearnMore={handleLearnMore} />

                    {/* Precise QC 15 phase audits & diagnostic simulator */}
                    <QcProcess />

                    {/* HIGH-FIDELITY WHY FIXLY VALUE PROPOSITION BENTO */}
                    <section className="py-20 bg-brand-navy-dark overflow-hidden border-t border-slate-900 text-white select-none" id="why-fixly-section">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                        
                        <div className="text-center max-w-2xl mx-auto mb-16">
                          <span className="font-mono text-xs text-brand-gold tracking-widest uppercase bg-brand-gold/10 px-3 py-1 rounded-full border border-brand-gold/15">
                            Our Commitment
                          </span>
                          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-4">
                            Why Engineering Trust Rules
                          </h2>
                          <p className="font-sans text-slate-400 text-sm sm:text-base mt-2.5 font-light">
                            Fixly is the crucial validation shield keeping hardware systems long-lived and structurally verified.
                          </p>
                        </div>

                        {/* Why Fixly Grid (5 premium indicators) */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
                          
                          <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl flex flex-col justify-between group hover:border-[#FABE15]/20 hover:bg-slate-900/80 transition-all duration-300">
                            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 mb-6 group-hover:scale-105 transition-transform">
                              <Star className="w-5 h-5 fill-current" />
                            </div>
                            <div>
                              <h3 className="font-display font-bold text-base text-white">Tested Products</h3>
                              <p className="font-sans text-slate-400 text-xs leading-relaxed mt-2 font-light">
                                Every part passes through individual dimensional, thermal, and signal load sweep cycles before shipment dispatch.
                              </p>
                            </div>
                          </div>

                          <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl flex flex-col justify-between group hover:border-[#FABE15]/20 hover:bg-slate-900/80 transition-all duration-300">
                            <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-6 group-hover:scale-105 transition-transform">
                              <Shield className="w-5 h-5 stroke-[2]" />
                            </div>
                            <div>
                              <h3 className="font-display font-bold text-base text-white">Professional QC</h3>
                              <p className="font-sans text-slate-400 text-xs leading-relaxed mt-2 font-light">
                                Utilizing 20x microscopic coordinate cameras and high-end laser sweeps compliant with ANSI/ASQ structures.
                              </p>
                            </div>
                          </div>

                          <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl flex flex-col justify-between group hover:border-[#FABE15]/20 hover:bg-slate-900/80 transition-all duration-300">
                            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-105 transition-transform">
                              <CheckSquare className="w-5 h-5 stroke-[2]" />
                            </div>
                            <div>
                              <h3 className="font-display font-bold text-base text-white">Trusted Restock</h3>
                              <p className="font-sans text-slate-400 text-xs leading-relaxed mt-2 font-light">
                                Doublecheck certified items are delivered using tamper-sealed carriers, preventing ESD or logistical moisture.
                              </p>
                            </div>
                          </div>

                          <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl flex flex-col justify-between group hover:border-[#FABE15]/20 hover:bg-slate-900/80 transition-all duration-300">
                            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-105 transition-transform">
                              <Database className="w-5 h-5 stroke-[2]" />
                            </div>
                            <div>
                              <h3 className="font-display font-bold text-base text-white">Device Accessories</h3>
                              <p className="font-sans text-slate-400 text-xs leading-relaxed mt-2 font-light">
                                Beyond certified replacement spares, we sell premier accessories built strictly according to our high-level inspection standard.
                              </p>
                            </div>
                          </div>

                          <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl flex flex-col justify-between group hover:border-[#FABE15]/20 hover:bg-slate-900/80 transition-all duration-300">
                            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-105 transition-transform">
                              <LifeBuoy className="w-5 h-5 stroke-[2]" />
                            </div>
                            <div>
                              <h3 className="font-display font-bold text-base text-white">Reliable Support</h3>
                              <p className="font-sans text-slate-400 text-xs leading-relaxed mt-2 font-light">
                                Standardizing parts diagnostics. Tech repairs carry certified performance sheets and 90-day warrant policies.
                              </p>
                            </div>
                          </div>

                        </div>

                      </div>
                    </section>
                    
                    {/* Home contact form representation */}
                    <ContactPage />
                  </div>
                )}

                {view === 'explore-services' && (
                  <ServicesDetail onBackToHome={handleBackToHome} onBookRepair={selectHeroBooking} />
                )}

                {view === 'about' && (
                  <AboutPage onLearnMoreServices={selectHeroExplore} />
                )}

                {view === 'contact' && (
                  <ContactPage />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Majestic site bottom indicators */}
          <Footer 
            setView={setView} 
            onScrollToSection={handleScrollToSection} 
            onBookRepairClick={() => setShowSoonModal(true)} 
          />
        </div>
      )}

      {/* SECURE POP-UP DIALOGUE: SERVICES AVAILABLE SOON */}
      <AnimatePresence>
        {showSoonModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md"
            onClick={() => setShowSoonModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 28, stiffness: 350 }}
              className="relative bg-[#070b15]/95 border border-brand-gold/30 p-8 sm:p-10 rounded-2xl w-full max-w-md shadow-[0_0_50px_rgba(250,190,21,0.2)] text-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Abs neon visuals inside card */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-brand-gold/10 rounded-full blur-2xl pointer-events-none" />

              {/* Close Button UI */}
              <button 
                onClick={() => setShowSoonModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-500 hover:text-white rounded-full bg-slate-950/40 border border-slate-900 cursor-pointer hover:border-slate-800 transition-all active:scale-90"
                aria-label="Close dialogue"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Gold pulsing ring and custom logo check mark */}
              <div className="mx-auto w-16 h-16 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold mb-6 relative">
                <div className="absolute inset-0 rounded-full border border-brand-gold/30 animate-ping opacity-25" />
                <CalendarClock className="w-8 h-8 stroke-[1.8]" />
              </div>

              <span className="font-mono text-[9px] text-[#FABE15] tracking-widest uppercase bg-brand-gold/10 px-2.5 py-1 rounded border border-brand-gold/15">
                Portal Launch Pending
              </span>

              <h3 className="font-display font-bold text-2xl text-white mt-4 mb-3">
                Services Available Soon!
              </h3>
              
              <p className="font-sans font-light text-slate-300 text-xs sm:text-sm leading-relaxed mb-8">
                Our secure booking desk and live diagnostic tracking channels are currently performing calibration sweeps inside our Level-II compliance vaults. Dynamic reservation capabilities will make their debut in the coming days.
              </p>

              <button
                onClick={() => setShowSoonModal(false)}
                className="w-full py-3 bg-gradient-to-r from-brand-gold to-brand-gold-dark hover:from-brand-gold-bright hover:to-brand-gold text-brand-navy-dark rounded-xl font-display font-bold text-xs tracking-wider uppercase transition-all duration-300 transform shadow-[0_4px_15px_rgba(250,190,21,0.2)] hover:shadow-[0_4px_20px_rgba(250,190,21,0.4)] cursor-pointer"
              >
                Acknowledge Protocol
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
