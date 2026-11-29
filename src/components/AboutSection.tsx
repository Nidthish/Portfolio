import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Smartphone, Users } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PROFILE } from '../data/portfolio';
import { Tilt3DCard } from './MotionPrimitives';

const iconMap = {
  Smartphone,
  ShoppingBag,
  Users,
};

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="border-t-2 border-outline nb-dots-cream py-10 sm:py-section-lg reveal-section">
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter-xl items-start">
          <motion.div
            initial={{ opacity: 0, y: 24, rotateY: -6 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <Tilt3DCard strength={7}>
              <div className="nb-shadow-lg bg-surface-container border-2 border-outline rounded-lg overflow-hidden">
              <div className="overflow-hidden border-b-2 border-outline">
                <img
                  src={PROFILE.portraitUrl}
                  onError={(e) => {
                    e.currentTarget.src = PROFILE.portraitFallback;
                  }}
                  alt="Nidthish Selvam — Freelance Full-Stack Developer"
                  loading="lazy"
                  className="w-full h-64 sm:h-96 object-cover object-top hover:scale-105 transition-transform duration-surface-enter"
                />
              </div>
              <div className="p-gutter-lg bg-primary flex flex-col gap-gutter-xs">
                <p className="font-headline text-title-lg text-on-primary">{PROFILE.name}</p>
                <p className="font-mono text-label-sm text-on-primary">{PROFILE.location}</p>
              </div>
            </div>
            </Tilt3DCard>
          </motion.div>

          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col gap-gutter-sm"
            >
              <span className="font-mono text-label-sm text-on-surface bg-secondary px-3 py-1 border-2 border-outline rounded self-start uppercase">
                About Me
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-display-lg text-on-surface text-balance">
                {PROFILE.aboutHeadline}
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty"
            >
              {PROFILE.aboutDescription}
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md pt-gutter-sm">
              {ABOUT_HIGHLIGHTS.map((card, index) => {
                const Icon = iconMap[card.iconName];
                return (
                  <motion.article
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    whileHover={{ y: -4, x: -2 }}
                    className={`nb-shadow ${card.bg} border-2 border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-shadow`}
                  >
                    <Icon className={`w-7 h-7 ${card.text}`} aria-hidden="true" />
                    <h3 className={`font-headline text-title-md ${card.text}`}>{card.title}</h3>
                    <p className={`font-body text-body-md ${card.text} text-pretty`}>{card.description}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
