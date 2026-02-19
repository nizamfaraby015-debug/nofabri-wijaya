
import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import RoomDetailView from './components/RoomDetailView';
import WhatsAppButton from './components/WhatsAppButton';

const AppContent: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);

  useEffect(() => {
    // Basic dynamic routing logic using query params
    const params = new URLSearchParams(window.location.search);
    const room = params.get('room');
    setActiveRoomId(room);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-beige-soft overflow-x-hidden">
      <Navbar scrolled={scrolled} />
      
      {activeRoomId ? (
        <RoomDetailView roomId={activeRoomId} />
      ) : (
        <main>
          <section id="home">
            <Hero />
          </section>
          
          <section id="rooms">
            <Rooms />
          </section>
          
          <section id="testimonials">
            <Testimonials />
          </section>
          
          <section id="contact">
            <Contact />
          </section>

          {/* Amenities and Gallery appended before footer */}
          <Amenities />
          <Gallery />
        </main>
      )}
      
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
