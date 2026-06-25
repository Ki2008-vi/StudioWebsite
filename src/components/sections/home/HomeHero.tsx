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
      </div>


      {/* Left Sidebar Thumbnail Gallery */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col gap-[12px] z-40 pl-6 pt-20">
        {featured.map((project, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={project.slug}
              onClick={() => handleProjectSelect(idx)}
              className="flex items-center gap-4 cursor-pointer group"
            >
              {/* Thumbnail */}
              <div className="relative w-[200px] h-[150px] overflow-hidden bg-black/40">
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
                        width={197}
                        height={147}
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
                {/* Assuming project.imageSrc exists in your updated types, fallback to video as poster */}
                <img
                  src={(project as any).imageSrc || '/placeholder.jpg'}
                  alt={project.title}
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    isActive ? 'opacity-100 scale-105' : 'opacity-40 group-hover:opacity-70 scale-100'
                  }`}
                />
              </div>

              {/* Active Project Metadata */}
              {isActive && (
                <div className="flex flex-col h-[100px] justify-between py-1">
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
    </section>
  );
}