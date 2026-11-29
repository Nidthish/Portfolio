import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Layers, Receipt, Store } from 'lucide-react';
import { SERVICES } from '../data/portfolio';

const iconMap = {
  Compass,
  Store,
  Receipt,
  Layers,
};

const accentClassMap = {
  primary: { badge: 'bg-primary text-on-primary', hover: 'hover:bg-primary' },
  secondary: { badge: 'bg-secondary text-on-secondary', hover: 'hover:bg-secondary' },
  mint: { badge: 'bg-mint text-on-mint', hover: 'hover:bg-mint' },
  tertiary: { badge: 'bg-tertiary text-on-tertiary', hover: 'hover:bg-tertiary' },
};

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="border-t-2 border-outline bg-surface py-10 sm:py-section-lg reveal-section">
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col gap-6 sm:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm text-on-surface bg-primary px-3 py-1 border-2 border-outline rounded self-start uppercase">
              Freelance Services
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-lg text-on-surface">
              How I Help Businesses Ship
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            End-to-end software delivery focused on operational reliability, conversion, and clean maintainability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {SERVICES.map((service, idx) => {
            const Icon = iconMap[service.iconName];
            const styles = accentClassMap[service.accentColor];
            return (
              <motion.a
                key={service.title}
                href="#contact"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                whileHover={{ y: -3, x: -2 }}
                className={`nb-shadow bg-surface-container border-2 border-outline rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md ${styles.hover} transition-colors group`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`w-10 h-10 rounded ${styles.badge} border-2 border-outline flex items-center justify-center`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="w-5 h-5 text-on-surface group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-md text-on-surface">{service.title}</h3>
                  <p className="text-body-md text-on-surface-variant group-hover:text-on-surface transition-colors">
                    {service.description}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
