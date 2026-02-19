
import React from 'react';

const Amenities: React.FC = () => {
  return (
    <section id="amenities" style={{ display: 'block', padding: '120px 8%', background: '#f9f9f9' }}>
      <div style={{ maxWidth: '1200px', margin: 'auto' }}>
        <h5 style={{ letterSpacing: '4px', color: '#b58e53', marginBottom: '10px', fontSize: '12px', fontWeight: 'bold' }}>LUXURY REFINED</h5>
        <h2 style={{ fontSize: '48px', marginBottom: '60px', fontFamily: "'Playfair Display', serif", color: '#2D2926' }}>World-Class Amenities</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
          
          <div style={{ background: 'white', padding: '40px', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', transition: 'transform 0.3s ease' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '24px', marginBottom: '15px' }}>Infinity Pool</h3>
            <p style={{ color: '#666', lineHeight: '1.6', fontSize: '14px' }}>Temperature-controlled pool blending seamlessly with the horizon.</p>
          </div>

          <div style={{ background: 'white', padding: '40px', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', transition: 'transform 0.3s ease' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '24px', marginBottom: '15px' }}>Spa & Wellness</h3>
            <p style={{ color: '#666', lineHeight: '1.6', fontSize: '14px' }}>Holistic treatments and rejuvenation therapies in tranquil setting.</p>
          </div>

          <div style={{ background: 'white', padding: '40px', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', transition: 'transform 0.3s ease' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '24px', marginBottom: '15px' }}>Fine Dining</h3>
            <p style={{ color: '#666', lineHeight: '1.6', fontSize: '14px' }}>Exquisite culinary experiences with organic local ingredients.</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Amenities;
