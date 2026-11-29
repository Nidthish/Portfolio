import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { MagneticWrapper } from './MotionPrimitives';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1.5 bg-tertiary border-b-2 border-outline origin-left z-50"
      />

      {/* Sticky Neo-Brutalist Navigation */}
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b-2 border-outline">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-3 sm:py-3.5 flex items-center justify-between gap-gutter-md">
          <a
            href="#top"
            className="inline-flex items-center gap-gutter-sm group focus-visible:outline focus-visible:outline-2 focus-visible:outline-outline rounded"
          >
            <motion.span
              whileHover={{ rotate: -6, scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="nb-shadow-sm w-9 h-9 sm:w-10 sm:h-10 rounded bg-primary text-on-primary border-2 border-outline font-headline font-bold flex items-center justify-center text-label-md sm:text-label-lg"
            >
              {PROFILE.initials}
            </motion.span>
            <span className="font-headline text-label-md sm:text-title-md text-on-surface tracking-tight whitespace-nowrap">
              {PROFILE.name}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-1 rounded-full text-label-lg font-label text-on-surface ${link.hoverBg} transition-colors duration-state-change`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-gutter-sm">
            <MagneticWrapper>
              <a
                href="#contact"
                className="nb-shadow-sm hidden lg:inline-flex items-center justify-center gap-gutter-sm px-6 py-2.5 sm:py-3 rounded-full bg-primary text-on-primary border-2 border-outline font-label text-label-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 transition-transform duration-state-change"
              >
                Hire Me
              </a>
            </MagneticWrapper>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="nb-shadow-sm lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-container text-on-surface border-2 border-outline"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden overflow-hidden bg-surface-container-low border-t-2 border-outline"
            >
              <nav className="flex flex-col gap-gutter-sm px-gutter-lg py-gutter-lg">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ x: -12, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.04 }}
                    className="text-title-md font-headline text-on-surface py-1.5 hover:underline"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="nb-shadow-sm inline-flex items-center justify-center px-5 py-3 rounded-full bg-primary text-on-primary border-2 border-outline font-label text-label-lg mt-2"
                >
                  Hire Me
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
