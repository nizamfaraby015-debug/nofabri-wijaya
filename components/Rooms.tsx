
import React from 'react';
import { Check } from 'lucide-react';
import { ROOMS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const Rooms: React.FC = () => {
  const { t } = useLanguage();

  const handleViewDetails = (roomId: string) => {
    // Navigate to detail view via query param to simulate multipage
    window.location.search = `?room=${roomId}`;
  };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">
          {t.rooms.tag}
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-[#2D2926]">
          {t.rooms.title}
        </h2>
        <div className="w-24 h-[1px] bg-gold mx-auto mt-6"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {ROOMS.map((room) => (
          <div 
            key={room.id}
            className="group bg-white border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={room.image} 
                alt={room.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 right-4 bg-white/90 px-4 py-2">
                <p className="text-gold font-serif text-lg">${room.price}<span className="text-xs text-gray-500 italic ml-1">{t.rooms.night}</span></p>
              </div>
            </div>

            <div className="p-8 flex-grow flex flex-col">
              <h3 className="text-2xl font-serif mb-4 text-[#2D2926]">{room.name}</h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed flex-grow">
                {room.description}
              </p>
              
              <ul className="grid grid-cols-2 gap-y-3 mb-8">
                {room.features.slice(0, 4).map((feature) => (
                  <li key={feature} className="flex items-center text-[10px] uppercase tracking-wider text-gray-600">
                    <Check className="w-3 h-3 text-gold mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => handleViewDetails(room.id)}
                className="w-full py-3 border border-[#2D2926] text-[#2D2926] uppercase tracking-[0.2em] text-[10px] hover:bg-[#2D2926] hover:text-white transition-colors duration-300"
              >
                {t.rooms.viewDetails}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Rooms;
