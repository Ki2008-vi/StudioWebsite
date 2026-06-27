/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RouteState } from '../../../types';
import { motion } from 'motion/react';

interface FooterCTAProps {
  setRoute: (route: RouteState) => void;
}

export default function FooterCTA({ setRoute }: FooterCTAProps) {
  const handleContactClick = () => {
    setRoute({ path: 'contact' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="w-full bg-[#000000] border-t border-white/10 py-20 md:py-28 lg:py-36 px-5 md:px-8 lg:px-12 flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Huge Display CTA Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
        className="w-full max-w-5xl mb-12 sm:mb-16"
      >
        <button
          onClick={handleContactClick}
          className="font-sans font-bold text-[clamp(34px,7vw,96px)] text-white hover:text-white/80 transition-colors tracking-tight leading-[1.05] bg-transparent border-none outline-none cursor-pointer select-none text-center inline-block"
          data-cursor="pointer"
        >
          Your Next Film Starts Here.
        </button>
      </motion.div>

      {/* Info Rows */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="flex flex-col xs:flex-row flex-wrap items-center justify-center gap-3 xs:gap-4 sm:gap-8 text-[13px] sm:text-[14px] font-sans text-white/50 lowercase"
      >
        <a
          href="mailto:hello@rolen.studio"
          className="hover:text-white transition-colors"
          data-cursor="pointer"
        >
          hello@rolen.studio
        </a>
        <span className="hidden xs:inline text-white/10">•</span>
        <a
          href="tel:+9711234567"
          className="hover:text-white transition-colors"
          data-cursor="pointer"
        >
          +971 (0) 4 123 4567
        </a>
        <span className="hidden xs:inline text-white/10">•</span>
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            data-cursor="pointer"
          >
            twitter/x
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            data-cursor="pointer"
          >
            instagram
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            data-cursor="pointer"
          >
            youtube
          </a>
        </div>
      </motion.div>
    </section>
  );
}
