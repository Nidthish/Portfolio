import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { CASE_STUDIES, PROFILE } from '../data/portfolio';

export type ModalKey = keyof typeof CASE_STUDIES | null;

interface CaseStudyModalProps {
  modalKey: ModalKey;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ modalKey, onClose }) => {
  const data = modalKey ? CASE_STUDIES[modalKey] : null;

  useEffect(() => {
    if (!modalKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalKey, onClose]);

  return (
    <AnimatePresence>
      {data && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 bg-on-surface/65 backdrop-blur-xs flex items-center justify-center p-gutter-md sm:p-gutter-lg"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="nb-shadow-lg bg-surface-container border-2 border-outline rounded-lg max-w-2xl w-full p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-gutter-md">
              <div>
                <span className="font-mono text-label-sm bg-primary px-2.5 py-0.5 border border-outline rounded uppercase">
                  {data.eyebrow}
                </span>
                <h3 id="modal-title" className="font-headline text-headline-md text-on-surface mt-2">
                  {data.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="nb-shadow-sm inline-flex items-center justify-center w-10 h-10 rounded-full bg-tertiary border-2 border-outline text-on-tertiary shrink-0 hover:scale-105 transition-transform"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="font-body text-body-md text-on-surface-variant flex flex-col gap-gutter-md">
              <p className="text-on-surface">{data.summary}</p>

              <div className="bg-surface-container-low border-2 border-outline rounded-md p-gutter-md">
                <p className="font-mono text-label-sm uppercase text-on-surface mb-1">Architecture &amp; Scope</p>
                <p>{data.architecture}</p>
              </div>

              <div>
                <p className="font-mono text-label-sm uppercase text-on-surface mb-2">Key Deliverables</p>
                <ul className="flex flex-col gap-gutter-xs">
                  {data.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-gutter-sm text-on-surface">
                      <CheckCircle2 className="w-4 h-4 mt-1 text-on-surface shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-label-sm uppercase text-on-surface mb-2">Technologies</p>
                <div className="flex flex-wrap gap-gutter-xs">
                  {data.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-surface-container-low border-2 border-outline font-mono text-label-sm text-on-surface"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm border-t-2 border-outline">
                {data.liveUrl && (
                  <a
                    href={data.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nb-shadow-sm inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-full bg-primary text-on-primary border-2 border-outline font-label text-label-lg"
                  >
                    <span>{data.liveLabel ?? 'Visit Live Site'}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {modalKey === 'resume' && (
                  <a
                    href={`mailto:${PROFILE.email}?subject=Resume%20Request%20-%20Nidthish%20Selvam`}
                    className="nb-shadow-sm inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-full bg-primary text-on-primary border-2 border-outline font-label text-label-lg"
                  >
                    <span>Request Full PDF via Email</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
