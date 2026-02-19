
import React from 'react';

export interface Room {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  interiorImages: string[];
  features: string[];
}

export interface Amenity {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface GalleryImage {
  id: number;
  url: string;
  category: string;
  alt: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export type Language = 'en' | 'id';

export interface TranslationSet {
  nav: { [key: string]: string };
  hero: { [key: string]: string };
  rooms: { [key: string]: string };
  booking: { [key: string]: string };
  contact: { [key: string]: string };
  footer: { [key: string]: string };
}
