
import React, { useState, useEffect } from 'react';
import { Send, Calendar, Users, Home } from 'lucide-react';
import { ROOMS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const BookingForm: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomId: ROOMS[0].id
  });
  const [nights, setNights] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [status, setStatus] = useState<null | 'success'>(null);

  useEffect(() => {
    if (formData.checkIn && formData.checkOut) {
      const start = new Date(formData.checkIn);
      const end = new Date(formData.checkOut);
      const diffTime = end.getTime() - start.getTime();
      const diffDays = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
      setNights(diffDays);

      const selectedRoom = ROOMS.find(r => r.id === formData.roomId);
      if (selectedRoom) {
        setTotalPrice(diffDays * selectedRoom.price);
      }
    } else {
      setNights(0);
      setTotalPrice(0);
    }
  }, [formData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <div className="bg-white p-8 md:p-12 shadow-2xl border border-gray-50 relative">
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Home className="w-24 h-24" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Full Name</label>
            <input 
              type="text" required
              className="w-full bg-gray-50 border-b border-gray-200 p-4 outline-none focus:border-gold transition-colors font-light"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Email Address</label>
            <input 
              type="email" required
              className="w-full bg-gray-50 border-b border-gray-200 p-4 outline-none focus:border-gold transition-colors font-light"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">{t.booking.checkIn}</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
              <input 
                type="date" required
                className="w-full bg-gray-50 border-b border-gray-200 p-4 pl-12 outline-none focus:border-gold transition-colors font-light"
                value={formData.checkIn}
                onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">{t.booking.checkOut}</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
              <input 
                type="date" required
                className="w-full bg-gray-50 border-b border-gray-200 p-4 pl-12 outline-none focus:border-gold transition-colors font-light"
                value={formData.checkOut}
                onChange={(e) => setFormData({...formData, checkOut: e.target.value})}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">{t.booking.guests}</label>
            <div className="relative">
              <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
              <select 
                className="w-full bg-gray-50 border-b border-gray-200 p-4 pl-12 outline-none focus:border-gold transition-colors font-light appearance-none"
                value={formData.guests}
                onChange={(e) => setFormData({...formData, guests: e.target.value})}
              >
                {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} {t.booking.guests}</option>)}
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">{t.booking.roomType}</label>
            <div className="relative">
              <Home className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
              <select 
                className="w-full bg-gray-50 border-b border-gray-200 p-4 pl-12 outline-none focus:border-gold transition-colors font-light appearance-none"
                value={formData.roomId}
                onChange={(e) => setFormData({...formData, roomId: e.target.value})}
              >
                {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Dynamic Calculation View */}
        {nights > 0 && (
          <div className="p-6 bg-beige-soft border-l-4 border-gold animate-fade-in flex justify-between items-center">
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">{t.booking.nights}: <span className="text-[#2D2926]">{nights}</span></p>
              <h3 className="text-xl font-serif text-gold mt-1">{t.booking.total}</h3>
            </div>
            <div className="text-right">
              <p className="text-2xl font-serif text-[#2D2926]">${totalPrice.toLocaleString()}</p>
            </div>
          </div>
        )}

        <button 
          type="submit"
          className="w-full py-5 bg-[#2D2926] text-white uppercase tracking-[0.3em] text-xs font-bold hover:bg-gold transition-all duration-500 flex items-center justify-center shadow-lg"
        >
          {status === 'success' ? t.booking.success : (
            <>
              <Send className="w-4 h-4 mr-2" />
              {t.booking.submit}
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
