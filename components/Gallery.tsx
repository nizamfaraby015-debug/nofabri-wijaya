
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b", // Fixed broken link
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    "https://images.unsplash.com/photo-1505691723518-36a5ac3be353",
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d", // New Image 1
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4", // New Image 2
    "https://images.unsplash.com/photo-1566073771259-6a8506099945"  // New Image 3
  ];

  return (
    <section id="gallery" style={{ display: 'block', padding: '120px 8%', background: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: 'auto' }}>
        <h2 style={{ fontSize: '42px', marginBottom: '60px', fontFamily: "'Playfair Display', serif", color: '#2D2926' }}>Explore Our Spaces</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px' }}>
          {images.map((src, index) => (
            <div key={index} style={{ overflow: 'hidden', borderRadius: '20px' }}>
              <img 
                src={src} 
                alt={`Gallery Space ${index + 1}`} 
                style={{ 
                  width: '100%', 
                  height: '300px',
                  objectFit: 'cover',
                  display: 'block', 
                  borderRadius: '20px',
                  transition: 'transform 0.5s ease'
                }} 
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
