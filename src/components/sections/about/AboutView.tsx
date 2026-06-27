/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { RouteState } from '../../../types';
import { services, achievements, testimonials, teamMembers, behindTheScenesImages } from '../../../data/static';
import { motion } from 'motion/react';

interface AboutViewProps {
  setRoute: (route: RouteState) => void;
}

// 1. High Performance Custom CountUp with IntersectionObserver
function CountUp({ endValue, label, suffix = '', key }: { endValue: number; label: string; suffix?: string; key?: any }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let startTimestamp: number | null = null;
          const duration = 2000;

          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeProgress = progress * (2 - progress);

            if (active) {
              setCount(Math.floor(easeProgress * endValue));
            }

            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else if (active) {
              setCount(endValue);
            }
          };

          window.requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [endValue]);

  return (
    <div ref={ref} className="flex flex-col justify-center gap-2 p-8 md:p-12 bg-[#0F0F0F] text-center">
      <span className="font-bold text-[clamp(40px,6vw,80px)] tracking-tighter leading-none text-white select-none">
        {count >= 1000000 ? `${(count / 1000000).toFixed(0)}M` : count.toLocaleString()}
        {suffix}
      </span>
      <span className="text-[10px] md:text-[11px] text-white/50 uppercase tracking-[0.1em] select-none font-medium mt-2">
        {label}
      </span>
    </div>
  );
}

// 2. Infinite Scroll Marquee Row
function MarqueeRow({ items, direction = 'left' }: { items: string[]; direction?: 'left' | 'right' }) {
  return (
    <div className="relative w-full overflow-hidden py-6 flex select-none pointer-events-none bg-[#0F0F0F]">
      <motion.div
        animate={{
          x: direction === 'left' ? [0, -1000] : [-1000, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 35,
          ease: 'linear',
        }}
        className="flex gap-16 shrink-0 min-w-full items-center justify-around whitespace-nowrap"
      >
        {items.concat(items).concat(items).map((logo, idx) => (
          <span
            key={idx}
            className="font-bold text-[clamp(20px,4vw,48px)] tracking-tighter text-white/10 uppercase"
          >
            {logo}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function AboutView({ setRoute }: AboutViewProps) {
  const logoBrands = ['NEXON', 'AURA', 'VERTEX', 'LUMEX', 'METROPOLIS', 'NORTHGATE', 'ZARA_MENA', 'ELEVATE'];

  return (
    <div className="w-full bg-[#0F0F0F] text-white font-sans flex flex-col min-h-screen">

      {/* 1. About Hero Section */}
      <section className="pt-24 lg:pt-32 px-5 md:px-8 lg:px-12 flex flex-col gap-10 text-left">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
            className="font-bold text-[clamp(52px,10vw,120px)] text-white tracking-tighter leading-[0.9]"
          >
            About Us
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="flex flex-col gap-6 w-full md:max-w-md pb-2"
          >
            <p className="font-normal text-[14px] md:text-[15px] text-white/90 leading-relaxed">
              Rolen Studio is a full-service film and video production company based in Dubai. We work with brands, businesses, and creators to turn ideas into high-quality films that connect, engage, and leave a lasting impression.
            </p>
            <p className="font-normal text-[14px] md:text-[15px] text-white/90 leading-relaxed">
              We started Rolen Studio because we saw too many great ideas poorly executed on screen. Our mission is simple — give every story the production quality it deserves.
            </p>
          </motion.div>
        </div>

        <div className="w-full aspect-video md:aspect-[16/7] lg:aspect-[21/9] bg-[#111] overflow-hidden relative mt-8">
          <video
            src="https://assets.mixkit.co/videos/preview/mixkit-hands-adjusting-a-cinema-camera-34138-large.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700 ease-out"
          />
          <div className="absolute top-4 left-4 md:top-6 md:left-6 text-[10px] md:text-[11px] text-white/50 tracking-[0.1em] uppercase">
            BEHIND_THE_SCENES
          </div>
        </div>
      </section>

      {/* 2. Services Section */}
      <section className="py-24 lg:py-32 px-5 md:px-8 lg:px-12 text-left">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16 md:mb-24">
          <h2 className="font-bold text-[clamp(36px,7vw,90px)] text-white tracking-tighter leading-[0.9]">
            Services
          </h2>
          <p className="font-normal text-[14px] md:text-[15px] text-white/90 leading-relaxed w-full md:max-w-md pb-2">
            From concept to screen, we offer everything you need to bring your story to life, professionally, creatively, and on time.
          </p>
        </div>

        <div className="flex flex-col gap-[2px] bg-white/10">
          {services.map((service) => (
            <div
              key={service.number}
              className="bg-[#0F0F0F] py-10 md:py-12 lg:py-16 px-5 md:px-8 lg:px-12 flex flex-col lg:flex-row items-start justify-between gap-10 group"
            >
              <div className="w-full lg:max-w-[45%] flex flex-col gap-6">
                <span className="text-[10px] md:text-[11px] text-white/50 tracking-[0.1em] uppercase">
                  {service.number}
                </span>
                <h3 className="font-bold text-[clamp(24px,4vw,40px)] text-white tracking-tighter leading-tight">
                  {service.title}
                </h3>
                <p className="font-normal text-[14px] md:text-[15px] text-white/70 leading-relaxed">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-3 pt-4">
                  {service.subServices.map((sub, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] md:text-[11px] text-white/40 tracking-[0.1em] uppercase border border-white/10 px-4 py-2 rounded-full"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="w-full lg:w-[45%] aspect-video bg-[#111] overflow-hidden shrink-0 relative">
                <video
                  src={service.videoSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 ease-out"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Achievements Section (Stats and Awards) */}
      <section className="py-16 lg:py-24 px-5 md:px-8 lg:px-12 text-left">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16 md:mb-24">
          <h2 className="font-bold text-[clamp(36px,7vw,90px)] text-white tracking-tighter leading-[0.9]">
            Achievements
          </h2>
          <p className="font-normal text-[14px] md:text-[15px] text-white/90 leading-relaxed w-full md:max-w-md pb-2">
            Numbers and recognition that speak for themselves. We deliver measurable visual impact.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-[2px] bg-white/10 mb-16">
          {achievements.stats.map((stat, idx) => (
            <CountUp
              key={idx}
              endValue={stat.value}
              label={stat.label}
              suffix={stat.suffix}
            />
          ))}
        </div>

        <div className="w-full bg-[#0F0F0F]">
          <h4 className="text-[10px] md:text-[11px] text-white/50 tracking-[0.1em] uppercase mb-8">
            Industry Awards
          </h4>
          <div className="flex flex-col gap-[2px] bg-white/10">
            {achievements.awards.map((award, idx) => (
              <div
                key={idx}
                className="bg-[#0F0F0F] py-4 sm:py-5 px-4 md:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 group hover:bg-white/[0.02] transition-colors cursor-default"
              >
                <div className="flex items-center gap-3 sm:gap-6 min-w-0">
                  <span className="text-[10px] md:text-[11px] text-white/30 tracking-[0.1em] uppercase shrink-0">
                    0{idx + 1}
                  </span>
                  <h5 className="font-bold text-[14px] sm:text-[15px] md:text-[18px] text-white/80 group-hover:text-white transition-colors tracking-tight truncate">
                    {award.name}
                  </h5>
                </div>
                <div className="flex items-center gap-4 sm:gap-6 md:gap-12 text-[11px] md:text-[13px] text-white/50 pl-6 sm:pl-0 shrink-0">
                  <span>{award.org}</span>
                  <span className="tracking-[0.1em] uppercase">{award.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Brand Client Logos Scrolling marquee */}
      <section className="py-16 bg-[#0F0F0F]">
        <div className="flex flex-col gap-[2px] bg-white/10">
          <MarqueeRow items={logoBrands} direction="left" />
          <MarqueeRow items={logoBrands} direction="right" />
        </div>
      </section>

      {/* 5. Testimonials Section */}
      <section className="py-24 lg:py-32 px-5 md:px-8 lg:px-12 text-left">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16 md:mb-24">
          <h2 className="font-bold text-[clamp(36px,7vw,90px)] text-white tracking-tighter leading-[0.9]">
            What Our Clients Say
          </h2>
          <p className="font-normal text-[14px] md:text-[15px] text-white/90 leading-relaxed w-full md:max-w-md pb-2">
            We measure our success by the impact we create for the people and brands we work with.
          </p>
        </div>

        <div className="flex flex-col gap-[2px] bg-white/10">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="bg-[#0F0F0F] py-16 md:py-24 px-6 md:px-16 flex flex-col gap-10"
            >
              <blockquote className="font-bold text-[clamp(24px,4vw,48px)] tracking-tighter text-white leading-[1.1] max-w-5xl">
                "{test.quote}"
              </blockquote>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-[#111] shrink-0 border border-white/10">
                  <img
                    src={test.image}
                    alt={test.author}
                    className="w-full h-full object-cover grayscale brightness-75"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <cite className="font-bold text-[15px] md:text-[16px] text-white not-italic tracking-tight">
                    {test.author}
                  </cite>
                  <span className="text-[10px] md:text-[11px] text-white/50 tracking-[0.1em] uppercase">
                    {test.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Team Grid Section */}
      <section className="py-24 lg:py-32 px-5 md:px-8 lg:px-12 text-left">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16 md:mb-24">
          <h2 className="font-bold text-[clamp(36px,7vw,90px)] text-white tracking-tighter leading-[0.9]">
            Our Team
          </h2>
          <p className="font-normal text-[14px] md:text-[15px] text-white/90 leading-relaxed w-full md:max-w-md pb-2">
            Great films don't happen by accident. They're built by passionate people who care deeply about every frame.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-white/10">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-[#0F0F0F] flex flex-col group cursor-default"
            >
              <div className="aspect-[3/4] w-full bg-[#111] overflow-hidden relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <h4 className="font-bold text-[20px] text-white tracking-tight">
                  {member.name}
                </h4>
                <span className="text-[10px] md:text-[11px] text-white/50 tracking-[0.1em] uppercase mt-2">
                  {member.role}
                </span>
                <p className="font-normal text-[13px] md:text-[14px] text-white/60 leading-relaxed mt-4 line-clamp-3">
                  {member.bio}
                </p>
                <div className="flex gap-4 mt-auto pt-6 border-t border-white/5 w-full">
                  {member.socials.map((soc) => (
                    <a
                      key={soc}
                      href="#"
                      className="text-[10px] md:text-[11px] text-white/40 tracking-[0.1em] uppercase hover:text-white transition-colors"
                      data-cursor="pointer"
                    >
                      {soc}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Behind the Scenes Masonry Photography */}
      <section className="py-24 lg:py-32 px-5 md:px-8 lg:px-12 text-left mb-16">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16 md:mb-24">
          <h2 className="font-bold text-[clamp(36px,7vw,90px)] text-white tracking-tighter leading-[0.9]">
            Behind the Scenes
          </h2>
          <p className="font-normal text-[14px] md:text-[15px] text-white/90 leading-relaxed w-full md:max-w-md pb-2">
            From pre-production to the final frame, this is what it looks like when Rolen Studio goes to work on set.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px] bg-white/10">
          <div className="flex flex-col gap-[2px] bg-white/10">
            {behindTheScenesImages.slice(0, 4).map((img, idx) => (
              <div key={`col1-${idx}`} className={`bg-[#0F0F0F] overflow-hidden ${idx % 2 === 0 ? 'aspect-[4/3] md:aspect-[3/4]' : 'aspect-video md:aspect-square md:aspect-[2/1]'}`}>
                <img
                  src={img}
                  alt={`Set view ${idx}`}
                  className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-[2px] bg-white/10">
            {behindTheScenesImages.slice(4, 8).map((img, idx) => (
              <div key={`col2-${idx}`} className={`bg-[#0F0F0F] overflow-hidden ${idx % 2 === 0 ? 'aspect-video md:aspect-square md:aspect-[2/1]' : 'aspect-[4/3] md:aspect-[3/4]'}`}>
                <img
                  src={img}
                  alt={`Set view ${idx + 4}`}
                  className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}