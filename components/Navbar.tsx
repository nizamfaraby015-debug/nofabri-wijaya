
import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // If it's an anchor on the same page, scroll. Otherwise let the browser navigate.
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      } else {
        // Not on home page, navigate back home first
        window.location.href = '/' + href;
      }
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="/" 
          onClick={() => window.location.href = '/'}
          className={`text-2xl font-serif tracking-widest transition-colors ${
            scrolled ? 'text-[#2D2926]' : 'text-white'
          }`}
        >
          HOTELVERSE
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className={`text-xs uppercase tracking-widest hover:text-gold transition-colors ${scrolled ? 'text-[#2D2926]' : 'text-white'}`}>{t.nav.home}</a>
          <a href="#rooms" onClick={(e) => handleLinkClick(e, '#rooms')} className={`text-xs uppercase tracking-widest hover:text-gold transition-colors ${scrolled ? 'text-[#2D2926]' : 'text-white'}`}>{t.nav.rooms}</a>
          <a href="#amenities" onClick={(e) => handleLinkClick(e, '#amenities')} className={`text-xs uppercase tracking-widest hover:text-gold transition-colors ${scrolled ? 'text-[#2D2926]' : 'text-white'}`}>{t.nav.amenities}</a>
          <a href="#gallery" onClick={(e) => handleLinkClick(e, '#gallery')} className={`text-xs uppercase tracking-widest hover:text-gold transition-colors ${scrolled ? 'text-[#2D2926]' : 'text-white'}`}>{t.nav.gallery}</a>
          <a href="#testimonials" onClick={(e) => handleLinkClick(e, '#testimonials')} className={`text-xs uppercase tracking-widest hover:text-gold transition-colors ${scrolled ? 'text-[#2D2926]' : 'text-white'}`}>{t.nav.testimonials}</a>
          
          <div className="flex items-center space-x-2 border-l border-gray-400/30 pl-6">
            <button 
              onClick={() => setLanguage('en')}
              className={`text-[10px] tracking-widest ${language === 'en' ? 'text-gold font-bold' : scrolled ? 'text-gray-400' : 'text-white/60'}`}
            >
              EN
            </button>
            <span className="text-gray-400/30 text-[10px]">|</span>
            <button 
              onClick={() => setLanguage('id')}
              className={`text-[10px] tracking-widest ${language === 'id' ? 'text-gold font-bold' : scrolled ? 'text-gray-400' : 'text-white/60'}`}
            >
              ID
            </button>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className={`px-6 py-2 border text-[10px] uppercase tracking-[0.2em] transition-all ${
              scrolled 
                ? 'border-gold text-gold hover:bg-gold hover:text-white' 
                : 'border-white text-white hover:bg-white hover:text-[#2D2926]'
            }`}
          >
            {t.nav.bookNow}
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center space-x-4 md:hidden">
          <button onClick={() => setLanguage(language === 'en' ? 'id' : 'en')} className={scrolled ? 'text-[#2D2926]' : 'text-white'}>
            <Globe className="w-5 h-5" />
          </button>
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
            {isOpen ? <X className={scrolled ? 'text-[#2D2926]' : 'text-white'} /> : <Menu className={scrolled ? 'text-[#2D2926]' : 'text-white'} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-white z-40 transition-transform duration-500 md:hidden flex flex-col items-center justify-center space-y-8 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="text-2xl font-serif uppercase tracking-widest text-[#2D2926]">{t.nav.home}</a>
        <a href="#rooms" onClick={(e) => handleLinkClick(e, '#rooms')} className="text-2xl font-serif uppercase tracking-widest text-[#2D2926]">{t.nav.rooms}</a>
        <a href="#amenities" onClick={(e) => handleLinkClick(e, '#amenities')} className="text-2xl font-serif uppercase tracking-widest text-[#2D2926]">{t.nav.amenities}</a>
        <a href="#gallery" onClick={(e) => handleLinkClick(e, '#gallery')} className="text-2xl font-serif uppercase tracking-widest text-[#2D2926]">{t.nav.gallery}</a>
        <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')} className="px-10 py-4 bg-gold text-white uppercase tracking-[0.2em] text-sm">{t.nav.bookNow}</a>
      </div>
    </nav>
  );
};

export default Navbar;
