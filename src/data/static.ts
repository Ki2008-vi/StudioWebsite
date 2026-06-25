/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Testimonial, TeamMember, FAQItem } from '../types';

export const services: Service[] = [
  {
    number: '01',
    title: 'Brand Films',
    description: 'We craft cinematic brand films that tell your story and build lasting connections with your audience. We elevate standard profiles into artistic film works.',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-waves-crashing-on-rocks-from-above-41885-large.mp4',
    subServices: ['Brand Story Films', 'Product Films', 'Culture Films', 'Launch Films']
  },
  {
    number: '02',
    title: 'Commercial Production',
    description: 'From concept to screen, we produce commercials that stop the scroll and move people to act. Raw urban grit combined with dynamic commercial editing.',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-hands-adjusting-a-cinema-camera-34138-large.mp4',
    subServices: ['TV Commercials', 'Digital Ads', 'Social Media', 'Seasonal Campaigns']
  },
  {
    number: '03',
    title: 'Documentary Production',
    description: 'We tell real stories with depth, honesty, and cinematic craft — from short documentaries to full-length features following genuine journeys.',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-1611-large.mp4',
    subServices: ['Brand Documentaries', 'Social Impact Docs', 'Interview Films', 'Event Documentaries']
  },
  {
    number: '04',
    title: 'Social Media Content',
    description: 'We produce scroll-stopping video content built for the platforms where your audience already lives, retaining pristine cinematic standards.',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-neon-city-street-at-night-40298-large.mp4',
    subServices: ['Youtube Videos', 'Short-Form Videos', 'Instagram Reels', 'Content Series']
  }
];

export const achievements = {
  stats: [
    { value: 8, suffix: '+', label: 'Years in Production' },
    { value: 50000000, suffix: '+', label: 'Views Generated' },
    { value: 85, suffix: '+', label: 'Brands Served' },
    { value: 200, suffix: '+', label: 'Projects Completed' }
  ],
  awards: [
    { name: 'Best Commercial Production', org: 'Arab Film & Media Awards', year: 2025 },
    { name: 'Top Production Studio', org: 'MENA Creative Industry Awards', year: 2024 },
    { name: 'Best Brand Film', org: 'Cannes Corporate Media & TV Awards', year: 2024 },
    { name: 'Excellence in Documentary Filmmaking', org: 'Cairo International Film Festival', year: 2023 },
    { name: 'Rising Studio of the Year', org: 'Gulf Production Summit', year: 2023 }
  ]
};

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'Rolen Studio transformed our brand story into something we are genuinely proud of. The quality, professionalism, and creativity they bring is unmatched.',
    image: 'https://images.unsplash.com/photo-1542204172-e7052809a862?w=1200&auto=format&fit=crop',
    author: 'Sarah Al-Mansouri',
    role: 'Marketing Director, Lumex Group'
  },
  {
    id: '2',
    quote: 'From the first call to the final delivery, working with Rolen was seamless. They understood our vision immediately and executed it perfectly.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&auto=format&fit=crop',
    author: 'James Whitfield',
    role: 'CEO, Northgate Brands'
  },
  {
    id: '3',
    quote: 'The commercial they produced for us generated more engagement than anything we had ever run before. Rolen Studio simply delivers.',
    image: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=1200&auto=format&fit=crop',
    author: 'Layla Hamdan',
    role: 'Head of Content, Zara MENA'
  },
  {
    id: '4',
    quote: 'They turned it into a cinematic brand film that our entire team is proud of. They don\'t just produce videos, they elevate your brand.',
    image: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?w=1200&auto=format&fit=crop',
    author: 'Marcus Thorne',
    role: 'Founder, Elevate Creative Agency'
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: 'karim',
    name: 'Karim Al-Rashid',
    role: 'Founder & CEO',
    bio: 'With over 12 years of experience in film and commercial production, he has directed projects for some of the region\'s most recognized brands.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop',
    socials: ['X', 'LI', 'YT']
  },
  {
    id: 'nadia',
    name: 'Nadia Serhan',
    role: 'Head of Production',
    bio: 'Nadia is the engine that keeps every project running on time, on budget, and on point.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop',
    socials: ['X', 'YT']
  },
  {
    id: 'liam',
    name: 'Liam Foster',
    role: 'Creative Director',
    bio: 'Liam is the eye behind the lens. With a career spanning commercial campaigns, documentaries, and brand films across three continents.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop',
    socials: ['X', 'TT']
  },
  {
    id: 'raya',
    name: 'Raya Moussa',
    role: 'Post-Production Supervisor & Editor',
    bio: 'Raya is where raw footage becomes a finished film. Overseeing editing, color grading, sound design, and motion graphics.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop',
    socials: ['X', 'IG', 'TT']
  }
];

export const faqs: FAQItem[] = [
  {
    question: 'What does Rolen Studio do?',
    answer: 'Rolen Studio is a full-service film and video production company. We handle everything from concept development and scriptwriting to shooting, editing, and final delivery.'
  },
  {
    question: 'Who do you work with?',
    answer: 'We work with brands, businesses, startups, agencies, and individual creators who want high-quality film and video production.'
  },
  {
    question: 'How do I start a project with Rolen Studio?',
    answer: 'It starts with a conversation. Reach out through our contact page and tell us about your project. We\'ll schedule a discovery call to understand your goals, timeline, and budget.'
  },
  {
    question: 'How much does a production cost?',
    answer: 'Every project is priced based on its scope, complexity, timeline, and deliverables. We don\'t believe in one-size-fits-all pricing. After our discovery call we\'ll put together a detailed proposal tailored to your specific needs.'
  },
  {
    question: 'How long does a typical project take?',
    answer: 'It depends on the scope. A social media video can be turned around in 1 to 2 weeks. A brand film or commercial typically takes 4 to 8 weeks from concept to delivery. A full documentary can take anywhere from 3 to 6 months. We\'ll give you a clear timeline before we begin.'
  }
];

export const behindTheScenesImages = [
  'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1542204172-e7052809a862?w=800&auto=format&fit=crop'
];
