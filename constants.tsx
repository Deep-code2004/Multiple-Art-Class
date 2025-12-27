
import React from 'react';
import { Palette, PenTool, Brush, Scissors, Star } from 'lucide-react';
import { Review, Course } from './types';

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Kalindi Shah',
    authorRole: 'Local Guide',
    rating: 5,
    date: '2 years ago',
    text: 'It has been a wonderful experience learning with Mona mam...she teaches a variety of artwork from basic to advance level. All those interested in learning drawing, sketching, crafts and much more can join her classes and have a great art journey.'
  },
  {
    id: '2',
    author: 'Nandini Brahmbhatt',
    authorRole: 'Student',
    rating: 5,
    date: '2 years ago',
    text: "Telling from my personal experience that this place is amazing if you're willing to learn the best. The teacher is so humble and supportive towards your flaws, always there to help you."
  },
  {
    id: '3',
    author: 'Margi Patel',
    authorRole: 'Student',
    rating: 5,
    date: '6 months ago',
    text: 'It is wonderful experience by mona mam. Thank u so much for your support....'
  }
];

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Basic Drawing & Coloring',
    description: 'Perfect for beginners looking to master the fundamentals of shapes, lines, and color theory.',
    icon: 'Palette',
    level: 'Basic'
  },
  {
    id: 'c2',
    title: 'Advanced Sketching',
    description: 'Focus on portraits, anatomy, and complex shading techniques for a professional finish.',
    icon: 'PenTool',
    level: 'Advanced'
  },
  {
    id: 'c3',
    title: 'Oil & Acrylic Painting',
    description: 'Explore vibrant mediums and learn textural techniques on canvas.',
    icon: 'Brush',
    level: 'Intermediate'
  },
  {
    id: 'c4',
    title: 'Creative Crafts & DIY',
    description: 'Hands-on projects that build spatial reasoning and creative problem-solving.',
    icon: 'Scissors',
    level: 'All Levels'
  }
];

export const CONTACT_INFO = {
  phone: '075679 04750',
  address: 'JAYANT PARK, Bh.Shyamsai flats, Isanpur Rd, Ahmedabad, Gujarat 380050',
  mapsLink: 'https://www.google.com/maps/dir//XJP3%2BVQ+Ahmedabad,+Gujarat'
};
