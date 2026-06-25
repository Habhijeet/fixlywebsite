/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Shield, Phone, Cpu, Calendar } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  currentView: 'home' | 'explore-services' | 'about' | 'contact';
  setView: (view: 'home' | 'explore-services' | 'about' | 'contact') => void;
  onScrollToSection: (sectionId: string) => void;
  onBookRepairClick: () => void;
}

export default function Header({ currentView, setView, onScrollToSection, onBookRepairClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    { label: 'Home', view: 'home', type: 'view' },
    { label: 'Explore Services', view: 'explore-services', type: 'view' },
    { label: 'QC & QA Process', section: 'qc-process-section', view: 'home', type: 'section' },
    { label: 'About Us', view: 'about', type: 'view' },
    { label: 'Contact', view: 'contact', type: 'view' }
  ] as const;

  const handleNavClick = (item: typeof navigationItems[number]) => {
    setMobileMenuOpen(false);
    if (item.type === 'view') {
      setView(item.view);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (item.type === 'section') {
      if (currentView !== 'home') {
        setView('home');
        // Let state change and render before scrolling
        setTimeout(() => {
          onScrollToSection(item.section);
        }, 150);
      } else {
        onScrollToSection(item.section);
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-brand-navy-dark/75 backdrop-blur-md border-b border-brand-gold/10 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* LOGO */}
        <div className="cursor-pointer" onClick={() => { setView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <Logo size="md" />
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center gap-1">
          {navigationItems.map((item, index) => {
            const isActive = item.type === 'view' 
              ? currentView === item.view 
              : currentView === 'home'; // simple fallback

            return (
              <button
                key={index}
                onClick={() => handleNavClick(item)}
                className={`relative px-4 py-2 font-display text-sm tracking-wide font-medium rounded-full cursor-pointer transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
                id={`nav-item-${index}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-brand-navy-light/60 border border-brand-gold/15 rounded-full z-[-1]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* DYNAMIC CTA */}
        <div className="hidden sm:flex items-center gap-4">
          <button
            onClick={onBookRepairClick}
            id="nav-cta-booking"
            className="flex items-center gap-2 cursor-pointer bg-gradient-to-r from-brand-gold to-brand-gold-dark hover:from-brand-gold-bright hover:to-brand-gold text-brand-navy-dark px-5 py-2.5 rounded-full font-display font-bold text-xs tracking-wider uppercase transition-all duration-300 transform hover:scale-105 shadow-[0_0_15px_rgba(250,190,21,0.25)] hover:shadow-[0_0_20px_rgba(250,190,21,0.45)]"
          >
            <Calendar className="w-3.5 h-3.5 stroke-[2.5]" />
            Book Repair
          </button>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors duration-200 cursor-pointer"
          aria-label="Toggle Menu"
          id="mobile-menu-toggle"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* MOBILE NAV DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-brand-navy-dark border-b border-brand-gold/15 select-none overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 flex flex-col gap-2">
              {navigationItems.map((item, index) => {
                const isActive = item.type === 'view' ? currentView === item.view : false;
                return (
                  <button
                    key={index}
                    onClick={() => handleNavClick(item)}
                    className={`w-full text-left font-display font-medium px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer ${
                      isActive 
                        ? 'bg-gradient-to-r from-brand-navy-light to-transparent text-brand-gold border-l-2 border-brand-gold pl-5'
                        : 'text-slate-400 hover:text-white pl-4'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="h-px bg-slate-800/60 my-2" />
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookRepairClick();
                }}
                className="w-full flex items-center justify-center gap-2 cursor-pointer bg-gradient-to-r from-brand-gold to-brand-gold-dark text-brand-navy-dark py-3.5 rounded-xl font-display font-bold text-xs tracking-wider uppercase transition-all duration-300"
              >
                <Calendar className="w-4 h-4 stroke-[2.5]" />
                Book Repair
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
