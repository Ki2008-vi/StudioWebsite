/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  slug: string;
  title: string;
  category: string;
  year: number;
  type: string[]; // e.g. ['Commercial', 'Film', 'Social Media']
  client: string;
  description: string;
  overview: string;
  director: string;
  dop: string;
  editor: string;
  score: string;
  soundDesign: string;
  videoSrc: string;
  imageSrc?: string;
  galleryVideos?: string[];
  galleryImages?: string[];
}

export interface Service {
  number: string;
  title: string;
  description: string;
  videoSrc: string;
  subServices: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  image: string;
  author: string;
  role: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  socials: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export type ViewMode = 'grid' | 'full' | 'list';
export type ProjectCategory = 'All' | 'Film' | 'Commercial' | 'Social Media';

export interface RouteState {
  path: 'home' | 'projects' | 'about' | 'contact' | 'project-detail';
  projectSlug?: string;
}
