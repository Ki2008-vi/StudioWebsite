/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project } from '../types';
import video1 from '../assets/videos/video1.mp4';
import video2 from '../assets/videos/video2.mp4';
import video3 from '../assets/videos/video3.mp4';
import video4 from '../assets/videos/video4.mp4';
import video5 from '../assets/videos/video5.mp4';
import thumbnail1 from '../assets/images/lol.webp';
import thumbnail2 from '../assets/images/1.webp';
import thumbnail3 from '../assets/images/2.webp';
import thumbnail4 from '../assets/images/3.webp';
import thumbnail5 from '../assets/images/5.webp';

export const projects: Project[] = [
  {
    slug: 'pulse',
    title: 'Pulse',
    category: 'Commercial Production',
    year: 2026,
    type: ['Commercial', 'Social Media'],
    client: 'Nexon Sportswear',
    description: 'A high-energy urban commercial for Nexon Sportswear\'s new street collection, shot across rooftops, basketball courts, and backstreets of a major city.',
    overview: 'Nexon came to Rolen Studio with a challenge — launch a new streetwear collection that felt raw, real, and culturally connected. We responded with Pulse, a 60-second commercial that put real athletes and creatives from the city\'s streets at the center of the story.',
    director: 'Karim Al-Rashid',
    dop: 'Liam Foster',
    editor: 'Raya Moussa',
    score: 'Daniel Carmichael',
    soundDesign: 'Marcus Webb',
    videoSrc: video1,
    imageSrc: thumbnail1,
    galleryVideos: [
      'https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-1611-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-waves-crashing-on-rocks-from-above-41885-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-typing-on-a-luminous-keyboard-in-the-dark-41712-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-water-droplets-falling-and-splashing-41258-large.mp4'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?w=800&auto=format&fit=crop'
    ]
  },
  {
    slug: 'one-million-steps',
    title: 'One Million Steps',
    category: 'Documentary',
    year: 2025,
    type: ['Film'],
    client: 'Independent',
    description: 'A feature documentary following three ultramarathon runners across the Arabian desert over 30 days.',
    overview: 'One Million Steps began as a question: what drives a person to run through one of the world\'s most extreme environments, for no prize, no fame, and no guarantee of finishing? Over 30 days, we followed three runners across the Arabian desert to find out.',
    director: 'Karim Al-Rashid',
    dop: 'Liam Foster',
    editor: 'Raya Moussa',
    score: 'Yasmine Khalil',
    soundDesign: 'Marcus Webb',
    videoSrc: video2,
    imageSrc: thumbnail5,
    galleryVideos: [
      'https://assets.mixkit.co/videos/preview/mixkit-waves-crashing-on-rocks-from-above-41885-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-typing-on-a-luminous-keyboard-in-the-dark-41712-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-water-droplets-falling-and-splashing-41258-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-cinematic-view-of-foggy-mountains-at-sunrise-41908-large.mp4'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1478720143022-385f704d3b6a?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542204172-e7052809a862?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop'
    ]
  },
  {
    slug: 'breathe',
    title: 'Breathe',
    category: 'Brand Film',
    year: 2025,
    type: ['Film', 'Commercial'],
    client: 'Aura Wellness',
    description: 'A meditative brand film for Aura Wellness that explores the relationship between breath, space, and mental clarity.',
    overview: 'Aura Wellness wanted more than a product video. They wanted a film that made people feel something — a moment of stillness in a noisy world. Breathe was shot over three days in remote locations, using long takes and natural sound design to create a cinematic meditation.',
    director: 'Liam Foster',
    dop: 'Liam Foster',
    editor: 'Raya Moussa',
    score: 'Yasmine Khalil',
    soundDesign: 'Marcus Webb',
    videoSrc: video3,
    imageSrc: thumbnail3,
    galleryVideos: [
      'https://assets.mixkit.co/videos/preview/mixkit-hands-adjusting-a-cinema-camera-34138-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-typing-on-a-luminous-keyboard-in-the-dark-41712-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-water-droplets-falling-and-splashing-41258-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-cinematic-view-of-foggy-mountains-at-sunrise-41908-large.mp4'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1478720143022-385f704d3b6a?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542204172-e7052809a862?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&auto=format&fit=crop'
    ]
  },
  {
    slug: 'built-different',
    title: 'Built Different',
    category: 'Brand Film',
    year: 2024,
    type: ['Film', 'Commercial'],
    client: 'Vertex Construction',
    description: 'A brand film for Vertex Construction exploring the culture, craftsmanship, and people behind one of the region\'s leading building companies.',
    overview: 'Vertex Construction had an incredible story to tell — decades of expertise, world-class projects, and a team of people who genuinely care about what they build. Built Different gave that story the cinematic treatment it deserved.',
    director: 'Karim Al-Rashid',
    dop: 'Liam Foster',
    editor: 'Raya Moussa',
    score: 'Daniel Carmichael',
    soundDesign: 'Marcus Webb',
    videoSrc: video4,
    imageSrc: thumbnail2,
    galleryVideos: [
      'https://assets.mixkit.co/videos/preview/mixkit-hands-adjusting-a-cinema-camera-34138-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-1611-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-waves-crashing-on-rocks-from-above-41885-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-water-droplets-falling-and-splashing-41258-large.mp4'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop'
    ]
  },
  {
    slug: 'the-last-harvest',
    title: 'The Last Harvest',
    category: 'Documentary',
    year: 2024,
    type: ['Film'],
    client: 'Emirates Agricultural Foundation',
    description: 'A short documentary about the last generation of traditional date farmers in the UAE and their fight to preserve a vanishing way of life.',
    overview: 'The Last Harvest began as a commission and became one of our most personal projects. We spent weeks in the date farms of Al Ain, documenting the lives of farmers who have been working the same land for decades — and facing the reality that their children may not follow.',
    director: 'Karim Al-Rashid',
    dop: 'Liam Foster',
    editor: 'Raya Moussa',
    score: 'Yasmine Khalil',
    soundDesign: 'Marcus Webb',
    videoSrc: video5,
    imageSrc: thumbnail4,
    galleryVideos: [
      'https://assets.mixkit.co/videos/preview/mixkit-hands-adjusting-a-cinema-camera-34138-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-1611-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-waves-crashing-on-rocks-from-above-41885-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-typing-on-a-luminous-keyboard-in-the-dark-41712-large.mp4'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1542204172-e7052809a862?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1478720143022-385f704d3b6a?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=800&auto=format&fit=crop'
    ]
  }
];
