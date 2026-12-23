import React from 'react';

const PageKicker = ({ className = 'mb-6' }: { className?: string }) => (
  <p className={`font-mono text-brand-darkGreen text-xs md:text-sm tracking-[0.1em] flex items-center gap-3 ${className}`}>
    <span className="status-dot inline-block w-2 h-2 rounded-full bg-brand-green text-brand-green"></span>
    ABEL PRASAD // AI ENGINEER
  </p>
);

export default PageKicker;
