import React from 'react';

const AnimatedExcavatorIcon: React.FC = () => (
  <svg
    width="56"
    height="56"
    viewBox="0 0 64 64"
    xmlns="http://www.w3.org/2000/svg"
    className="text-amber-500"
    aria-hidden="true"
  >
    <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Tracks */}
      <rect x="4" y="48" width="56" height="10" rx="3"></rect>
      <circle cx="12" cy="53" r="2"></circle>
      <circle cx="20" cy="53" r="2"></circle>
      <circle cx="28" cy="53" r="2"></circle>
      <circle cx="36" cy="53" r="2"></circle>
      <circle cx="44" cy="53" r="2"></circle>
      <circle cx="52" cy="53" r="2"></circle>
      
      {/* Body */}
      <path d="M22 48 V 32 a 4 4 0 0 1 4 -4 h 22 a 4 4 0 0 1 4 4 v 16 Z"></path>
      {/* Cab */}
      <path d="M24 32 V 20 h 12 l 4 4 v 8 Z"></path>
      
      {/* Arm */}
      <g 
        className="excavator-arm" 
        style={{ transformOrigin: '48px 38px' }}
      >
        <path d="M48 38 L 20 18 L 12 28"></path>
         {/* Bucket */}
        <path 
          className="excavator-bucket"
          d="M12 28 C 6 24, 6 36, 12 34 Z"
          style={{ transformOrigin: '12px 28px' }}
          fill="currentColor"
        ></path>
      </g>
    </g>
  </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-slate-800/50 border-b border-slate-700/50 sticky top-0 z-10 backdrop-blur-sm">
      <div className="mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <AnimatedExcavatorIcon />
            <div className="ml-3">
                <h1 className="text-2xl font-bold text-slate-100 tracking-wider">
                  AUTONOMIA!
                </h1>
                <p className="text-xs italic text-slate-400 -mt-1">Autonomous Learner</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;