import React from 'react';
import { motion } from 'framer-motion';
import { Database, Globe, Server, Smartphone, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';

const iconMap = {
  Globe,
  Smartphone,
  Server,
  Database,
  Terminal,
};

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="border-t-2 border-outline bg-surface py-10 sm:py-section-lg reveal-section">
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col gap-6 sm:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm text-on-surface bg-tertiary px-3 py-1 border-2 border-outline rounded self-start uppercase">
              Technical Stack
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-lg text-on-surface">
              Tools &amp; Technologies
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            Production technologies across frontend interfaces, cross-platform mobile apps, backend APIs, relational databases, and cloud infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = iconMap[category.iconName];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
                className={`nb-shadow bg-surface-container border-2 border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-md ${
                  category.spanTwo ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between pb-gutter-sm border-b-2 border-outline">
                  <span
                    className={`font-mono text-label-sm text-on-surface ${category.badgeColor} px-2.5 py-0.5 border border-outline rounded`}
                  >
                    {category.code}
                  </span>
                  <Icon className="w-5 h-5 text-on-surface" aria-hidden="true" />
                </div>

                <div className="flex flex-wrap gap-gutter-sm">
                  {category.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.04, y: -2 }}
                      className="px-3 py-1.5 rounded-full bg-surface-container-low border-2 border-outline font-mono text-label-sm text-on-surface hover:bg-primary transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
