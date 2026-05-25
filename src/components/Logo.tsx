import React from 'react';

interface LogoProps {
  className?: string;
  showSlogan?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function Logo({ className = '', showSlogan = false, size = 'md' }: LogoProps) {
  // Size heights
  const iconHeights = {
    sm: 'h-8',
    md: 'h-12',
    lg: 'h-20',
    xl: 'h-28'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl',
    xl: 'text-6xl'
  };

  return (
    <div id="raze-logo" className={`flex flex-col items-center justify-center font-sans select-none ${className}`}>
      <div className="flex items-center gap-3">
        {/* Stylized R with Lightning Bolt in SVG */}
        <svg 
          className={`${iconHeights[size]} w-auto text-white fill-current overflow-visible`}
          viewBox="0 0 100 100" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main R Body with angular sports geometry */}
          <path 
            d="M50 25 C68 25, 78 28, 78 40 C78 50, 68 53, 50 53 L44 53 L62 76 L78 76 L57 48 L73 48 C88 48, 92 38, 92 25 C92 12, 80 8, 55 8 L24 8 L36 25 L50 25 Z" 
            fill="currentColor" 
          />
          {/* Lightning Bolt cutting through, overlapping dynamically */}
          <polygon 
            points="48,22 18,52 38,52 14,84 52,42 32,42" 
            fill="#E4FF00" 
            className="filter drop-shadow-[0_0_8px_rgba(228,255,0,0.6)] animate-pulse"
          />
        </svg>

        {/* Brand Text */}
        <div className="flex flex-col justify-center">
          <span className={`font-black tracking-widest italic text-white ${textSizes[size]} leading-none`}>
            RA<span className="text-[#E4FF00]">Z</span>E
          </span>
        </div>
      </div>

      {showSlogan && (
        <span className="text-[9px] sm:text-[10px] md:text-xs tracking-[0.25em] text-[#E4FF00] font-semibold uppercase mt-2 text-center">
          Roupas feitas para superar
        </span>
      )}
    </div>
  );
}
