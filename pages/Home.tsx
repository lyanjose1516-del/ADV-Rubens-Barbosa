import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { CheckCircle2, Star, ShieldCheck, PlayCircle, Scale, AlertTriangle, Clock, FileWarning, Info } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/features/WhatsAppButton';
import Marquee from '../components/features/Marquee';
import ContactForm from '../components/features/ContactForm';
import Button from '../components/ui/Button';
import AnimateOnScroll from '../components/ui/AnimateOnScroll';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import { SERVICES, BENEFITS, FAQS, TESTIMONIALS, WHATSAPP_NUMBER } from '../constants';

interface HomeProps {
  onNavigate: (page: string) => void;
}

// Internal component for the shuffling list to encapsulate complex logic
const ShufflingBenefitsList: React.FC = () => {
  const [orderedItems, setOrderedItems] = useState(BENEFITS);
  const listRef = useRef<HTMLUListElement>(null);
  const prevRects = useRef<Map<string, number>>(new Map());
  const [enableAnimations, setEnableAnimations] = useState(true);

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setEnableAnimations(!mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setEnableAnimations(!e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Timer to shuffle items
  useEffect(() => {
    if (!enableAnimations) return;

    const interval = setInterval(() => {
      setOrderedItems(prev => {
        const newOrder = [...prev];
        const last = newOrder.pop();
        if (last) newOrder.unshift(last);
        return newOrder;
      });
    }, 5000); // 5 seconds interval

    return () => clearInterval(interval);
  }, [enableAnimations]);

  // FLIP Animation Logic
  useLayoutEffect(() => {
    if (!enableAnimations || !listRef.current) return;

    const parent = listRef.current;
    const children = Array.from(parent.children) as HTMLElement[];
    const newRects = new Map<string, number>();

    children.forEach(child => {
      const key = child.dataset.key;
      if (key) newRects.set(key, child.getBoundingClientRect().top);
    });

    children.forEach(child => {
      const key = child.dataset.key;
      if (key) {
        const prevTop = prevRects.current.get(key);
        const newTop = newRects.get(key);

        if (prevTop !== undefined && newTop !== undefined) {
          const deltaY = prevTop - newTop;
          if (deltaY !== 0) {
            child.style.transform = `translateY(${deltaY}px)`;
            child.style.transition = 'none';
            requestAnimationFrame(() => {
              child.style.transition = 'transform 600ms cubic-bezier(0.4, 0, 0.2, 1)';
              child.style.transform = '';
            });
          }
        }
      }
    });
    prevRects.current = newRects;
  }, [orderedItems, enableAnimations]);

  useLayoutEffect(() => {
    if (!listRef.current) return;
    (Array.from(listRef.current.children) as HTMLElement[]).forEach(child => {
      const key = child.dataset.key;
      if (key) prevRects.current.set(key, child.getBoundingClientRect().top);
    });
  }, []);

  return (
    <ul ref={listRef} className="space-y-4">
      {orderedItems.map((benefit) => (
        <li 
          key={benefit} 
          data-key={benefit}
          className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors bg-white shadow-sm border border-transparent hover:border-brand-gold/20"
        >
          <div className="bg-brand-gold/10 p-2 rounded-full text-brand-gold shrink-0">
            <CheckCircle2 size={24} />
          </div>
          <span className="text-lg text-gray-700 font-medium">{benefit}</span>
        </li>
      ))}
    </ul>
  );
};

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  
  const handleScrollToContact = () => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWhatsapp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank');
  };

  const handleServiceClick = (index: number) => {
    setActiveServiceIndex(index);
    if (window.innerWidth < 768) {
      const contentEl = document.getElementById('service-content-display');
      if (contentEl) {
        setTimeout(() => {
          contentEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
      }
    }
  };

  return (
    <div className="font-sans text-gray-900 bg-white">
      <Navbar />
      
      {/* 1. HERO SECTION */}
      <section id="hero" className="relative min-h-[90vh] flex items-center pt-32 md:pt-48 pb-12 overflow-hidden bg-brand-black">
        {/* Background Overlay Effect */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/95 to-brand-dark/80 z-10"></div>
          {/* Placeholder for Premium Office Image */}
          <img src="https://picsum.photos/id/1031/1920/1080" alt="Escritório de Advocacia" className="w-full h-full object-cover opacity-30 grayscale" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Text Content */}
            <div className="space-y-8">
              
              <AnimateOnScroll animation="fade-up" delay={200}>
                {/* Max-width constrained to force ~3 lines on desktop */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-[1.15] max-w-2xl">
                  Defendendo seus direitos com <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-brand-gold-light">ética, prudência e compromisso</span>
                </h1>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fade-up" delay={300}>
                <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
                  Atuação jurídica e administrativa com comunicação clara, empatia e total transparência. Um escritório virtual 24 horas pronto para orientar e proteger você em qualquer lugar do Brasil.
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fade-up" delay={400} className="flex flex-col sm:flex-row gap-4">
                <Button variant="whatsapp" size="lg" onClick={handleWhatsapp}>
                  Agendar uma reunião
                </Button>
                <Button variant="outline" size="lg" className="border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-black" onClick={handleScrollToContact}>
                  Conhecer serviços
                </Button>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fade-up" delay={500} className="pt-4 flex items-center gap-4 text-white/40 text-sm">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-black bg-gray-800 overflow-hidden grayscale">
                      <img src={`https://picsum.photos/100?random=${i}`} alt="Client" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <p>+ 500 atendimentos realizados com excelência</p>
              </AnimateOnScroll>
            </div>

            {/* Visual/Form Element */}
            <AnimateOnScroll animation="fade-in" delay={600} className="hidden lg:block relative">
              <div className="absolute -inset-4 bg-brand-gold/10 rounded-full blur-3xl opacity-20"></div>
               <img 
                src="https://picsum.photos/id/1055/600/700" 
                alt="ADV. Rubens Ferreira de Carvalho Barbosa" 
                className="relative rounded-2xl shadow-2xl border border-white/5 object-cover h-[600px] w-full grayscale contrast-125"
              />
              {/* Added animate-float for floating effect */}
              <div className="absolute bottom-8 left-8 right-8 bg-brand-black/95 backdrop-blur-md p-6 rounded-xl shadow-lg motion-safe:animate-float border border-brand-gold/20">
                <div className="flex items-center gap-4">
                  <div className="bg-brand-gold/10 p-3 rounded-full">
                    <ShieldCheck className="text-brand-gold" size={32} />
                  </div>
                  <div>
                    <p className="text-brand-gold font-bold text-lg">Proteção Jurídica</p>
                    <p className="text-gray-400 text-sm">Segurança para você e sua empresa</p>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

          </div>
        </div>
      </section>

      <Marquee />

      {/* 2. PAIN (PAS Framework) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left Column: Copy & CTA */}
            <div className="text-left">
              <AnimateOnScroll animation="fade-up">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-black mb-6 leading-tight">
                  Quando um problema jurídico surge, a falta de orientação pode custar caro
                </h2>
                <div className="w-24 h-1 bg-brand-gold mb-8"></div>
              </AnimateOnScroll>
              
              <AnimateOnScroll animation="fade-up" delay={200}>
                <div className="text-lg text-gray-600 leading-relaxed space-y-6 mb-10">
                  <p>
                    Problemas jurídicos e administrativos geram <strong className="text-black underline decoration-brand-gold decoration-2 underline-offset-2">insegurança</strong>, <strong className="text-black underline decoration-brand-gold decoration-2 underline-offset-2">medo</strong> e decisões precipitadas.
                  </p>
                  <p>
                    Muitas pessoas só percebem o impacto quando já enfrentam <strong className="text-brand-black">prejuízos financeiros</strong>, <strong className="text-brand-black">desgaste emocional</strong> ou <strong className="text-brand-black">complicações legais difíceis de reverter</strong>.
                  </p>
                  <p className="font-medium text-gray-800 border-l-4 border-brand-gold pl-4 bg-gray-50 py-2 pr-2 rounded-r-lg">
                    A verdade é simples: sem orientação adequada, até uma pequena decisão pode se transformar em um grande problema.
                  </p>
                </div>
                
                <div className="flex flex-col sm:items-start items-center gap-3">
                  <Button variant="secondary" size="lg" onClick={handleWhatsapp}>
                    Agendar uma reunião
                  </Button>
                  <p className="text-xs text-gray-500 font-medium tracking-wide flex items-center gap-2">
                    <ShieldCheck size={14} className="text-brand-gold" /> Atendimento confidencial e sem compromisso inicial.
                  </p>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Right Column: Visual Pain List */}
            <AnimateOnScroll animation="fade-left" delay={300} className="w-full">
              <div className="bg-brand-black p-8 rounded-2xl shadow-xl border border-brand-gold/10 relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
                <div className="absolute top-0 right-0 w-40 h-40 bg-brand-gold/5 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>

                <h3 className="text-xl font-bold text-brand-gold mb-8 relative z-10">
                  Riscos de não buscar ajuda especializada:
                </h3>

                <ul className="space-y-6 relative z-10">
                  <li className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-transparent hover:border-red-900/50 hover:bg-red-900/10 transition-colors">
                    <div className="bg-white/10 p-3 rounded-full text-red-400 shadow-sm shrink-0">
                      <AlertTriangle size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">Prejuízos financeiros inesperados</h4>
                      <p className="text-sm text-gray-400 mt-1">Multas, perdas patrimoniais e custos que poderiam ser evitados.</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-transparent hover:border-red-900/50 hover:bg-red-900/10 transition-colors">
                    <div className="bg-white/10 p-3 rounded-full text-red-400 shadow-sm shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">Desgaste emocional e decisões precipitadas</h4>
                      <p className="text-sm text-gray-400 mt-1">O estresse da incerteza afeta sua vida pessoal e profissional.</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-transparent hover:border-red-900/50 hover:bg-red-900/10 transition-colors">
                    <div className="bg-white/10 p-3 rounded-full text-red-400 shadow-sm shrink-0">
                      <FileWarning size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">Complicações legais difíceis de reverter</h4>
                      <p className="text-sm text-gray-400 mt-1">Erros processuais ou administrativos permanentes.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </AnimateOnScroll>
            
          </div>
        </div>
      </section>

      {/* 3. SOLUTION / SERVICES (Tabbed Interface) */}
      <section id="solucoes" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-black mb-4">
              Soluções jurídicas e administrativas com foco em segurança e resultado
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Atuamos de forma estratégica, ética e responsável, oferecendo suporte completo para pessoas físicas e jurídicas.
            </p>
          </div>

          {/* Service Cards Grid (Clickable Tabs) */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, index) => {
              const isActive = index === activeServiceIndex;
              return (
                <AnimateOnScroll key={index} animation="fade-up" delay={index * 50}>
                  <div
                    role="button"
                    aria-pressed={isActive}
                    tabIndex={0}
                    onClick={() => handleServiceClick(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleServiceClick(index);
                      }
                    }}
                    className={`group p-6 rounded-2xl border transition-all duration-300 text-center h-full flex flex-col items-center justify-center gap-4 cursor-pointer outline-none focus:ring-2 focus:ring-brand-gold focus:ring-offset-2
                      ${isActive 
                        ? 'bg-brand-black border-brand-gold shadow-xl shadow-brand-gold/10 scale-105' 
                        : 'bg-white border-gray-100 hover:bg-white hover:shadow-lg hover:border-brand-gold/50'
                      }`}
                  >
                    <div className={`p-4 rounded-full transition-colors ${isActive ? 'bg-brand-gold text-black' : 'bg-gray-100 text-gray-500 group-hover:bg-brand-gold group-hover:text-black'}`}>
                      <service.icon size={28} />
                    </div>
                    <h3 className={`font-semibold transition-colors ${isActive ? 'text-brand-gold' : 'text-gray-900 group-hover:text-black'}`}>
                      {service.title}
                    </h3>
                  </div>
                </AnimateOnScroll>
              );
            })}
          </div>

          {/* Dynamic Content Display */}
          <div id="service-content-display" className="mt-12">
            <AnimateOnScroll animation="fade-in">
              <div 
                key={activeServiceIndex} // Force re-render animation when service changes
                className="bg-white rounded-2xl border border-gray-100 p-8 md:p-12 shadow-lg flex flex-col md:flex-row items-start gap-8 animate-fade-in"
              >
                <div className="bg-brand-black p-4 rounded-xl text-brand-gold shrink-0 hidden md:block shadow-lg border border-brand-gold/20">
                  {React.createElement(SERVICES[activeServiceIndex].icon, { size: 40 })}
                </div>
                <div className="space-y-4 max-w-3xl">
                  <div className="flex items-center gap-3 md:hidden text-brand-gold">
                     {React.createElement(SERVICES[activeServiceIndex].icon, { size: 24 })}
                     <span className="font-bold text-sm tracking-wide uppercase">Serviço Selecionado</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-brand-black">
                    {SERVICES[activeServiceIndex].title}
                  </h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {SERVICES[activeServiceIndex].description}
                  </p>
                  <div className="pt-4">
                     <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-black bg-brand-gold/20 px-3 py-1.5 rounded-full border border-brand-gold/30">
                       <CheckCircle2 size={16} className="text-brand-gold" /> Atuação Ética e Profissional
                     </span>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>

          <div className="mt-12 text-center">
            <Button variant="primary" onClick={handleWhatsapp}>
              Agendar uma reunião
            </Button>
          </div>
        </div>
      </section>

      {/* 4. PROOF / AUTHORITY */}
      <section className="py-24 bg-brand-black text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5">
           <Scale size={400} className="text-brand-gold" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <AnimateOnScroll animation="fade-right">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                Compromisso com ética, verdade e responsabilidade jurídica
              </h2>
              <div className="space-y-6 text-gray-400 text-lg">
                <p>
                  A atuação do ADV. Rubens Ferreira de Carvalho Barbosa é pautada por princípios sólidos como ética, transparência e compromisso real com cada cliente. 
                </p>
                <p>
                  O atendimento é individualizado, estratégico e sempre focado na segurança jurídica e administrativa de quem confia no seu trabalho.
                </p>
                <ul className="grid grid-cols-2 gap-4 mt-8">
                  {['Ética', 'Transparência', 'Compromisso', 'Prudência'].map((val, index) => (
                    <li 
                      key={val} 
                      className="flex items-center gap-2 motion-safe:animate-float"
                      style={{ animationDelay: `${index * 1.5}s` }}
                    >
                      <CheckCircle2 className="text-brand-gold" size={20} />
                      <span className="font-medium text-gray-200">{val}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-left">
              <div className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-brand-gold/10">
                <div className="flex items-center gap-4 mb-8">
                   <AnimatedCounter 
                      end={98} 
                      suffix="%" 
                      className="text-4xl font-bold text-brand-gold" 
                   />
                   <div className="text-sm text-gray-400">Taxa de satisfação<br/>dos clientes atendidos</div>
                </div>
                <div className="space-y-6">
                  {TESTIMONIALS.map((t, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 bg-black/40 rounded-xl border border-white/5">
                      <div className="w-12 h-12 rounded-full bg-gray-800 flex-shrink-0 overflow-hidden grayscale">
                         <img src={`https://picsum.photos/100?random=${20+i}`} className="w-full h-full object-cover" alt="User" />
                      </div>
                      <div>
                        <div className="flex text-brand-gold mb-1">
                          {[...Array(5)].map((_, j) => <Star key={j} size={12} fill="currentColor" />)}
                        </div>
                        <p className="text-sm italic text-gray-300">"Excelente atendimento, resolveu meu problema com muita clareza."</p>
                        <p className="text-xs font-bold mt-2 text-brand-gold">{t.name} - {t.context}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* 5. BENEFITS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
             <div className="order-2 md:order-1">
                <AnimateOnScroll animation="fade-right">
                   <img 
                      src="https://picsum.photos/id/1025/600/600" 
                      alt="Consultoria" 
                      className="rounded-2xl shadow-2xl motion-safe:animate-float-premium grayscale hover:grayscale-0 transition-all duration-700" 
                   />
                </AnimateOnScroll>
             </div>
             <div className="order-1 md:order-2">
                <AnimateOnScroll animation="fade-left">
                  {/* Visual Hierarchy Adjustment */}
                  <div className="mb-10">
                    <span className="block text-brand-gold text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-3">
                      Advocacia
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-brand-black leading-[1.15] mb-6">
                      ADV. Rubens Ferreira de Carvalho Barbosa
                    </h2>
                    <p className="text-lg md:text-xl text-gray-500 font-serif italic border-l-4 border-brand-gold pl-6">
                      Escudo dos direitos, voz da justiça, coragem e ética em defesa da dignidade.
                    </p>
                  </div>
                  
                  <ShufflingBenefitsList />
                  
                  <div className="mt-10">
                    <Button variant="secondary" size="lg" onClick={handleScrollToContact}>
                      Agendar uma reunião
                    </Button>
                  </div>
                </AnimateOnScroll>
             </div>
          </div>
        </div>
      </section>

      {/* 6. STORYTELLING */}
      <section id="sobre" className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll animation="fade-up">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-black mb-8">
              Uma advocacia construída para ouvir você, orientar com clareza e proteger seus direitos
            </h2>
            <div className="text-lg text-gray-600 leading-relaxed space-y-6">
              <p>
                A advocacia nasce da necessidade de dar voz e segurança às pessoas em momentos decisivos. Mais do que protocolos e processos, os clientes buscam alguém que compreenda suas dúvidas, traduza o juridiquês e caminhe ao lado em cada escolha.
              </p>
              <p>
                É assim que o ADV. Rubens Ferreira de Carvalho Barbosa atua: Escudo dos direitos, voz da justiça, coragem e ética em defesa da dignidade.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               {[
                 'Ética inegociável', 
                 'Transparência em cada passo', 
                 'Compromisso com o seu caso', 
                 'Prudência e responsabilidade jurídica'
               ].map((val, index) => (
                 <div 
                   key={val} 
                   className="bg-white py-4 px-4 rounded-xl shadow-sm font-semibold text-brand-black border border-gray-100 motion-safe:animate-pulse-slow flex items-center justify-center h-full hover:border-brand-gold/30 transition-colors"
                   style={{ animationDelay: `${index * 0.5}s` }}
                 >
                   {val}
                 </div>
               ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* 7. OFFER / FORM */}
      <section id="contact" className="py-24 bg-brand-black relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            <div className="text-white space-y-8 sticky top-32">
              <h2 className="text-4xl md:text-5xl font-serif font-bold">
                Proteja seus direitos com orientação jurídica segura
              </h2>
              <p className="text-xl text-gray-400">
                Entre em contato agora e receba atendimento profissional, ético e confidencial. Não espere o problema aumentar.
              </p>
              <div className="space-y-6 pt-8 border-t border-brand-gold/10">
                <div className="flex items-center gap-4">
                  <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold">
                    <ShieldCheck size={32} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-brand-gold">Análise de Risco</h4>
                    <p className="text-gray-400">Avaliamos seu caso com prudência e estratégia.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold">
                    <Star size={32} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-brand-gold">Excelência no Atendimento</h4>
                    <p className="text-gray-400">Suporte completo do início ao fim.</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-black mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-gray-600">
              Tire suas dúvidas sobre nosso atendimento
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <AnimateOnScroll key={index} animation="fade-up" delay={index * 50}>
                <details className="group bg-gray-50 rounded-xl p-6 [&_summary::-webkit-details-marker]:hidden cursor-pointer border border-transparent hover:border-brand-gold/30 transition-all shadow-sm">
                  <summary className="flex items-center justify-between gap-1.5 font-medium text-gray-900 text-lg group-hover:text-brand-black">
                    {faq.question}
                    <span className="relative size-5 shrink-0">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="absolute inset-0 size-5 opacity-100 group-open:opacity-0 transition-opacity text-gray-400"
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="absolute inset-0 size-5 opacity-0 group-open:opacity-100 transition-opacity text-brand-gold"
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-4 leading-relaxed text-gray-700">
                    {faq.answer}
                  </p>
                </details>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default Home;