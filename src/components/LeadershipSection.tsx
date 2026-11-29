import React from 'react';
import { motion } from 'framer-motion';
import { CheckSquare } from 'lucide-react';
import { LEADERSHIP_EVENTS, LEADERSHIP_RESPONSIBILITIES } from '../data/portfolio';
import { Tilt3DCard } from './MotionPrimitives';

export const LeadershipSection: React.FC = () => {
  return (
    <section
      id="leadership"
      className="border-t-2 border-outline nb-dots-yellow py-section-sm sm:py-section-lg reveal-section"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm text-on-surface bg-surface-container px-3 py-1 border-2 border-outline rounded self-start uppercase">
              Leadership &amp; Community
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-lg text-on-primary text-balance">
              Beyond Code. Leading People. Creating Impact.
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            className="lg:col-span-4 nb-shadow bg-surface-container border-2 border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-xs"
          >
            <span className="font-mono text-label-sm bg-tertiary px-2 py-0.5 border border-outline rounded self-start uppercase">
              PRESIDENT
            </span>
            <p className="font-headline text-title-lg text-on-surface">
              Institution of Engineers (India) — CSE Chapter
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <Tilt3DCard strength={6} className="lg:col-span-6">
          <div className="h-full nb-shadow bg-surface-container border-2 border-outline rounded-md overflow-hidden flex flex-col">
            <div className="aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden border-b-2 border-outline bg-surface">
              <img
                src="/images/iei-president.jpg"
                alt="Inauguration of IEI-CSE Students' Branch at Saranathan College of Engineering"
                loading="lazy"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-surface-enter"
              />
            </div>
            <div className="p-gutter-md bg-surface-container flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-label-sm bg-primary px-2.5 py-0.5 border border-outline rounded uppercase">
                IEI-CSE INAUGURATION
              </span>
              <span className="font-mono text-label-sm text-on-surface-variant">
                Saranathan College of Engineering
              </span>
            </div>
          </div>
          </Tilt3DCard>

          <div className="lg:col-span-6 nb-shadow bg-surface-container border-2 border-outline rounded-md p-gutter-lg sm:p-gutter-xl flex flex-col justify-center gap-gutter-md">
            <span className="font-mono text-label-sm bg-mint px-2.5 py-0.5 border border-outline rounded self-start uppercase">
              CHAPTER LEADERSHIP
            </span>
            <p className="font-body text-body-lg text-on-surface text-pretty">
              As President of the IEI CSE Chapter, I have taken an active role in organizing events, coordinating students, leading chapter activities, and creating opportunities for student engagement.
            </p>
          </div>
        </div>

        {/* Event Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
          {LEADERSHIP_EVENTS.map((event, idx) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="nb-shadow bg-surface-container border-2 border-outline rounded-md overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden border-b-2 border-outline bg-surface">
                <img
                  src={event.image}
                  alt={event.alt}
                  loading="lazy"
                  className={`w-full h-full object-cover ${
                    event.id === 'welcome' ? 'object-[50%_45%]' : 'object-center'
                  } hover:scale-105 transition-transform duration-surface-enter`}
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span
                  className={`font-mono text-label-sm ${event.badgeColor} px-2.5 py-0.5 border border-outline rounded self-start`}
                >
                  {event.badge}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">{event.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{event.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional Leadership Responsibilities (Desktop/Tablet) */}
        <div className="hidden sm:grid nb-shadow bg-surface-container border-2 border-outline rounded-md p-gutter-lg grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {LEADERSHIP_RESPONSIBILITIES.map((item) => (
            <div key={item} className="flex items-center gap-gutter-sm">
              <CheckSquare className="w-5 h-5 text-on-surface shrink-0" aria-hidden="true" />
              <span className="text-body-md text-on-surface font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
