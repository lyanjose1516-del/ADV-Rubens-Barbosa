import React from 'react';
import { Facebook, Instagram, MapPin, Mail, Phone, Youtube } from 'lucide-react';
import { COMPANY_NAME, CONTACT_EMAIL, YEAR, WHATSAPP_NUMBER, WHATSAPP_NUMBER_SECONDARY, SOCIAL_LINKS } from '../../constants';

interface FooterProps {
  onNavigate: (page: string) => void;
}

// Custom TikTok Icon since it's not always available in standard lucide-react builds or for specific styling control
const TikTokIcon = ({ size = 20, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-brand-black text-white pt-16 pb-8 border-t border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Col 1: Brand */}
          <div className="space-y-6">
            <img 
              src="https://nyltechsite.com.br/wp-content/uploads/2026/02/Camada-1.png" 
              alt={COMPANY_NAME} 
              className="h-32 w-auto object-contain" 
            />
            
            <p className="font-bold text-brand-gold text-sm uppercase tracking-wide">{COMPANY_NAME}</p>

            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Atendimento jurídico com ética, clareza e responsabilidade. Defendendo seus direitos em todo o território nacional.
            </p>
            <div className="flex gap-4 pt-4">
              <a 
                href={SOCIAL_LINKS.INSTAGRAM} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="bg-white/5 p-2 rounded-full hover:bg-brand-gold hover:text-black transition-all group"
              >
                <Instagram size={20} className="group-hover:text-black text-gray-400" />
              </a>
              <a 
                href={SOCIAL_LINKS.TIKTOK} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="bg-white/5 p-2 rounded-full hover:bg-brand-gold hover:text-black transition-all group"
              >
                <TikTokIcon size={20} className="group-hover:text-black text-gray-400" />
              </a>
              <a 
                href={SOCIAL_LINKS.YOUTUBE} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="bg-white/5 p-2 rounded-full hover:bg-brand-gold hover:text-black transition-all group"
              >
                <Youtube size={20} className="group-hover:text-black text-gray-400" />
              </a>
              <a 
                href={SOCIAL_LINKS.FACEBOOK} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="bg-white/5 p-2 rounded-full hover:bg-brand-gold hover:text-black transition-all group"
              >
                <Facebook size={20} className="group-hover:text-black text-gray-400" />
              </a>
            </div>
          </div>

          {/* Col 2: Contato */}
          <div className="space-y-4 md:pt-4">
            <h4 className="font-bold text-lg mb-2 text-brand-gold">Contato</h4>
            <div className="flex items-start gap-3 text-gray-400 text-sm">
              <MapPin className="shrink-0 mt-1 text-brand-gold" size={16} />
              <p>Rua Rosalvo Antônio Pereira n 128, Jardim Sol Nascente III, CEP 87.345-000, Campina da Lagoa, Paraná<br/>(Atendimento Presencial com Hora Marcada)</p>
            </div>
            <div className="flex items-center gap-3 text-gray-400 text-sm">
              <Mail className="shrink-0 text-brand-gold" size={16} />
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-brand-gold transition-colors">{CONTACT_EMAIL}</a>
            </div>
            
            <div className="flex flex-col gap-2 text-gray-400 text-sm">
               <div className="flex items-center gap-3">
                   <Phone className="shrink-0 text-brand-gold" size={16} />
                   <span className="font-medium text-brand-gold">WhatsApp:</span>
               </div>
               <div className="pl-7 flex flex-col gap-1">
                   <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="hover:text-brand-gold transition-colors block" target="_blank" rel="noopener noreferrer">(44) 9764-4248</a>
                   <a href={`https://wa.me/${WHATSAPP_NUMBER_SECONDARY}`} className="hover:text-brand-gold transition-colors block" target="_blank" rel="noopener noreferrer">(69) 9391-4842</a>
               </div>
            </div>
          </div>

          {/* Col 3: Links */}
          <div className="space-y-4 md:pt-4">
            <h4 className="font-bold text-lg mb-2 text-brand-gold">Institucional</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><button onClick={() => onNavigate('/')} className="hover:text-brand-gold transition-colors">Início</button></li>
              <li><button onClick={() => onNavigate('/politica-de-privacidade')} className="hover:text-brand-gold transition-colors">Política de Privacidade</button></li>
              <li><button onClick={() => onNavigate('/termos-de-uso')} className="hover:text-brand-gold transition-colors">Termos de Uso</button></li>
              <li><button onClick={() => onNavigate('/aviso-de-cookies')} className="hover:text-brand-gold transition-colors">Aviso de Cookies</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-xs text-gray-600">
          <p>{COMPANY_NAME} © {YEAR} – Todos os direitos reservados</p>
          <p className="mt-2 opacity-50">Desenvolvido por: NortTech Marketing</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;