/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { Project } from '../../types';
import { motion } from 'motion/react';

interface VideoThumbnailProps {
  project: Project;
  onClick: () => void;
  key?: string | number;
}

export default function VideoThumbnail({ project, onClick }: VideoThumbnailProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      // Play the video on hover
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Automatic play-interrupted error catch (benign)
        });
      }
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      // Reset video to start
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-video bg-[#111111] overflow-hidden group cursor-pointer border-r border-b border-white/10"
      data-cursor="play"
    >
      {/* Autoplaying muted video for hover (or standard poster frame) */}
      <video
        ref={videoRef}
        src={project.videoSrc}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 ease-out"
      />

      {/* Static/Ambient Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

      {/* Info Panel: Slide up from bottom */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 md:p-8 flex flex-col justify-end text-left select-none">
        {/* Animated container */}
        <motion.div
          animate={{
            y: isHovered ? 0 : 8,
          }}
          transition={{ duration: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
          className="flex flex-col gap-1.5"
        >
          <span className="font-sans text-[10px] sm:text-[11px] font-medium tracking-widest text-white/50 uppercase">
            {project.category}
          </span>
          <h3 className="font-sans text-lg sm:text-xl md:text-2xl font-bold text-white tracking-tight leading-tight group-hover:text-white transition-colors">
            {project.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-mono text-[10px] text-white/30">
              {project.year}
            </span>
            <span className="text-white/10 text-[10px]">•</span>
            <span className="font-sans text-[11px] text-white/40">
              {project.client}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Tiny corner-accents or subtle indicators */}
      <div className="absolute top-4 right-4 w-1.5 h-1.5 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}
