/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Compass, Award, Calendar, CheckSquare, Sparkles, Quote, X, Users, Terminal } from 'lucide-react';
import { companyStory, companyVision, leadershipTeam } from '../data';

interface AboutPageProps {
  onLearnMoreServices: () => void;
}

export default function AboutPage({ onLearnMoreServices }: AboutPageProps) {
  const [selectedLeader, setSelectedLeader] = useState<typeof leadershipTeam[number] | null>(null);

  return (
    <div className="min-h-screen bg-brand-navy-dark text-white select-none pt-8 pb-20 relative overflow-x-hidden" id="about-us-view">
      
      {/* Background gradients */}
      <div className="absolute top-[15%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-brand-navy-light/15 blur-[140px] pointer-events-none animate-glow-navy" />
      <div className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none animate-glow-gold" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(250,190,21,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(250,190,21,0.015)_1px,transparent_1px)] bg-[size:6rem_6rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full" id="about-container">
        
        {/* VIEW HERO */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs text-brand-gold tracking-widest uppercase bg-brand-gold/10 border border-brand-gold/15 px-3 py-1 rounded-full">
            Corporate Footprint & Story
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight mt-4">
            Democratizing Hardware Trust
          </h1>
          <p className="font-sans text-slate-400 text-base sm:text-lg mt-3 font-light">
            We are hardware engineers, supply chain designers, and logistics architects united by a simple thesis: standard-setting quality belongs in every device.
          </p>
        </div>

        {/* SECTION 1: STORY SPLIT GRID */}Abhijeet Humnabad
        <div className="mb-24 max-w-3xl mx-auto text-center" id="story-block">
          
          <div className="space-y-6 flex flex-col items-center">
            <div className="flex items-center gap-2 justify-center">
              <Award className="w-5 h-5 text-brand-gold" />
              <span className="font-mono text-[10px] text-zinc-400 tracking-wider">ESTABLISHED IN 2026 // CORPORATE PROFILE</span>
            </div>

            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-snug">
              The Genesis of the Shield Standard
            </h2>
            
            <p className="font-sans font-light text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              {companyStory.inception}
            </p>

            <p className="font-sans font-light text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              {companyStory.solution}
            </p>
          </div>

        </div>

        {/* SECTION 2: MISSION & VISION BENTO */}
        <div className="grid sm:grid-cols-2 gap-8 mb-24" id="mission-vision-bento">
          
          <div className="rounded-2xl bg-gradient-to-br from-slate-900/40 to-transparent border border-slate-800/80 p-6 sm:p-8 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FABE15]/10 flex items-center justify-center text-brand-gold shrink-0">
              <Target className="w-6 h-6 stroke-[1.8]" />
            </div>
            <div>
              <span className="font-mono text-[9px] text-zinc-500 uppercase font-bold select-none">CORE PURSUIT</span>
              <h3 className="font-display font-bold text-xl text-white mt-1 mb-3">Our Corporate Mission</h3>
              <p className="font-sans font-light text-slate-300 text-sm leading-relaxed">
                “{companyVision.mission}”
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-slate-900/40 to-transparent border border-slate-800/80 p-6 sm:p-8 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
              <Compass className="w-6 h-6 stroke-[1.8]" />
            </div>
            <div>
              <span className="font-mono text-[9px] text-zinc-500 uppercase font-bold select-none">LONG HORIZON</span>
              <h3 className="font-display font-bold text-xl text-white mt-1 mb-3">Our Corporate Vision</h3>
              <p className="font-sans font-light text-slate-300 text-sm leading-relaxed">
                “{companyVision.vision}”
              </p>
            </div>
          </div>

        </div>



        {/* SECTION 4: LEADERSHIP CARDS SHOWCASE */}
        <div className="mb-8" id="about-leaders-team-catalog">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="font-mono text-xs text-brand-gold tracking-wider uppercase bg-brand-gold/10 px-3 py-1 rounded-full border border-brand-gold/15">
              Trust Fleet
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight mt-4">
              Meet Our Executive Leadership
            </h2>
            <p className="font-sans text-slate-400 text-xs sm:text-sm mt-3 font-light">
              Fusing manufacturing strategy, software compliance, and precision diagnostics to protect every circuit.
            </p>
          </div>

          {/* Leaders Grid (5 profile cards) */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {leadershipTeam.map((leader, index) => {
              return (
                <div
                  key={index}
                  onClick={() => setSelectedLeader(leader)}
                  className="group cursor-pointer rounded-2xl glass-panel hover:glass-panel-glow border-brand-gold/10 hover:border-brand-gold/25 p-5 flex flex-col justify-between h-80 transition-all text-left relative overflow-hidden"
                  id={`leader-profile-card-${index}`}
                >
                  {/* Card glow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-brand-gold/5 references-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                  <div>
                    {/* Placeholder executive avatar or professional demo photo */}
                    <div className="w-14 h-14 rounded-xl mb-4 border border-slate-800 overflow-hidden flex items-center justify-center font-display font-bold text-sm text-brand-gold select-none group-hover:scale-105 transition-transform shrink-0">
                      {leader.image ? (
                        <img 
                          src={leader.image} 
                          alt={leader.name} 
                          referrerPolicy="no-referrer" 
                          className="w-full h-full object-cover" 
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-brand-navy-light to-brand-gold/20 flex items-center justify-center">
                          {leader.initials}
                        </div>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-base text-white group-hover:text-brand-gold transition-colors leading-tight">
                      {leader.name}
                    </h3>
                    <span className="block font-sans text-[10px] text-brand-gold-bright uppercase tracking-wide mt-1">{leader.role}</span>
                    
                    <p className="font-sans font-light text-slate-400 text-[11px] mt-4 line-clamp-3 leading-relaxed">
                      {leader.bio}
                    </p>
                  </div>

                  <div className="border-t border-slate-800/40 pt-4 font-mono text-[9px] text-[#FABE15] group-hover:text-amber-300 transition-colors flex justify-between items-center select-none">
                    <span>PHILOSOPHY LOGS</span>
                    <span>→</span>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* LEADERSHIP BIO MODAL */}
      <AnimatePresence>
        {selectedLeader && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop closes */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLeader(null)}
              className="fixed inset-0 bg-brand-navy-dark/90 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.28 }}
              className="relative max-w-md w-full rounded-2xl glass-panel-heavy border-brand-gold/15 p-6 md:p-8"
              id="leader-philosophy-modal-panel"
            >
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedLeader(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 transition-colors text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 border-b border-slate-800/60 pb-5 mb-5 mt-2">
                <div className="w-14 h-14 rounded-xl border border-slate-850 overflow-hidden flex items-center justify-center font-display font-bold text-lg text-brand-gold select-none shrink-0">
                  {selectedLeader.image ? (
                    <img 
                      src={selectedLeader.image} 
                      alt={selectedLeader.name} 
                      referrerPolicy="no-referrer" 
                      className="w-full h-full object-cover" 
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-brand-navy-light to-brand-gold/20 flex items-center justify-center">
                      {selectedLeader.initials}
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white leading-tight">{selectedLeader.name}</h3>
                  <span className="font-sans text-xs text-brand-gold-bright uppercase tracking-wide mt-1.5 block">{selectedLeader.role}</span>
                </div>
              </div>

              <div className="space-y-4 font-sans text-xs sm:text-sm">
                <div>
                  <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest mb-1.5 font-bold">Executive Specialty:</span>
                  <span className="bg-brand-gold/10 text-brand-gold px-2 py-0.5 rounded border border-brand-gold/15 text-[10px] font-mono uppercase">
                    {selectedLeader.specialty}
                  </span>
                </div>

                <div className="pt-2">
                  <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest mb-2 font-bold">Biography:</span>
                  <p className="text-slate-300 leading-relaxed font-light">{selectedLeader.bio}</p>
                </div>

                <div className="pt-4 border-t border-slate-800/40 relative">
                  <Quote className="absolute -top-1 right-2 w-8 h-8 opacity-10 text-brand-gold rotate-180" />
                  <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest mb-2 font-bold flex items-center gap-1">
                    Leadership Philosophy:
                  </span>
                  <p className="text-slate-300 font-light italic leading-relaxed pl-3 border-l-2 border-brand-gold/50">
                    "{selectedLeader.philosophy}"
                  </p>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
