import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  FileText,
  Mail,
  MapPin,
  Briefcase,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticWrapper, Tilt3DCard } from './MotionPrimitives';

interface HeroSectionProps {
  onOpenResume: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  return (
    <section className="w-full lg:min-h-[calc(100svh-72px)] flex items-center py-6 sm:py-8 lg:py-10">
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-center">
        {/* Left Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col gap-4 sm:gap-6"
        >
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2 sm:gap-gutter-sm">
            <span className="nb-shadow-sm inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-mint border-2 border-outline text-on-mint">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-on-surface opacity-60" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-on-surface" />
              </span>
              <span className="font-label text-label-sm sm:text-label-md">Available for freelance projects</span>
            </span>

            <span className="hidden sm:inline-flex nb-shadow-sm items-center gap-gutter-xs px-3 py-1 sm:py-1.5 rounded-full bg-secondary border-2 border-outline text-on-secondary font-mono text-label-sm">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col gap-2 sm:gap-gutter-sm">
            <p className="font-mono text-[10px] sm:text-label-sm text-on-surface uppercase tracking-normal sm:tracking-wider bg-primary inline-block self-start px-2.5 sm:px-3 py-1 border-2 border-outline rounded max-w-full whitespace-nowrap">
              {PROFILE.roleLine}
            </p>
            <h1 className="font-headline text-[30px] leading-[1.08] sm:text-display-lg md:text-display-xl text-on-surface text-balance">
              {PROFILE.name.toUpperCase()}
            </h1>
            <h2 className="font-headline text-[19px] leading-snug sm:text-headline-md text-on-surface">
              <span className="block">{PROFILE.headlinePrefix}</span>
              <span className="bg-primary px-2 py-0.5 border-2 border-outline inline-block mt-1.5 sm:mt-1 lg:mt-2.5 text-[17px] sm:text-headline-md whitespace-nowrap">
                {PROFILE.headlineHighlight}
              </span>
            </h2>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="font-body text-[15px] leading-relaxed sm:text-body-lg text-on-surface-variant max-w-prose text-pretty"
          >
            {PROFILE.heroDescription}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2.5 sm:gap-gutter-md">
            <MagneticWrapper>
              <a
                href="#contact"
                className="nb-shadow-sm inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-primary text-on-primary border-2 border-outline font-label text-label-md sm:text-label-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 transition-transform duration-state-change"
              >
                <span>Hire Me</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href="#projects"
                className="nb-shadow-sm inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-surface-container text-on-surface border-2 border-outline font-label text-label-md sm:text-label-lg hover:bg-secondary hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-state-change"
              >
                Explore My Work
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <button
                type="button"
                onClick={onOpenResume}
                className="nb-shadow-sm inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-surface-container text-on-surface border-2 border-outline font-label text-label-md sm:text-label-lg hover:bg-tertiary hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-state-change"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </MagneticWrapper>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 sm:pt-gutter-sm border-t-2 border-outline"
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs text-label-lg font-label text-on-surface hover:underline"
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs text-label-lg font-label text-on-surface hover:underline"
            >
              <Briefcase className="w-4 h-4" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-gutter-xs text-label-lg font-label text-on-surface hover:underline"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Neo-Brutalist Interactive 3D Composition */}
        <motion.div
          initial={{ opacity: 0, y: 28, rotateX: 6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <Tilt3DCard strength={8}>
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="nb-shadow-lg nb-dots-yellow border-2 border-outline rounded-lg p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md"
            >
            {/* Live Code Window (Desktop/Tablet) */}
            <div className="hidden sm:block nb-shadow-sm bg-surface-container border-2 border-outline rounded-md p-gutter-md">
              <div className="flex items-center justify-between pb-gutter-sm mb-gutter-sm border-b-2 border-outline">
                <div className="flex items-center gap-gutter-xs">
                  <span className="w-3 h-3 rounded-full bg-tertiary border border-outline" aria-hidden="true" />
                  <span className="w-3 h-3 rounded-full bg-primary border border-outline" aria-hidden="true" />
                  <span className="w-3 h-3 rounded-full bg-mint border border-outline" aria-hidden="true" />
                </div>
                <span className="font-mono text-label-sm text-on-surface">portfolio.config.ts</span>
              </div>
              <pre className="font-mono text-mono-md text-on-surface whitespace-pre-wrap break-words leading-relaxed">
                <code>{`const engineer = {
  name: "Nidthish Selvam",
  stack: ["Full-Stack", "Flutter", "React"],
  shipped: [
    "cakiess.in",
    "lollipopcakeshop.in",
    "SK Masala Billing Software"
  ],
  role: "President, IEI CSE Chapter"
};`}</code>
              </pre>
            </div>

            {/* Live Production Preview Stack */}
            <div className="grid grid-cols-2 gap-gutter-md">
              <a
                href="https://www.cakiess.in"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-shadow-sm bg-surface-container border-2 border-outline rounded-md overflow-hidden group block"
              >
                <div className="overflow-hidden border-b-2 border-outline">
                  <img
                    src="/images/cakiess-preview.png"
                    alt="Cakiess live e-commerce platform preview"
                    className="w-full h-28 object-cover object-top group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                </div>
                <div className="p-2 sm:p-gutter-sm flex items-center justify-between gap-2 bg-surface-container">
                  <span className="font-mono text-[11px] sm:text-label-sm text-on-surface truncate">cakiess.in</span>
                  <span className="px-2 py-0.5 rounded bg-mint border border-outline font-mono text-[10px] sm:text-label-sm text-on-mint shrink-0">
                    LIVE
                  </span>
                </div>
              </a>

              <a
                href="https://www.lollipopcakeshop.in"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-shadow-sm bg-surface-container border-2 border-outline rounded-md overflow-hidden group block"
              >
                <div className="overflow-hidden border-b-2 border-outline">
                  <img
                    src="/images/lollipop-preview.png"
                    alt="Lollipop Cake Shop live e-commerce preview"
                    className="w-full h-28 object-cover object-top group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                </div>
                <div className="p-2 sm:p-gutter-sm flex items-center justify-between gap-2 bg-surface-container">
                  <span className="font-mono text-[11px] sm:text-label-sm text-on-surface truncate">lollipop...</span>
                  <span className="px-2 py-0.5 rounded bg-secondary border border-outline font-mono text-[10px] sm:text-label-sm text-on-secondary shrink-0">
                    LIVE
                  </span>
                </div>
              </a>
            </div>

            {/* Neo-Brutalist Pill Row (Desktop/Tablet) */}
            <div className="hidden sm:flex flex-wrap items-center gap-gutter-xs pt-gutter-xs">
              {['React.js', 'Flutter', 'Spring Boot'].map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ y: -2 }}
                  className="px-3 py-1 rounded-full bg-surface-container border-2 border-outline font-mono text-label-sm text-on-surface"
                >
                  {tech}
                </motion.span>
              ))}
              <motion.span
                whileHover={{ y: -2 }}
                className="px-3 py-1 rounded-full bg-tertiary border-2 border-outline font-mono text-label-sm text-on-tertiary"
              >
                GSAP + Motion
              </motion.span>
            </div>
          </motion.div>
          </Tilt3DCard>
        </motion.div>
      </div>
    </section>
  );
};
