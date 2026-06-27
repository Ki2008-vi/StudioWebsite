/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Project, RouteState, ViewMode, ProjectCategory } from '../../../types';
import { projects } from '../../../data/projects';
import VideoThumbnail from '../../ui/VideoThumbnail';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectsViewProps {
  currentRoute: RouteState;
  setRoute: (route: RouteState) => void;
  initialViewMode?: ViewMode;
}

export default function ProjectsView({ currentRoute, setRoute, initialViewMode = 'grid' }: ProjectsViewProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<ViewMode>(initialViewMode);

  // Floating preview states for List View
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const listContainerRef = useRef<HTMLDivElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);

  // Filter projects
  const filteredProjects = projects.filter((project) => {
    if (activeCategory === 'All') return true;
    return project.type.includes(activeCategory);
  });

  // Track mouse for the floating list-view preview
  useEffect(() => {
    if (viewMode !== 'list') return;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX + 25, y: e.clientY - 60 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [viewMode]);

  // Load preview video when active project changes
  useEffect(() => {
    if (previewVideoRef.current && previewProject) {
      previewVideoRef.current.load();
      const playPromise = previewVideoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Benign auto-play error catcher
        });
      }
    }
  }, [previewProject]);

  const categories: ProjectCategory[] = ['All', 'Film', 'Commercial', 'Social Media'];

  return (
    <section className="w-full bg-[#0F0F0F] pt-24 lg:pt-32 px-5 md:px-8 lg:px-12 flex flex-col min-h-screen font-sans">
      {/* 1. Header Typography */}
      <div className="w-full mb-16 md:mb-32 flex flex-col md:flex-row justify-between items-start md:items-end gap-10 select-none">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
          className="font-bold text-[clamp(60px,10vw,120px)] text-white tracking-tighter leading-[0.9]"
        >
          Projects
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="font-normal text-[14px] md:text-[15px] text-white/90 w-full md:max-w-md leading-relaxed md:pb-2"
        >
          From brand films and commercials to full-length documentaries, this is a selection of the work we're most proud of. Each project represents a collaboration, a challenge, and a story told the way it deserved to be.
        </motion.p>
      </div>

      {/* 2. Controls: Filter Categories + Layout Mode Switchers */}
      <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-[2px] mb-4">
        {/* Category filters */}
        <div className="flex items-center gap-3 sm:gap-6 text-[10px] md:text-[11px] tracking-[0.1em] overflow-x-auto pb-1 sm:pb-0" style={{scrollbarWidth: 'none'}}>
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`uppercase shrink-0 bg-transparent border-none outline-none cursor-pointer tracking-widest ${
                  isSelected ? 'font-bold text-white' : 'font-medium text-white/50 hover:text-white transition-colors'
                }`}
                data-cursor="pointer"
              >
                {cat.toUpperCase()}
              </button>
            );
          })}
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-4 md:gap-6 text-[10px] md:text-[11px] tracking-[0.1em] select-none">
          <button
            onClick={() => setViewMode('grid')}
            className={`uppercase bg-transparent border-none outline-none cursor-pointer tracking-widest ${
              viewMode === 'grid' ? 'font-bold text-white' : 'font-medium text-white/50 hover:text-white transition-colors'
            }`}
            data-cursor="pointer"
          >
            GRID
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`uppercase bg-transparent border-none outline-none cursor-pointer tracking-widest ${
              viewMode === 'list' ? 'font-bold text-white' : 'font-medium text-white/50 hover:text-white transition-colors'
            }`}
            data-cursor="pointer"
          >
            LIST
          </button>
        </div>
      </div>

      {/* 3. Render Portfolio Layouts */}
      <div className="w-full pb-16">
        {viewMode === 'grid' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-[2px]"
          >
            {filteredProjects.map((project) => (
              <VideoThumbnail
                key={project.slug}
                project={project}
                onClick={() => setRoute({ path: 'project-detail', projectSlug: project.slug })}
              />
            ))}
          </motion.div>
        )}

        {viewMode === 'list' && (
          <motion.div
            ref={listContainerRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col border-b border-white/10 mt-8"
          >
            {filteredProjects.map((project) => (
              <div
                key={project.slug}
                onClick={() => setRoute({ path: 'project-detail', projectSlug: project.slug })}
                onMouseEnter={() => setPreviewProject(project)}
                onMouseLeave={() => setPreviewProject(null)}
                className="w-full py-5 px-3 sm:px-4 border-t border-white/10 hover:bg-white/[0.02] flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2 cursor-pointer group transition-colors"
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <span className="font-mono text-[10px] sm:text-[11px] text-white/20 select-none shrink-0">
                    {project.year}
                  </span>
                  <h3 className="font-sans text-base sm:text-lg md:text-xl font-semibold text-white/70 group-hover:text-white transition-colors truncate">
                    {project.title}
                  </h3>
                </div>

                <div className="flex items-center gap-4 sm:gap-8 text-[12px] sm:text-[14px] pl-6 xs:pl-0 shrink-0">
                  <span className="font-sans text-white/40 group-hover:text-white/60 transition-colors">
                    {project.category}
                  </span>
                  <span className="font-sans text-white/30 hidden sm:inline group-hover:text-white/50 transition-colors">
                    {project.client}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* 4. Floating Follow-Mouse Video Preview for List View */}
      <AnimatePresence>
        {viewMode === 'list' && previewProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed pointer-events-none z-30 w-[190px] aspect-video bg-[#1a1a1a] overflow-hidden border border-white/25 hidden md:block"
            style={{
              left: mousePos.x,
              top: mousePos.y,
            }}
          >
            <video
              ref={previewVideoRef}
              src={previewProject.videoSrc}
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}