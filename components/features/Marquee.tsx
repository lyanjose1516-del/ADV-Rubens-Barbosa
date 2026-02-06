import React from 'react';

const Marquee: React.FC = () => {
  return (
    <div className="bg-brand-gold text-black py-3 overflow-hidden relative border-y border-brand-gold/20">
      <div className="animate-marquee whitespace-nowrap flex items-center">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="mx-4 text-sm font-bold tracking-widest uppercase flex items-center">
            ATENDIMENTO JURÍDICO EM TODO O BRASIL <span className="ml-8 text-black/50">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;