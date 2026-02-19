
import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import BookingForm from './BookingForm';

const Contact: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">
            {t.contact.tag}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2D2926] mb-8">
            {t.contact.title}
          </h2>
          <BookingForm />
        </div>

        <div className="flex flex-col justify-center space-y-12">
          <div className="space-y-10">
            <div className="flex items-start">
              <div className="bg-white p-4 shadow-sm mr-6">
                <MapPin className="text-gold w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-xl text-[#2D2926] mb-2">{t.contact.location}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Jalan Raya Pantai Indah No. 88, <br />
                  Uluwatu, Bali 80361, Indonesia
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-white p-4 shadow-sm mr-6">
                <Phone className="text-gold w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-xl text-[#2D2926] mb-2">{t.contact.details}</h4>
                <p className="text-gray-500 text-sm">+62 361 555 0123</p>
                <p className="text-gray-500 text-sm">reservations@hotelverse.com</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-white p-4 shadow-sm mr-6">
                <Mail className="text-gold w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-xl text-[#2D2926] mb-2">{t.contact.inquiries}</h4>
                <p className="text-gray-500 text-sm">General: info@hotelverse.com</p>
                <p className="text-gray-500 text-sm">Events: events@hotelverse.com</p>
              </div>
            </div>
          </div>

          <div className="h-72 w-full shadow-lg rounded-sm overflow-hidden border border-gray-100 grayscale hover:grayscale-0 transition-all duration-700">
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126143.76865223011!2d115.08864756542969!3d-8.7391849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd2449275151523%3A0x671752b9576c95d8!2sUluwatu%2C%20Pecatu%2C%20South%20Kuta%2C%20Badung%20Regency%2C%20Bali!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" 
                className="w-full h-full border-0" 
                allowFullScreen={true} loading="lazy" 
                title="Google Maps"
              ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
