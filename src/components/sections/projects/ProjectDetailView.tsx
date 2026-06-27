/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect } from 'react';
import { Project, RouteState } from '../../../types';
import { projects } from '../../../data/projects';
import VideoThumbnail from '../../ui/VideoThumbnail';
import { motion } from 'motion/react';
import { ArrowLeft, Play } from 'lucide-react';

interface ProjectDetailViewProps {
  slug: string;
  setRoute: (route: RouteState) => void;
}

export default function ProjectDetailView({ slug, setRoute }: ProjectDetailViewProps) {
  // Find project
  const project = projects.find((p) => p.slug === slug) || projects[0];

  // Find next 3 projects for the recommendation footer
  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProjects = [
    projects[(currentIndex + 1) % projects.length],
    projects[(currentIndex + 2) % projects.length],
    projects[(currentIndex + 3) % projects.length],
  ];

  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const galleryRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Smoothly reload main video and scroll to top on project changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (mainVideoRef.current) {
      mainVideoRef.current.load();
      mainVideoRef.current.play().catch(() => {});
    }
  }, [slug]);

  const handleGalleryMouseEnter = (idx: number) => {
    const el = galleryRefs.current[idx];
    if (el) {
      el.play().catch(() => {});
    }
  };

  const handleGalleryMouseLeave = (idx: number) => {
    const el = galleryRefs.current[idx];
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
  };

  return (
    <article className="w-full bg-[#000000] pt-24 pb-12 text-white">
      {/* 1. Header & Navigation Controls */}
      <div className="px-5 md:px-8 lg:px-12 mb-10">
        {/* Back Button */}
        <button
          onClick={() => setRoute({ path: 'projects' })}
          className="flex items-center gap-2 text-white/50 hover:text-white transition-colors font-sans text-[13px] lowercase bg-transparent border-none outline-none cursor-pointer mb-8"
          data-cursor="pointer"
        >
          <ArrowLeft size={14} /> back to projects
        </button>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
          className="font-sans font-bold text-[clamp(44px,9vw,110px)] text-white tracking-tight leading-[1.02] uppercase select-none text-left"
        >
          {project.title}
        </motion.h1>

        {/* Categories / Metadata */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] sm:text-[13px] text-white/50 lowercase mt-4"
        >
          <span>{project.category}</span>
          <span className="text-white/20">|</span>
          <span className="font-mono">{project.year}</span>
          <span className="text-white/20">|</span>
          <span>{project.client}</span>
        </motion.div>
      </div>

      {/* 2. Full-Width Cinematic Hero Video */}
      <div className="w-full aspect-video bg-[#0d0d0d] border-t border-b border-white/10 overflow-hidden relative">
        <video
          ref={mainVideoRef}
          src={project.videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        />
        {/* Ambient Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
      </div>

      {/* 3. Narrative Overview Section (Split Grid) */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-12 md:py-24 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 border-b border-white/10">
        <div className="md:col-span-1 select-none">
          <h4 className="font-sans text-[11px] font-bold text-white/40 tracking-widest uppercase">
            Overview
          </h4>
        </div>
        <div className="md:col-span-2">
          <p className="font-sans text-[15px] sm:text-[16px] md:text-[18px] text-white/80 leading-relaxed font-normal max-w-2xl text-left">
            {project.overview}
          </p>
        </div>
      </div>

      {/* 4. Structured Credits Directory */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-12 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 border-b border-white/10 text-left">
        {/* Left Column: Project Details */}
        <div className="flex flex-col gap-6">
          <h4 className="font-sans text-[11px] font-bold text-white/40 tracking-widest uppercase select-none mb-2">
            Project Details
          </h4>
          <div className="flex flex-col">
            <div className="flex justify-between py-3 sm:py-3.5 border-t border-white/10">
              <span className="text-[11px] font-mono uppercase text-white/40">Client</span>
              <span className="text-[13px] sm:text-[14px] font-sans text-white text-right">{project.client}</span>
            </div>
            <div className="flex justify-between py-3 sm:py-3.5 border-t border-white/10">
              <span className="text-[11px] font-mono uppercase text-white/40">Release Year</span>
              <span className="text-[13px] sm:text-[14px] font-mono text-white">{project.year}</span>
            </div>
            <div className="flex justify-between py-3 sm:py-3.5 border-t border-white/10">
              <span className="text-[11px] font-mono uppercase text-white/40">Category</span>
              <span className="text-[13px] sm:text-[14px] font-sans text-white text-right">{project.category}</span>
            </div>
            <div className="flex justify-between py-3 sm:py-3.5 border-t border-b border-white/10">
              <span className="text-[11px] font-mono uppercase text-white/40">Distribution</span>
              <span className="text-[13px] sm:text-[14px] font-sans text-white lowercase text-right">
                {project.type.join(' · ')}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Crew Credits */}
        <div className="flex flex-col gap-6">
          <h4 className="font-sans text-[11px] font-bold text-white/40 tracking-widest uppercase select-none mb-2">
            Crew Credits
          </h4>
          <div className="flex flex-col">
            <div className="flex justify-between py-3 sm:py-3.5 border-t border-white/10">
              <span className="text-[11px] font-mono uppercase text-white/40">Director</span>
              <span className="text-[13px] sm:text-[14px] font-sans text-white text-right">{project.director}</span>
            </div>
            <div className="flex justify-between py-3 sm:py-3.5 border-t border-white/10">
              <span className="text-[11px] font-mono uppercase text-white/40">
                <span className="hidden sm:inline">Cinematographer (DOP)</span>
                <span className="sm:hidden">DOP</span>
              </span>
              <span className="text-[13px] sm:text-[14px] font-sans text-white text-right">{project.dop}</span>
            </div>
            <div className="flex justify-between py-3 sm:py-3.5 border-t border-white/10">
              <span className="text-[11px] font-mono uppercase text-white/40">Film Editor</span>
              <span className="text-[13px] sm:text-[14px] font-sans text-white text-right">{project.editor}</span>
            </div>
            <div className="flex justify-between py-3 sm:py-3.5 border-t border-white/10">
              <span className="text-[11px] font-mono uppercase text-white/40">Original Score</span>
              <span className="text-[13px] sm:text-[14px] font-sans text-white text-right">{project.score}</span>
            </div>
            <div className="flex justify-between py-3 sm:py-3.5 border-t border-b border-white/10">
              <span className="text-[11px] font-mono uppercase text-white/40">Sound Designer</span>
              <span className="text-[13px] sm:text-[14px] font-sans text-white text-right">{project.soundDesign}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Volumetric Video Gallery */}
      {project.galleryVideos && project.galleryVideos.length > 0 && (
        <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-12 md:py-24 border-b border-white/10 text-left">
          <h4 className="font-sans text-[11px] font-bold text-white/40 tracking-widest uppercase mb-8 sm:mb-10 select-none">
            Video Gallery (Hover to preview)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {project.galleryVideos.map((videoUrl, idx) => (
              <div
                key={idx}
                onMouseEnter={() => handleGalleryMouseEnter(idx)}
                onMouseLeave={() => handleGalleryMouseLeave(idx)}
                className="relative w-full aspect-video bg-[#0d0d0d] overflow-hidden border border-white/10 group cursor-pointer"
                data-cursor="play"
              >
                <video
                  ref={(el) => {
                    galleryRefs.current[idx] = el;
                  }}
                  src={videoUrl}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 bg-black/60 px-2 py-1 border border-white/10 font-mono text-[9px] text-white/40 flex items-center gap-1.5 rounded-none uppercase select-none">
                  <Play size={8} className="fill-white/40 stroke-none" /> B-ROLL_CAM_0{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. Production Image Grid */}
      {project.galleryImages && project.galleryImages.length > 0 && (
        <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-16 md:py-24 border-b border-white/10 text-left">
          <h4 className="font-sans text-[11px] font-bold text-white/40 tracking-widest uppercase mb-10 select-none">
            Behind the Scenes Stills
          </h4>
          {/* Irregular editorial layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 bg-white/5 p-2 border border-white/10">
            {/* Row 1 */}
            <div className="md:col-span-2 aspect-video overflow-hidden border border-white/5">
              <img
                src={project.galleryImages[0]}
                alt="Production Still 1"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:col-span-1 aspect-[3/4] md:aspect-auto overflow-hidden border border-white/5">
              <img
                src={project.galleryImages[1]}
                alt="Production Still 2"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Row 2 */}
            <div className="md:col-span-1 aspect-square md:aspect-auto overflow-hidden border border-white/5">
              <img
                src={project.galleryImages[2]}
                alt="Production Still 3"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:col-span-2 aspect-video overflow-hidden border border-white/5">
              <img
                src={project.galleryImages[3]}
                alt="Production Still 4"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Row 3 */}
            <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="aspect-video overflow-hidden border border-white/5">
                <img
                  src={project.galleryImages[4]}
                  alt="Production Still 5"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="aspect-video overflow-hidden border border-white/5">
                <img
                  src={project.galleryImages[5]}
                  alt="Production Still 6"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="aspect-video overflow-hidden border border-white/5">
                <img
                  src={project.galleryImages[6]}
                  alt="Production Still 7"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. Bottom Recommendations: More Projects Carousel */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-16 md:py-24 text-left">
        <div className="flex items-baseline justify-between mb-10 select-none">
          <h3 className="font-sans text-xl md:text-2xl font-bold tracking-tight text-white">
            More Projects
          </h3>
          <button
            onClick={() => setRoute({ path: 'projects' })}
            className="font-sans text-[13px] text-white/50 hover:text-white transition-colors lowercase bg-transparent border-none outline-none cursor-pointer"
            data-cursor="pointer"
          >
            view all work →
          </button>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-[2px] bg-white/10">
          {nextProjects.map((nextProj) => (
            <VideoThumbnail
              key={nextProj.slug}
              project={nextProj}
              onClick={() => {
                setRoute({ path: 'project-detail', projectSlug: nextProj.slug });
              }}
            />
          ))}
        </div>
      </div>
    </article>
  );
}
