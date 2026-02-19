
import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <h3 className="text-3xl font-serif tracking-[0.2em] mb-10 text-[#2D2926]">HOTELVERSE</h3>
        
        <div className="flex space-x-10 mb-12">
          <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Instagram className="w-5 h-5" /></a>
          <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Facebook className="w-5 h-5" /></a>
          <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Twitter className="w-5 h-5" /></a>
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-xs uppercase tracking-widest text-gray-400 mb-16">
          <a href="#home" onClick={(e) => { e.preventDefault(); document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-gold transition-colors">Home</a>
          <a href="#rooms" onClick={(e) => { e.preventDefault(); document.querySelector('#rooms')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-gold transition-colors">Rooms</a>
          <a href="#amenities" onClick={(e) => { e.preventDefault(); document.querySelector('#amenities')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-gold transition-colors">Amenities</a>
          <a href="#gallery" onClick={(e) => { e.preventDefault(); document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-gold transition-colors">Gallery</a>
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
        </div>

        <div className="text-center">
          <p className="text-gray-400 text-xs font-light tracking-wide">
            © {new Date().getFullYear()} HotelVerse Boutique Resort. All rights reserved. 
            <br />
            Designed for the extraordinary.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
