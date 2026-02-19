
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10000ms] hover:scale-110"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000')" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl animate-fade-in">
        <span className="inline-block text-white uppercase tracking-[0.4em] text-xs mb-6 opacity-90">
          {t.hero.tag}
        </span>
        <h1 className="text-5xl md:text-8xl text-white font-serif mb-8 leading-tight">
          {t.hero.title}
        </h1>
        <p className="text-white/80 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto leading-relaxed">
          {t.hero.sub}
        </p>
        <button 
          onClick={scrollToContact}
          className="px-10 py-4 border border-white text-white uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-[#2D2926] transition-all duration-500"
        >
          {t.hero.cta}
        </button>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-[1px] h-16 bg-white/40 relative after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-white after:rounded-full"></div>
      </div>
    </div>
  );
};

export default Hero;
