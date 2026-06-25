/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Logo from './Logo';
import { ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  setView: (view: 'home' | 'explore-services' | 'about' | 'contact') => void;
  onScrollToSection: (sectionId: string) => void;
  onBookRepairClick: () => void;
}

export default function Footer({ setView, onScrollToSection, onBookRepairClick }: FooterProps) {
  
  const handleLogoClick = () => {
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLink = (view: 'home' | 'explore-services' | 'about' | 'contact', sectionId?: string) => {
    if (sectionId === 'repair-booking-section') {
      onBookRepairClick();
      return;
    }
    setView(view);
    if (sectionId) {
      setTimeout(() => {
        onScrollToSection(sectionId);
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brand-navy-dark border-t border-slate-900 text-white select-none pt-16 pb-8 position-relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP OVERVIEW COLUMNS */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-900">
          
          {/* Logo Brand Statement COLUMN */}
          <div className="col-span-2 lg:col-span-4 flex flex-col items-start space-y-4">
            <div className="cursor-pointer" onClick={handleLogoClick}>
              <Logo size="md" />
            </div>
            <p className="font-sans font-light text-slate-400 text-xs leading-relaxed max-w-xs">
              Fixly ensures every spare part passes strict quality control and quality assurance before reaching repair centers and customers.
            </p>
            <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#FABE15] bg-[#FABE15]/10 border border-[#FABE15]/15 px-2.5 py-1 rounded">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>LEVEL-II INTEGRITY LOGGED</span>
            </div>
          </div>

          {/* Sourcing Divisions Links COLUMN */}
          <div className="col-span-1 lg:col-span-2 space-y-4">
            <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-bold">Lab Divisions</span>
            <ul className="space-y-2 text-xs font-sans text-slate-400">
              <li><button onClick={() => handleLink('explore-services')} className="hover:text-brand-gold transition-colors text-left cursor-pointer">Quality Control (QC)</button></li>
              <li><button onClick={() => handleLink('explore-services')} className="hover:text-brand-gold transition-colors text-left cursor-pointer">Quality Assurance (QA)</button></li>
              <li><button onClick={() => handleLink('about')} className="hover:text-brand-gold transition-colors text-left cursor-pointer">Ecosystem Roadmap</button></li>
              <li><button onClick={() => handleLink('about')} className="hover:text-brand-gold transition-colors text-left cursor-pointer">Corporate Profile</button></li>
            </ul>
          </div>

          {/* Consumer Service Portal COLUMN */}
          <div className="col-span-1 lg:col-span-2 space-y-4">
            <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-bold">Service Portals</span>
            <ul className="space-y-2 text-xs font-sans text-slate-400 font-light">
              <li><button onClick={() => handleLink('home', 'repair-booking-section')} className="hover:text-brand-gold transition-colors text-left cursor-pointer">Repair Booking</button></li>
              <li><button onClick={() => handleLink('home', 'repair-booking-section')} className="hover:text-brand-gold transition-colors text-left cursor-pointer">Live Progress Tracking</button></li>
              <li><button onClick={() => handleLink('home')} className="hover:text-brand-gold transition-colors text-left cursor-pointer font-light">Certified Device Spares</button></li>
              <li><button onClick={() => handleLink('explore-services')} className="hover:text-brand-gold transition-colors text-left cursor-pointer font-light">SOP Specifications</button></li>
            </ul>
          </div>

          {/* Global Operations Company COLUMN */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-bold">Corporate Hubs</span>
            <ul className="space-y-4 text-xs font-sans text-slate-400 font-light list-none pl-0">
              <li className="flex flex-col">
                <span className="text-white font-medium">hyderabad,telangana,india </span>
                <span className="text-[10px] text-zinc-500 leading-normal mt-0.5">head quaters</span>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM METADATA & COMPLIANCE ROW */}
        <div className="mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-[10px] font-mono gap-4">
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <span>© 2026 FIXLY</span>
            <span className="text-zinc-600 hidden sm:inline">|</span>
            <span>ALL RIGHTS RESERVED.</span>
            <span className="text-zinc-600 hidden sm:inline">|</span>
            <span className="text-slate-400 hover:text-brand-gold select-none cursor-help">.</span>
          </div>
          
          <div className="flex items-center gap-1 text-slate-600 font-sans font-light select-none">
            <span>Fusing Quality & Precision with Care</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
