/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { RouteState } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentRoute: RouteState;
  setRoute: (route: RouteState) => void;
}

// ─── Flip Link ────────────────────────────────────────────────────────────────
// Renders two stacked copies of the label inside an overflow-hidden container.
// On hover the group translates up by 100%, rolling the bottom copy into view.
interface FlipLinkProps {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  'data-cursor'?: string;
}

function FlipLink({ label, onClick, href, target, rel, className = '', ...rest }: FlipLinkProps) {
  const inner = (
    // overflow-hidden clips to exactly one line height
    <span className="relative flex flex-col overflow-hidden leading-none h-[1em] group">
      {/* Top copy — visible at rest */}
      <span
        className="translate-y-0 group-hover:-translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] block"
      >
        {label}
      </span>
      {/* Bottom copy — slides up on hover */}
      <span
        aria-hidden
        className="absolute top-full translate-y-0 group-hover:-translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] block"
      >
        {label}
      </span>
    </span>
  );

  const sharedClass = `group bg-transparent border-none outline-none cursor-pointer text-left w-fit ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={sharedClass} {...rest}>
        {inner}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={sharedClass} {...rest}>
      {inner}
    </button>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
export default function Navbar({ currentRoute, setRoute }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (path: RouteState['path']) => {
    setRoute({ path });
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'featured work', path: 'home' as const },
    { label: 'projects (20)', path: 'projects' as const },
    { label: 'about', path: 'about' as const },
    { label: 'contact', path: 'contact' as const },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full px-6 md:px-8 py-6 z-50 bg-transparent pointer-events-auto text-white">
        {/* Desktop Layout */}
        <div className="hidden md:flex w-full items-start justify-between">
          {/* Left: Logo */}
          <div className="flex-1">
            <FlipLink
              label="Rolen Studio"
              onClick={() => handleNavClick('home')}
              className="font-sans text-[26px] font-bold tracking-tight"
              data-cursor="pointer"
            />
          </div>

          {/* Center: Navigation Links */}
          <div className="flex gap-16 justify-center">
            <div className="flex flex-col gap-3 text-[13px] font-medium tracking-wide uppercase">
              <FlipLink
                label="FEATURED WORK"
                onClick={() => handleNavClick('home')}
                data-cursor="pointer"
              />
              <FlipLink
                label="PROJECTS (20)"
                onClick={() => handleNavClick('projects')}
                data-cursor="pointer"
              />
            </div>
            <div className="flex flex-col gap-3 text-[13px] font-medium tracking-wide uppercase">
              <FlipLink
                label="ABOUT"
                onClick={() => handleNavClick('about')}
                data-cursor="pointer"
              />
              <FlipLink
                label="CONTACT"
                onClick={() => handleNavClick('contact')}
                data-cursor="pointer"
              />
            </div>
          </div>

          {/* Right: Email & Socials */}
          <div className="flex-1 flex flex-col gap-3 items-end text-[12px] font-medium tracking-wide uppercase">
            <FlipLink
              label="HELLO@ROLEN.STUDIO"
              href="mailto:hello@rolen.studio"
              className="text-right"
              data-cursor="pointer"
            />
            <div className="flex items-center justify-end gap-4">
              <FlipLink label="X"  href="https://x.com"           target="_blank" rel="noopener noreferrer" data-cursor="pointer" />
              <FlipLink label="IG" href="https://instagram.com"    target="_blank" rel="noopener noreferrer" data-cursor="pointer" />
              <FlipLink label="YT" href="https://youtube.com"      target="_blank" rel="noopener noreferrer" data-cursor="pointer" />
              <FlipLink label="TT" href="https://tiktok.com"       target="_blank" rel="noopener noreferrer" data-cursor="pointer" />
            </div>
          </div>
        </div>

        {/* Mobile Header Wrapper */}
        <div className="md:hidden flex items-center justify-between">
          <FlipLink
            label="Rolen Studio"
            onClick={() => handleNavClick('home')}
            className="font-sans text-[22px] font-bold tracking-tight text-white"
          />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center justify-center text-white p-2 hover:opacity-85 transition-opacity bg-transparent border-none outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'tween', duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 w-full h-screen bg-[#000000] z-40 flex flex-col justify-between px-5 sm:px-6 pt-20 sm:pt-24 pb-6 sm:pb-8"
          >
            <div className="flex flex-col gap-6 mt-8">
              {navItems.map((item, idx) => {
                const isActive = currentRoute.path === item.path ||
                  (item.path === 'projects' && currentRoute.path === 'project-detail');
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.08, duration: 0.3 }}
                  >
                    <FlipLink
                      label={item.label}
                      onClick={() => handleNavClick(item.path)}
                      className={`font-sans text-[clamp(26px,8vw,36px)] font-bold lowercase tracking-tight ${
                        isActive ? 'text-white' : 'text-white/40 hover:text-white'
                      }`}
                    />
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.3 }}
              className="flex flex-col gap-5 border-t border-white/10 pt-6"
            >
              <FlipLink
                label="hello@rolen.studio"
                href="mailto:hello@rolen.studio"
                className="font-sans text-[15px] text-white"
              />
              <div className="flex gap-4 text-[14px] text-white/50">
                <FlipLink label="Twitter/X"  href="https://x.com"         target="_blank" rel="noopener noreferrer" />
                <FlipLink label="Instagram"  href="https://instagram.com"  target="_blank" rel="noopener noreferrer" />
                <FlipLink label="Youtube"    href="https://youtube.com"    target="_blank" rel="noopener noreferrer" />
                <FlipLink label="Tiktok"     href="https://tiktok.com"     target="_blank" rel="noopener noreferrer" />
              </div>
              <p className="text-[11px] text-white/30 font-sans mt-2 font-mono uppercase">
                DUBAI, UAE — © 2026 ROLEN STUDIO
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}