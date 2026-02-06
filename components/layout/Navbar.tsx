import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, WHATSAPP_NUMBER } from '../../constants';
import Button from '../ui/Button';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsapp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank');
  };

  return (
    <nav className={`fixed w-full z-40 transition-all duration-500 ${scrolled ? 'bg-brand-black/95 backdrop-blur-md shadow-lg border-b border-brand-gold/10 py-4' : 'bg-transparent pt-6 pb-8 md:pt-8 md:pb-12'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          <a href="/" className="flex-shrink-0 flex items-center group relative z-50" aria-label="Ir para o início">
            <img 
              src="https://nyltechsite.com.br/wp-content/uploads/2026/02/Camada-1.png" 
              alt="ADV. Rubens Ferreira de Carvalho Barbosa" 
              className={`transition-all duration-500 w-auto object-contain ${
                scrolled 
                  ? 'h-12 md:h-16' 
                  : 'h-24 md:h-44'
              }`}
            />
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 pl-8">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.label} 
                href={link.href} 
                className="text-gray-300 hover:text-brand-gold transition-colors text-sm font-medium uppercase tracking-wider whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <div className="pl-4">
              <Button variant="whatsapp" size="sm" onClick={handleWhatsapp}>
                Agendar uma reunião
              </Button>
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center z-50">
            <button onClick={() => setIsOpen(!isOpen)} className="text-brand-gold p-2 hover:bg-white/5 rounded-lg transition-colors">
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-black border-t border-brand-gold/10 absolute w-full h-screen top-full left-0 animate-fade-in z-40">
          <div className="px-4 pt-8 pb-3 space-y-6 text-center">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.label} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-white text-lg font-medium hover:text-brand-gold py-2"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-8 px-4">
               <Button variant="whatsapp" fullWidth onClick={handleWhatsapp}>
                Agendar uma reunião
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;