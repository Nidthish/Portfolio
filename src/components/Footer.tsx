import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t-2 border-outline bg-surface py-gutter-xl">
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <p className="font-body text-body-md text-on-surface font-medium text-center sm:text-left">
          © 2026 {PROFILE.name} · {PROFILE.location}
        </p>

        <div className="flex items-center gap-gutter-lg">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-on-surface hover:underline"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-on-surface hover:underline"
          >
            LinkedIn
          </a>
          <a
            href="#top"
            className="nb-shadow-sm inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-primary border-2 border-outline font-label text-label-md text-on-primary hover:-translate-y-0.5 transition-transform"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};
