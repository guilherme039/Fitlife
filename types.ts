
import React from 'react';

export interface Service {
  icon: React.ReactElement;
  title: string;
  description: string;
  price: string;
}

export interface Testimonial {
  image: string;
  quote: string;
  name: string;
  role: string;
}

export interface Feature {
  icon: React.ReactElement;
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}