import { useState, useEffect, useRef } from 'react';
import { RouteState } from '../../../types';
import { projects } from '../../../data/projects';
import { motion } from 'motion/react';

interface HomeHeroProps {
  setRoute: (route: RouteState) => void;
}

export default function HomeHero({ setRoute }: HomeHeroProps) {
  const featured = projects.slice(0, 5);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = featured[activeIndex];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOpacity, setVideoOpacity] = useState(1);

  const handleProjectSelect = (idx: number) => {
    if (idx === activeIndex) return;
    
    setVideoOpacity(0);
    setTimeout(() => {
      setActiveIndex(idx);
      setVideoOpacity(1);
    }, 300);
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Ignore play interruption warnings
        });
      }
    }
  }, [activeIndex]);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % featured.length;
      handleProjectSelect(nextIndex);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeIndex, featured.length]);

  return (
    <section className="relative w-full h-screen bg-black overflow-hidden font-sans text-white">
      {/* Full-bleed Background Video */}
      <div 
        className="absolute inset-0 w-full h-full transition-opacity duration-300"
        style={{ opacity: videoOpacity }}
      >
        <video
          ref={videoRef}
          src={activeProject.videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
        />
        {/* Subtle gradient overlay for text legibility and cinematic feel */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent pointer-events-none" />
        {/* Bottom gradient for mobile dot nav readability */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent pointer-events-none lg:hidden" />
      </div>

      {/* Desktop & Tablet Sidebar Thumbnail Gallery (≥768px) */}
      <div className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 flex-col gap-[10px] lg:gap-[12px] z-40 pl-4 lg:pl-6 pt-20">
        {featured.map((project, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={project.slug}
              onClick={() => handleProjectSelect(idx)}
              className="flex items-center gap-3 lg:gap-4 cursor-pointer group"
            >
              {/* Thumbnail — smaller on tablet, full on desktop */}
              <div className="relative w-[140px] h-[105px] lg:w-[200px] lg:h-[150px] overflow-hidden bg-black/40">
                {isActive && (
                  <>
                    <motion.div
                      layoutId="activeBorder"
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-white z-10"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                    <svg className="absolute inset-0 w-full h-full z-20 pointer-events-none">
                      <motion.rect
                        x={1.5}
                        y={1.5}
                        width="calc(100% - 3)"
                        height="calc(100% - 3)"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.8)"
                        strokeWidth={3}
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 5, ease: "linear" }}
                      />
                    </svg>
                  </>
                )}
                <img
                  src={(project as any).imageSrc || '/placeholder.jpg'}
                  alt={project.title}
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    isActive ? 'opacity-100 scale-105' : 'opacity-40 group-hover:opacity-70 scale-100'
                  }`}
                />
              </div>

              {/* Active Project Metadata — only on desktop */}
              {isActive && (
                <div className="hidden lg:flex flex-col h-[100px] justify-between py-1">
                  <div>
                    <h2 className="text-[15px] font-medium text-white tracking-wide">
                      {project.title}
                    </h2>
                    <p className="text-[12px] text-white/80 mt-[2px]">
                      {project.category}
                    </p>
                  </div>
                  <p className="text-[12px] text-white/80">
                    {project.year}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile Bottom Dot Navigation (≤767px) */}
      <div className="md:hidden absolute bottom-[env(safe-area-inset-bottom,24px)] bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 z-40" style={{bottom: 'max(24px, env(safe-area-inset-bottom, 24px))'}}>
        {featured.map((_, idx) => (
          <button
            key={idx}
            onClick={() => handleProjectSelect(idx)}
            className="p-2 bg-transparent border-none outline-none cursor-pointer"
            aria-label={`Go to project ${idx + 1}`}
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-6 h-1.5 bg-white'
                  : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Mobile Active Project Info */}
      <div className="md:hidden absolute left-4 sm:left-6 z-40" style={{bottom: 'max(64px, calc(env(safe-area-inset-bottom, 0px) + 64px))'}}>
        <h2 className="text-[15px] sm:text-[16px] font-semibold text-white tracking-wide leading-snug">
          {activeProject.title}
        </h2>
        <p className="text-[11px] sm:text-[12px] text-white/70 mt-0.5">
          {activeProject.category} · {activeProject.year}
        </p>
      </div>
    </section>
  );
}