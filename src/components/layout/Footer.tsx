/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RouteState } from '../../types';

interface FooterProps {
  setRoute: (route: RouteState) => void;
}

export default function Footer({ setRoute }: FooterProps) {
  const handleNavClick = (path: RouteState['path']) => {
    setRoute({ path });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#000000] border-t border-white/10 px-5 md:px-8 lg:px-12 py-8 md:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 z-10 relative">
      {/* Left Column: Logo + Copyright */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-[13px] text-white/40">
        <button
          onClick={() => handleNavClick('home')}
          className="font-sans font-normal text-white hover:opacity-80 transition-opacity text-left bg-transparent border-none outline-none cursor-pointer"
          data-cursor="pointer"
        >
          ./
        </button>
        <span className="hidden sm:inline text-white/10">|</span>
        <p className="font-sans font-normal lowercase tracking-tight">
          © 2026 rolen studio. all rights reserved.
        </p>
      </div>

      {/* Right Column: Mini Nav + Studio Credits */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-4 sm:gap-8 text-[13px] text-white/40">
        <div className="flex items-center gap-4 lowercase font-sans">
          <button
            onClick={() => handleNavClick('home')}
            className="hover:text-white transition-colors bg-transparent border-none outline-none cursor-pointer"
            data-cursor="pointer"
          >
            home
          </button>
          <button
            onClick={() => handleNavClick('projects')}
            className="hover:text-white transition-colors bg-transparent border-none outline-none cursor-pointer"
            data-cursor="pointer"
          >
            projects
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className="hover:text-white transition-colors bg-transparent border-none outline-none cursor-pointer"
            data-cursor="pointer"
          >
            about
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="hover:text-white transition-colors bg-transparent border-none outline-none cursor-pointer"
            data-cursor="pointer"
          >
            contact
          </button>
        </div>
        <span className="hidden sm:inline text-white/10">|</span>
        <p className="font-sans font-normal lowercase text-left sm:text-right">
          designed by rolen studio
        </p>
      </div>
    </footer>
  );
}
