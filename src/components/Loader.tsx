/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

interface LoaderProps {
  onComplete: () => void;
}

const startupLogs = [
  "Auditing component batch standards...",
  "Calibrating optical laser sensors with ANSI/ASQ standard...",
  "Powering electrostatic discharge (ESD) isolation loops...",
  "Verifying component registry cryptographic tokens...",
  "Synchronizing distribution hub supply chain API gates...",
  "Connecting certified technician repair terminals...",
  "Atmospheric humidity balance logged at 38% RH: SECURE",
  "Initializing diagnostics panel rendering matrices...",
  "Ready for release."
];

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Lock scrolling on mount
    document.body.classList.add('no-scroll');

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Speed up/slow down variation
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => {
      clearInterval(progressInterval);
    };
  }, []);

  useEffect(() => {
    // Dynamic log updating based on progress intervals
    const targetLog = Math.floor((progress / 100) * (startupLogs.length - 1));
    if (targetLog > logIndex) {
      setLogIndex(targetLog);
    }

    if (progress === 100) {
      const delay = setTimeout(() => {
        setVisible(false);
        // Unlock scroll on complete
        document.body.classList.remove('no-scroll');
        // Give time for exit animations
        setTimeout(onComplete, 800);
      }, 700);
      return () => clearTimeout(delay);
    }
  }, [progress, logIndex, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="loading-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-navy-dark text-white select-none"
        >
          {/* Subtle background glow node */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-brand-gold/10 rounded-full blur-[100px]" />
          
          <div className="relative flex flex-col items-center max-w-md w-full px-6 text-center z-10">
            {/* Visual Pulsing Shield logo */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ 
                scale: [0.85, 1.03, 1], 
                opacity: 1, 
                filter: ["drop-shadow(0 0 10px rgba(250,190,21,0.2))", "drop-shadow(0 0 25px rgba(250,190,21,0.5))", "drop-shadow(0 0 15px rgba(250,190,21,0.3))"]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
              className="mb-8"
            >
              <Logo size="xl" iconOnly />
            </motion.div>

            {/* Title Display */}
            <h2 className="font-display font-bold tracking-widest text-[#FABE15] text-lg mb-1 select-none">
              F I X L Y &nbsp;
            </h2>
            <p className="font-mono text-xs text-gray-500 tracking-wider mb-8">
              INITIALIZING LEVEL-II CALIBRATIONS
            </p>

            {/* Loader Track & Fill */}
            <div className="w-full h-[3px] bg-slate-900 border border-slate-800/50 rounded-full overflow-hidden mb-4 relative" id="loader-bar-container">
              <motion.div
                className="h-full bg-gradient-to-r from-brand-gold via-brand-gold-bright to-brand-gold h-full rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>

            {/* Readouts */}
            <div className="flex w-full justify-between items-center font-mono text-[10px] text-gray-400 mb-6 px-1">
              <span className="text-gray-500 animate-pulse tracking-wider">
                {startupLogs[logIndex]}
              </span>
              <span className="text-brand-gold font-bold ml-2">
                {progress}%
              </span>
            </div>

            {/* Tech footprint */}
            <div className="mt-12 text-[10px] font-mono text-gray-600 tracking-widest">
              SECURE BUFFER SYSTEM // UTC 2026
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
