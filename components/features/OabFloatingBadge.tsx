import React from 'react';

const OabFloatingBadge: React.FC = () => {
  return (
    <div 
      className="fixed bottom-4 left-4 md:bottom-6 md:left-6 z-40 bg-brand-black/95 backdrop-blur-sm border border-brand-gold/20 shadow-xl shadow-black/50 rounded-lg px-4 py-2.5 flex flex-col items-center justify-center gap-0.5 select-none transition-transform duration-300 hover:border-brand-gold/40"
      aria-label="Inscrições na Ordem dos Advogados do Brasil"
      role="contentinfo"
    >
      <span className="text-[11px] md:text-xs font-medium text-brand-gold tracking-wider leading-tight font-sans">
        OAB/RO 5178
      </span>
      <span className="text-[11px] md:text-xs font-medium text-brand-gold tracking-wider leading-tight font-sans">
        OAB/PR 130.881
      </span>
    </div>
  );
};

export default OabFloatingBadge;