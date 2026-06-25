/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function Logo({ className = '', iconOnly = false, size = 'md' }: LogoProps) {
  const sizes = {
    sm: { icon: 'h-6 w-6', text: 'text-lg' },
    md: { icon: 'h-8 w-8', text: 'text-2xl' },
    lg: { icon: 'h-12 w-12', text: 'text-4xl' },
    xl: { icon: 'h-20 w-20', text: 'text-6xl tracking-wider' }
  };

  const currentSize = sizes[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`} id="fixly-brand-logo">
      {/* Golden Shield SVG */}
      <svg 
        className={`${currentSize.icon} text-brand-gold drop-shadow-[0_0_15px_rgba(250,190,21,0.35)] shrink-0 transition-transform duration-300 hover:scale-105`} 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Shield Outer Path - mathematically smoothed curves matched to your uploaded logo */}
        <path 
          d="M50 11L76 19C80 20.2 83 23.5 83 28V48C83 69 66 84 50 90C34 84 17 69 17 48V28C17 23.5 20 20.2 24 19L50 11Z" 
          stroke="currentColor" 
          strokeWidth="8.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          fill="rgba(2, 6, 23, 0.65)"
        />
        {/* Golden Checkmark Inside - thick rounded bounds matching image */}
        <path 
          d="M34 51L45 61L66 39" 
          stroke="currentColor" 
          strokeWidth="11" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
      </svg>
      
      {!iconOnly && (
        <span className={`${currentSize.text} font-sans font-bold tracking-[0.15em] text-brand-gold text-glow uppercase leading-none`}>
          FIXLY
        </span>
      )}
    </div>
  );
}
