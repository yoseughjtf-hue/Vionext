import type React from 'react';

export interface Testimonial {
  imgSrc: string;
  name: string;
  country: string;
  rating: number;
  feedback: string;
}

export interface Widget {
  name: string;
  icon: React.ReactNode;
  description: string;
}

// FIX: Add missing Step interface, which is imported and used in components/Progress.tsx.
export interface Step {
  name: string;
  icon: React.ReactNode;
}

export interface IncomeCategory {
  name: string;
  icon: React.ReactNode;
  description: string;
}