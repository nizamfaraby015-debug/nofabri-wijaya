
import React from 'react';
import { 
  Waves, 
  Sparkles, 
  UtensilsCrossed, 
  PlaneTakeoff, 
  Wifi, 
  UserRoundCheck 
} from 'lucide-react';
import { Room, Amenity, GalleryImage, Testimonial } from './types';

export const ROOMS: Room[] = [
  {
    id: 'deluxe',
    name: 'Deluxe Garden View',
    description: 'A serene sanctuary overlooking our lush tropical gardens, featuring locally sourced teak furnishings and a private terrace.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1200',
    interiorImages: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=1200'
    ],
    features: ['King Size Bed', 'Air Conditioning', 'Smart TV', 'Free WiFi', 'Private Bathroom', 'Garden Terrace']
  },
  {
    id: 'executive',
    name: 'Executive Ocean Suite',
    description: 'Elevated luxury with panoramic ocean vistas, a spacious living area, and premium amenities designed for the discerning traveler.',
    price: 750,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200',
    interiorImages: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200'
    ],
    features: ['King Size Bed', 'Ocean View', 'Living Area', 'Smart TV', 'Soaking Tub', 'Balcony']
  },
  {
    id: 'villa',
    name: 'Royal Family Villa',
    description: 'The ultimate retreat for families, featuring three bedrooms, a private infinity pool, and dedicated butler service.',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200',
    interiorImages: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=1200'
    ],
    features: ['3 Bedrooms', 'Private Pool', 'Kitchenette', 'Personal Butler', 'Luxury Bathrooms', 'Garden']
  }
];

export const AMENITIES: Amenity[] = [
  {
    title: 'Infinity Pool',
    description: 'A temperature-controlled pool that blends seamlessly with the horizon.',
    icon: <Waves className="w-8 h-8" />
  },
  {
    title: 'Spa & Wellness',
    description: 'Holistic treatments and rejuvenation therapies in a tranquil setting.',
    icon: <Sparkles className="w-8 h-8" />
  },
  {
    title: 'Fine Dining',
    description: 'Exquisite culinary experiences featuring organic local ingredients.',
    icon: <UtensilsCrossed className="w-8 h-8" />
  },
  {
    title: 'Airport Transfer',
    description: 'Stress-free luxury transportation to and from the international airport.',
    icon: <PlaneTakeoff className="w-8 h-8" />
  },
  {
    title: 'High-Speed WiFi',
    description: 'Complimentary fiber-optic internet across the entire resort grounds.',
    icon: <Wifi className="w-8 h-8" />
  },
  {
    title: '24/7 Concierge',
    description: 'Our dedicated team is always available to curate your perfect stay.',
    icon: <UserRoundCheck className="w-8 h-8" />
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, category: 'Bedroom', url: 'https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&q=80&w=800', alt: 'Luxury bedroom suite' },
  { id: 2, category: 'Bathroom', url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800', alt: 'Marble bathroom with tub' },
  { id: 3, category: 'Lobby', url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800', alt: 'Main hotel lobby' },
  { id: 4, category: 'Pool', url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=800', alt: 'Infinity pool at sunset' },
  { id: 5, category: 'Restaurant', url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800', alt: 'Fine dining area' },
  { id: 6, category: 'Balcony', url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800', alt: 'Private balcony view' },
  { id: 7, category: 'Exterior', url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800', alt: 'Hotel building exterior' },
  { id: 8, category: 'Sunset', url: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=800', alt: 'Sunset on the terrace' },
  { id: 9, category: 'Dining', url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800', alt: 'Alfresco dining setup' },
  { id: 10, category: 'Spa', url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800', alt: 'Wellness spa room' },
  { id: 11, category: 'Garden', url: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&q=80&w=800', alt: 'Tropical garden path' },
  { id: 12, category: 'Lounge', url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800', alt: 'Comfortable lounge area' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Alexandra Sterling',
    location: 'London, UK',
    text: "An absolute masterclass in luxury. The attention to detail in the rooms and the warmth of the staff made our anniversary truly unforgettable.",
    rating: 5
  },
  {
    id: 2,
    name: 'Marcus Chen',
    location: 'Singapore',
    text: "The most serene environment I've ever experienced. HotelVerse isn't just a stay, it's a profound sense of peace and refinement.",
    rating: 5
  },
  {
    id: 3,
    name: 'Isabella Rossi',
    location: 'Milan, Italy',
    text: "Exquisite design and world-class culinary offerings. Every sunset on the terrace felt like a scene from a dream.",
    rating: 5
  }
];
