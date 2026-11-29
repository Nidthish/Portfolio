import React from 'react';
import { motion } from 'framer-motion';
import { JOURNEY_ITEMS, PROCESS_STAGES } from '../data/portfolio';

export const JourneyProcessSection: React.FC = () => {
  return (
    <section id="journey" className="border-t-2 border-outline bg-surface py-10 sm:py-section-lg reveal-section">
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-gutter-xl">
        {/* Journey Timeline */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm text-on-surface bg-secondary px-3 py-1 border-2 border-outline rounded self-start uppercase">
              Background
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Education &amp; Journey
            </h2>
          </div>

          <div className="relative pl-5 sm:pl-6 flex flex-col gap-gutter-md">
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-outline origin-top"
            />
            {JOURNEY_ITEMS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ x: 4 }}
                className="relative nb-shadow bg-surface-container border-2 border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-xs"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] sm:-left-[26px] top-6 w-3.5 h-3.5 rounded-full ${item.badgeColor} border-2 border-outline`}
                />
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className={`font-mono text-label-sm ${item.badgeColor} px-2 py-0.5 border border-outline rounded`}>
                    {item.category}
                  </span>
                  <span className="font-mono text-label-sm text-on-surface-variant">{item.period}</span>
                </div>
                <h3 className="font-headline text-title-lg text-on-surface">{item.title}</h3>
                <p className="text-body-md text-on-surface-variant">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 6-Stage Development Process */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm text-on-surface bg-mint px-3 py-1 border-2 border-outline rounded self-start uppercase">
              Workflow
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              My Development Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {PROCESS_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
                className="nb-shadow bg-surface-container border-2 border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-xs hover:bg-surface-container-low transition-colors"
              >
                <span className={`font-mono text-label-sm ${stage.badgeColor} px-2 py-0.5 border border-outline rounded self-start`}>
                  {stage.step}
                </span>
                <p className="text-body-md text-on-surface">{stage.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
