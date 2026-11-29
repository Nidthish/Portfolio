import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { Tilt3DCard } from './MotionPrimitives';

export const AchievementsSection: React.FC = () => {
  return (
    <section
      id="achievements"
      className="border-t-2 border-outline nb-dots-cream py-10 sm:py-section-lg reveal-section"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col gap-6 sm:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm text-on-surface bg-primary px-3 py-1 border-2 border-outline rounded self-start uppercase">
              Achievements &amp; Learning
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-lg text-on-surface">
              Competitions, Hackathons &amp; Workshops
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            Hands-on problem solving across technical symposiums, internal hackathon prototyping, and industry workshops.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <Tilt3DCard strength={6} className="h-full">
                <article className="h-full nb-shadow bg-surface-container border-2 border-outline rounded-md p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`font-mono text-label-sm ${item.badgeColor} px-2.5 py-0.5 border border-outline rounded`}
                    >
                      {item.badge}
                    </span>
                    <Award className="w-5 h-5 text-on-surface shrink-0" aria-hidden="true" />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-title-lg text-on-surface">{item.title}</h3>
                    <p className="font-mono text-label-md text-on-surface-variant">{item.subtitle}</p>
                  </div>

                  <ul className="flex flex-col gap-gutter-xs pt-gutter-xs border-t-2 border-outline">
                    {item.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-gutter-sm text-body-md text-on-surface">
                        <CheckCircle2 className="w-4 h-4 mt-1 text-on-surface shrink-0" aria-hidden="true" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
