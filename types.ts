import { LucideIcon } from 'lucide-react';
import React from 'react';

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  name: string;
  context: string;
  videoPlaceholder: string; // URL for image placeholder of video
}

export interface NavLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  bg?: 'white' | 'light' | 'dark' | 'brand';
}