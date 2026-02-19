
import React, { useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 px-6 bg-[#2D2926] text-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">
            Guest Experiences
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Reflections of Luxury
          </h2>
          <div className="w-24 h-[1px] bg-gold mx-auto"></div>
        </div>

        <div className="relative min-h-[350px] flex items-center justify-center">
          {TESTIMONIALS.map((testimonial, idx) => (
            <div 
              key={testimonial.id}
              className={`absolute inset-0 flex flex-col items-center text-center transition-all duration-700 transform ${
                idx === activeIndex ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10 pointer-events-none'
              }`}
            >
              <Quote className="w-12 h-12 text-gold mb-8 opacity-40" />
              
              <div className="flex space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-xl md:text-2xl font-serif italic mb-10 leading-relaxed max-w-3xl">
                "{testimonial.text}"
              </p>

              <div>
                <h4 className="text-lg font-serif text-gold">{testimonial.name}</h4>
                <p className="text-white/50 text-xs uppercase tracking-widest mt-1">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center space-x-12 mt-12">
          <button 
            onClick={prev}
            className="p-2 border border-white/20 rounded-full hover:border-gold hover:text-gold transition-all"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="flex space-x-3">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === activeIndex ? 'bg-gold w-8' : 'bg-white/20'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>

          <button 
            onClick={next}
            className="p-2 border border-white/20 rounded-full hover:border-gold hover:text-gold transition-all"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
