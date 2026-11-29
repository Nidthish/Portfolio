import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { ERP_MODULES, MASALA_SCREENSHOTS } from '../data/portfolio';
import { MagneticWrapper } from './MotionPrimitives';

interface ProjectsSectionProps {
  onOpenCaseStudy: (id: 'cakiess' | 'lollipop' | 'masala' | 'nearby') => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenCaseStudy }) => {
  const [activeErpTab, setActiveErpTab] = useState<string>('billing');
  const [activeMasalaScreen, setActiveMasalaScreen] = useState<string>(MASALA_SCREENSHOTS[0].id);
  const activeModule = ERP_MODULES.find((m) => m.id === activeErpTab) ?? ERP_MODULES[0];
  const activeScreen =
    MASALA_SCREENSHOTS.find((s) => s.id === activeMasalaScreen) ?? MASALA_SCREENSHOTS[0];

  return (
    <section
      id="projects"
      className="border-t-2 border-outline nb-dots-cream py-10 sm:py-section-lg reveal-section"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col gap-7 sm:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-label-sm text-on-surface bg-mint px-3 py-1 border-2 border-outline rounded self-start uppercase">
            Featured Work
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-lg text-on-surface">
            Real-World Software &amp; Case Studies
          </h2>
        </div>

        {/* PROJECT 01: CAKIESS */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="nb-shadow-lg bg-surface-container border-2 border-outline rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          <a
            href="https://www.cakiess.in"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Cakiess live website in a new tab"
            className="lg:col-span-7 bg-surface-container-low border-b-2 lg:border-b-0 lg:border-r-2 border-outline flex items-center justify-center p-gutter-sm sm:p-gutter-md overflow-hidden group cursor-pointer"
          >
            <img
              src="/images/cakiess-preview.png"
              alt="Cakiess e-commerce website screenshot"
              loading="lazy"
              className="w-full aspect-[16/10] object-contain rounded-sm border border-outline/20 group-hover:scale-[1.02] transition-transform duration-surface-enter"
            />
          </a>

          <div className="lg:col-span-5 p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-mono text-label-sm text-on-surface bg-primary px-2.5 py-0.5 border border-outline rounded">
                  PROJECT 01 · E-COMMERCE
                </span>
                <span className="px-2.5 py-1 rounded-full bg-tertiary border-2 border-outline font-mono text-label-sm text-on-tertiary">
                  FLAGSHIP
                </span>
              </div>

              <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface">
                Cakiess
              </h3>

              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                A modern cake and bakery e-commerce platform developed to provide customers with an online cake-shopping and ordering experience — complete with a dedicated Flutter delivery mobile app for order dispatch and live delivery updates.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs font-body text-body-md text-on-surface">
                {[
                  'Product catalogue',
                  'Cake product pages',
                  'Shopping cart & checkout',
                  'Order tracking',
                  'Flutter delivery mobile app',
                  'Notifications & Admin app',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-gutter-xs">
                    <span className="w-2 h-2 rounded-full bg-primary border border-outline shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                {['Next.js', 'PostgreSQL', 'Prisma', 'Firebase', 'Flutter', 'Vercel', 'Cloudflare R2'].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-surface-container-low border-2 border-outline font-mono text-label-sm"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-md border-t-2 border-outline">
              <MagneticWrapper>
                <a
                  href="https://www.cakiess.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-shadow-sm inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-full bg-primary text-on-primary border-2 border-outline font-label text-label-lg hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform"
                >
                  <span>Visit cakiess.in</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>

              <button
                type="button"
                onClick={() => onOpenCaseStudy('cakiess')}
                className="nb-shadow-sm inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-full bg-surface-container border-2 border-outline text-on-surface font-label text-label-lg hover:bg-secondary transition-colors"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Read Case Study</span>
              </button>
            </div>
          </div>
        </motion.article>

        {/* PROJECT 02: LOLLIPOP CAKE SHOP */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="nb-shadow-lg bg-surface-container border-2 border-outline rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-5 p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg order-2 lg:order-1">
            <div className="flex flex-col gap-gutter-md">
              <span className="font-mono text-label-sm text-on-surface bg-secondary px-2.5 py-0.5 border border-outline rounded self-start">
                PROJECT 02 · E-COMMERCE
              </span>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface">
                Lollipop Cake Shop
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                A custom cake-shop e-commerce website developed to provide an online shopping experience for a cake business, paired with a dedicated Flutter delivery mobile app for managing order dispatches and real-time delivery status updates.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs font-body text-body-md text-on-surface">
                {[
                  'Website development',
                  'Product presentation',
                  'Responsive layouts',
                  'Shopping & checkout flow',
                  'Flutter delivery mobile app',
                  'Live delivery status sync',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-gutter-xs">
                    <span className="w-2 h-2 rounded-full bg-secondary border border-outline shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                {['Next.js / React', 'Flutter (Delivery App)', 'Responsive UI', 'E-Commerce Flow'].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full bg-surface-container-low border-2 border-outline font-mono text-label-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-md border-t-2 border-outline">
              <MagneticWrapper>
                <a
                  href="https://www.lollipopcakeshop.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-shadow-sm inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-full bg-primary text-on-primary border-2 border-outline font-label text-label-lg hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform"
                >
                  <span>Visit lollipopcakeshop.in</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>

              <button
                type="button"
                onClick={() => onOpenCaseStudy('lollipop')}
                className="nb-shadow-sm inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-full bg-surface-container border-2 border-outline text-on-surface font-label text-label-lg hover:bg-mint transition-colors"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>View Presentation</span>
              </button>
            </div>
          </div>

          <a
            href="https://www.lollipopcakeshop.in"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Lollipop Cake Shop live website in a new tab"
            className="lg:col-span-7 bg-surface-container-low border-b-2 lg:border-b-0 lg:border-l-2 border-outline flex items-center justify-center p-gutter-sm sm:p-gutter-md overflow-hidden order-1 lg:order-2 group cursor-pointer"
          >
            <img
              src="/images/lollipop-preview.png"
              alt="Lollipop Cake Shop website screenshot"
              loading="lazy"
              className="w-full aspect-[16/10] object-contain rounded-sm border border-outline/20 group-hover:scale-[1.02] transition-transform duration-surface-enter"
            />
          </a>
        </motion.article>

        {/* PROJECT 03: MASALA COMPANY BILLING & BUSINESS MANAGEMENT SYSTEM */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.5 }}
          className="nb-shadow-lg bg-surface-container border-2 border-outline rounded-lg p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-mono text-label-sm text-on-surface bg-mint px-2.5 py-0.5 border border-outline rounded">
                  PROJECT 03 · FLUTTER BUSINESS SOFTWARE
                </span>
                <span className="px-2.5 py-1 rounded-full bg-primary border-2 border-outline font-mono text-label-sm text-on-primary">
                  COMPREHENSIVE ERP
                </span>
              </div>

              <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface">
                SmartBill — Masala Company Billing &amp; Business Management Platform
              </h3>

              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                A comprehensive Flutter billing and business analytics platform developed as part of a team with Sriram G, Nidthish S, and M. Yogesh Waran — unifying GST billing, A4/A5 PDF invoices, product &amp; stock alerts, date-based analysis, and PDF/Excel exports in one operational workflow.
              </p>

              <div className="flex flex-wrap gap-gutter-xs">
                {['Flutter', 'Dart', 'GST Billing', 'A4/A5 PDF & Excel', 'Inventory Alerts', 'Sales Analytics'].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-surface-container-low border-2 border-outline font-mono text-label-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy('masala')}
                  className="nb-shadow-sm inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-full bg-surface-container border-2 border-outline text-on-surface font-label text-label-lg hover:bg-primary transition-colors"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Read Full Case Study</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
              <div className="nb-shadow bg-surface border-2 border-outline rounded-md overflow-hidden">
                <div className="aspect-[16/9] w-full overflow-hidden bg-white flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeScreen.id}
                      src={activeScreen.src}
                      alt={activeScreen.alt}
                      initial={{ opacity: 0.4, scale: 0.99 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.4 }}
                      transition={{ duration: 0.2 }}
                      className="w-full h-full object-contain"
                    />
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex sm:flex-wrap items-center gap-2 overflow-x-auto pb-1">
                {MASALA_SCREENSHOTS.map((screen) => {
                  const isActive = screen.id === activeScreen.id;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => setActiveMasalaScreen(screen.id)}
                      className="relative px-2.5 py-1 rounded-full border border-outline font-mono text-label-sm transition-colors shrink-0"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="masala-screen-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-mint border-2 border-outline -z-0"
                        />
                      )}
                      <span className={`relative z-10 ${isActive ? 'text-on-mint font-semibold' : 'text-on-surface'}`}>
                        {screen.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive 5-Module Explorer */}
          <div className="border-t-2 border-outline pt-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex sm:flex-wrap items-center gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Masala ERP Modules">
              {ERP_MODULES.map((mod) => {
                const isActive = mod.id === activeErpTab;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveErpTab(mod.id)}
                    className="relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border-2 border-outline font-label text-label-sm sm:text-label-md transition-colors bg-surface-container shrink-0"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="erp-active-tab"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-primary nb-shadow-sm"
                      />
                    )}
                    <span className={`relative z-10 ${isActive ? 'text-on-primary' : 'text-on-surface'}`}>
                      {mod.tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className={`bg-surface-container-low border-2 border-outline rounded-md p-gutter-lg grid grid-cols-1 sm:grid-cols-2 ${
                  activeModule.cards.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                } gap-gutter-md`}
              >
                {activeModule.cards.map((card) => (
                  <div key={card.title} className="flex flex-col gap-gutter-xs">
                    <span
                      className={`font-mono text-label-sm ${activeModule.accentBg} px-2 py-0.5 border border-outline rounded self-start`}
                    >
                      {card.tag}
                    </span>
                    <h4 className="font-headline text-title-md text-on-surface">{card.title}</h4>
                    <p className="text-body-md text-on-surface-variant">{card.description}</p>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.article>

        {/* PROJECT 04: NEARBY APP FINDER + JOB TRACKER */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="nb-shadow-lg bg-surface-container border-2 border-outline rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-6 bg-surface-container-low border-b-2 lg:border-b-0 lg:border-r-2 border-outline flex items-center justify-center p-gutter-sm sm:p-gutter-md overflow-hidden">
            <img
              src="/images/nearby-app-preview.jpg"
              alt="Nearby App Finder and Job Tracker mobile application preview"
              loading="lazy"
              className="w-full aspect-[16/9] object-contain rounded-sm hover:scale-[1.02] transition-transform duration-surface-enter"
            />
          </div>

          <div className="lg:col-span-6 p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-mono text-label-sm text-on-surface bg-tertiary px-2.5 py-0.5 border border-outline rounded">
                  PROJECT 04 · MOBILE &amp; BACKEND
                </span>
                <span className="px-2.5 py-1 rounded-full bg-surface-container-low border-2 border-outline font-mono text-label-sm">
                  2026 — IN PROGRESS
                </span>
              </div>

              <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface">
                Nearby App Finder + Job Tracker
              </h3>

              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                A cross-platform Flutter mobile application powered by Spring Boot REST APIs and MySQL — enabling users to discover nearby local jobs and services, create and publish job listings, and track their application pipeline from applied to offer.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs font-body text-body-md text-on-surface">
                {[
                  'Location-based nearby job discovery',
                  'Create & publish job listings',
                  'Category & radius search filters',
                  'End-to-end application status tracker',
                  'Spring Boot REST API integration',
                  'MySQL relational persistence',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-gutter-xs">
                    <span className="w-2 h-2 rounded-full bg-tertiary border border-outline shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-gutter-xs">
                {['Flutter', 'Spring Boot', 'REST APIs', 'MySQL'].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full bg-surface-container-low border-2 border-outline font-mono text-label-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-gutter-md border-t-2 border-outline">
              <button
                type="button"
                onClick={() => onOpenCaseStudy('nearby')}
                className="nb-shadow-sm inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-full bg-surface-container border-2 border-outline text-label-lg font-label text-on-surface hover:bg-primary transition-colors"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Read Architecture &amp; Flow</span>
              </button>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
};
