
import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Coffee, Wind, Tv, Wifi, Bath, Waves } from 'lucide-react';
import { ROOMS } from '../constants';
import { Room } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface RoomDetailViewProps {
  roomId: string;
}

const RoomDetailView: React.FC<RoomDetailViewProps> = ({ roomId }) => {
  const { t } = useLanguage();
  const [room, setRoom] = useState<Room | null>(null);
  const [activeImg, setActiveImg] = useState('');

  useEffect(() => {
    const found = ROOMS.find(r => r.id === roomId);
    if (found) {
      setRoom(found);
      setActiveImg(found.image);
    }
    window.scrollTo(0, 0);
  }, [roomId]);

  if (!room) {
    return (
      <div className="h-screen flex items-center justify-center text-center">
        <div>
          <h1 className="text-4xl font-serif mb-4">Room Not Found</h1>
          <button onClick={() => window.location.search = ''} className="text-gold underline">Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen animate-fade-in">
      {/* Header Info */}
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <button 
            onClick={() => window.location.search = ''}
            className="flex items-center text-xs uppercase tracking-[0.2em] text-gray-400 hover:text-gold transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Rooms
          </button>
          <h1 className="text-5xl md:text-7xl font-serif text-[#2D2926] mb-2">{room.name}</h1>
          <p className="text-gold text-lg tracking-widest uppercase italic">Starting at ${room.price} {t.rooms.night}</p>
        </div>
        <button 
          onClick={() => {
            const el = document.getElementById('room-booking');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="px-10 py-4 bg-gold text-white uppercase tracking-[0.2em] text-xs hover:bg-[#2D2926] transition-all"
        >
          Check Availability
        </button>
      </div>

      {/* Gallery Showcase */}
      <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-4 mb-24">
        <div className="lg:col-span-3 h-[600px] overflow-hidden">
          <img 
            src={activeImg} 
            alt={room.name} 
            className="w-full h-full object-cover transition-all duration-700 hover:scale-105" 
          />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 overflow-y-auto no-scrollbar lg:max-h-[600px]">
          {room.interiorImages.map((img, i) => (
            <div 
              key={i} 
              className={`h-36 cursor-pointer border-2 transition-all ${activeImg === img ? 'border-gold' : 'border-transparent opacity-60 hover:opacity-100'}`}
              onClick={() => setActiveImg(img)}
            >
              <img src={img} alt={`Interior ${i}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Details Grid */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-20 mb-24">
        <div className="lg:col-span-2 space-y-12">
          <div>
            <h2 className="text-3xl font-serif mb-6 text-[#2D2926]">Room Overview</h2>
            <p className="text-gray-500 text-lg leading-relaxed font-light">
              {room.description} Experience ultimate luxury in our {room.name}. Every corner of this room is designed to provide you with the most comfortable and memorable stay possible. From high-thread count linens to panoramic views, your comfort is our priority.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-serif mb-8 text-[#2D2926]">Core Amenities</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="flex flex-col items-center text-center">
                <Wind className="w-8 h-8 text-gold mb-3" />
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Air Con</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <Wifi className="w-8 h-8 text-gold mb-3" />
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Fast WiFi</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <Tv className="w-8 h-8 text-gold mb-3" />
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Smart TV</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <Bath className="w-8 h-8 text-gold mb-3" />
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Ensuite</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <Coffee className="w-8 h-8 text-gold mb-3" />
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Nespresso</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <Waves className="w-8 h-8 text-gold mb-3" />
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Beach Towels</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 border border-gray-100 shadow-xl h-fit sticky top-32">
          <h3 className="text-2xl font-serif mb-8 text-[#2D2926]">Features</h3>
          <ul className="space-y-4 mb-10">
            {room.features.map(f => (
              <li key={f} className="flex items-center text-sm text-gray-600 border-b border-gray-50 pb-4">
                <Check className="w-4 h-4 text-gold mr-3" /> {f}
              </li>
            ))}
          </ul>
          <div id="room-booking" className="space-y-4">
             <div className="flex justify-between items-end mb-4">
                <span className="text-gray-400 text-xs uppercase tracking-widest">Pricing</span>
                <span className="text-3xl font-serif text-[#2D2926]">${room.price}</span>
             </div>
             <button 
                onClick={() => window.location.href='/#contact'}
                className="w-full py-4 bg-[#2D2926] text-white uppercase tracking-[0.2em] text-xs font-bold hover:bg-gold transition-all"
             >
                Book Now
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetailView;
