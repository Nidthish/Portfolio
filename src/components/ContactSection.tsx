import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Briefcase, Code2, Mail, MessageCircle, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticWrapper } from './MotionPrimitives';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Portfolio Website');
  const [budget, setBudget] = useState('Below ₹5,000');
  const [customBudget, setCustomBudget] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
    mailtoHref?: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDesc = description.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    const resolvedBudget =
      budget === 'Customized Budget' ? customBudget.trim() || 'Customized Budget' : budget;

    if (!trimmedName || !emailOk || !trimmedDesc || (budget === 'Customized Budget' && !customBudget.trim())) {
      setFeedback({
        type: 'error',
        message:
          budget === 'Customized Budget' && !customBudget.trim()
            ? 'Please enter your customized budget amount along with your name, email, and project description.'
            : 'Please provide your name, a valid email address, and a brief project description.',
      });
      return;
    }

    const subject = `Project Inquiry: ${projectType} (${resolvedBudget}) — ${trimmedName}`;
    const body = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Project Type: ${projectType}`,
      `Budget Range: ${resolvedBudget}`,
      '',
      'Project Description:',
      trimmedDesc,
    ].join('\n');
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          projectType,
          budget: resolvedBudget,
          description: trimmedDesc,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error(data?.error || 'Failed to deliver inquiry');
      }

      setFeedback({
        type: 'success',
        message: `Thanks, ${trimmedName}! Your ${projectType} inquiry (${resolvedBudget}) has been sent to ${PROFILE.email}.`,
      });
      setName('');
      setEmail('');
      setCustomBudget('');
      setDescription('');
    } catch {
      setFeedback({
        type: 'error',
        message: `Could not reach the mail relay right now. Click below to send your pre-filled email directly to ${PROFILE.email}.`,
        mailtoHref,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t-2 border-outline nb-dots-cream py-10 sm:py-section-lg reveal-section"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-gutter-xl">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm text-on-surface bg-tertiary px-3 py-1 border-2 border-outline rounded self-start uppercase">
              Start a Project
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-lg text-on-surface text-balance">
              Let&apos;s Build Something That Matters.
            </h2>
          </div>

          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Have a business idea, a software requirement, or a website project? Let&apos;s turn your vision into a working digital product.
          </p>

          <div className="flex flex-col gap-gutter-md pt-gutter-sm">
            <a
              href={`mailto:${PROFILE.email}`}
              className="nb-shadow-sm bg-surface-container border-2 border-outline rounded-md p-gutter-md flex items-center justify-between hover:bg-primary transition-colors"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <Mail className="w-5 h-5 text-on-surface shrink-0" aria-hidden="true" />
                <span className="font-body text-body-md text-on-surface font-medium truncate">{PROFILE.email}</span>
              </div>
              <ArrowUpRight className="w-5 h-5 text-on-surface shrink-0" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-shadow-sm bg-surface-container border-2 border-outline rounded-md p-gutter-md flex items-center justify-between hover:bg-secondary transition-colors"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <Code2 className="w-5 h-5 text-on-surface shrink-0" aria-hidden="true" />
                <span className="font-body text-body-md text-on-surface font-medium truncate">
                  github.com/Nidthish
                </span>
              </div>
              <ArrowUpRight className="w-5 h-5 text-on-surface shrink-0" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-shadow-sm bg-surface-container border-2 border-outline rounded-md p-gutter-md flex items-center justify-between hover:bg-mint transition-colors"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <Briefcase className="w-5 h-5 text-on-surface shrink-0" aria-hidden="true" />
                <span className="font-body text-body-md text-on-surface font-medium truncate">
                  linkedin.com/in/nidthish
                </span>
              </div>
              <ArrowUpRight className="w-5 h-5 text-on-surface shrink-0" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-shadow-sm bg-surface-container border-2 border-outline rounded-md p-gutter-md flex items-center justify-between hover:bg-tertiary transition-colors"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <MessageCircle className="w-5 h-5 text-on-surface shrink-0" aria-hidden="true" />
                <span className="font-body text-body-md text-on-surface font-medium truncate">
                  WhatsApp · {PROFILE.whatsappDisplay}
                </span>
              </div>
              <ArrowUpRight className="w-5 h-5 text-on-surface shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="nb-shadow-lg bg-surface-container border-2 border-outline rounded-lg p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="nb-shadow-sm w-full rounded bg-surface border-2 border-outline text-on-surface placeholder-on-surface-variant px-4 py-3 text-body-md focus:bg-surface-container-low focus:outline-none focus-visible:ring-2 focus-visible:ring-outline"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="nb-shadow-sm w-full rounded bg-surface border-2 border-outline text-on-surface placeholder-on-surface-variant px-4 py-3 text-body-md focus:bg-surface-container-low focus:outline-none focus-visible:ring-2 focus-visible:ring-outline"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Project Type</span>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="nb-shadow-sm w-full rounded bg-surface border-2 border-outline text-on-surface px-4 py-3 text-body-md focus:bg-surface-container-low focus:outline-none focus-visible:ring-2 focus-visible:ring-outline"
                >
                  <option value="Portfolio Website">Portfolio Website</option>
                  <option value="E-Commerce">E-Commerce</option>
                  <option value="Mobile Apps">Mobile Apps</option>
                  <option value="Desktop Applications">Desktop Applications</option>
                  <option value="Billing Systems">Billing Systems</option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Budget Range</span>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="nb-shadow-sm w-full rounded bg-surface border-2 border-outline text-on-surface px-4 py-3 text-body-md focus:bg-surface-container-low focus:outline-none focus-visible:ring-2 focus-visible:ring-outline"
                >
                  <option value="Below ₹5,000">Below ₹5,000</option>
                  <option value="₹5,000 – ₹10,000">₹5,000 – ₹10,000</option>
                  <option value="₹10,000 – ₹20,000">₹10,000 – ₹20,000</option>
                  <option value="₹30,000 – ₹50,000+">₹30,000 – ₹50,000+</option>
                  <option value="Customized Budget">Customized Budget</option>
                </select>
              </label>
            </div>

            <AnimatePresence>
              {budget === 'Customized Budget' && (
                <motion.label
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex flex-col gap-gutter-xs overflow-hidden"
                >
                  <span className="font-label text-label-md text-on-surface">Customized Budget</span>
                  <input
                    type="text"
                    required
                    value={customBudget}
                    onChange={(e) => setCustomBudget(e.target.value)}
                    placeholder="Enter your budget (e.g., ₹25,000 or $400)"
                    className="nb-shadow-sm w-full rounded bg-surface border-2 border-outline text-on-surface placeholder-on-surface-variant px-4 py-3 text-body-md focus:bg-surface-container-low focus:outline-none focus-visible:ring-2 focus-visible:ring-outline"
                  />
                </motion.label>
              )}
            </AnimatePresence>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">Project Description</span>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell me about your business requirements, timeline, and goals..."
                className="nb-shadow-sm w-full rounded bg-surface border-2 border-outline text-on-surface placeholder-on-surface-variant px-4 py-3 text-body-md focus:bg-surface-container-low focus:outline-none focus-visible:ring-2 focus-visible:ring-outline"
              />
            </label>

            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  role="status"
                  className={`rounded p-gutter-md text-body-md border-2 border-outline flex flex-col gap-2 ${
                    feedback.type === 'success' ? 'bg-mint text-on-mint' : 'bg-error text-on-error'
                  }`}
                >
                  <span>{feedback.message}</span>
                  {feedback.mailtoHref && (
                    <a
                      href={feedback.mailtoHref}
                      className="inline-flex items-center gap-1 underline font-label text-label-md self-start"
                    >
                      <span>Open Email App to Send</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <MagneticWrapper className="w-full sm:w-auto">
                <button
                  type="submit"
                  disabled={submitting}
                  className="nb-shadow-sm w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-6 py-3.5 rounded-full bg-primary text-on-primary border-2 border-outline font-label text-label-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 transition-transform duration-state-change disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>{submitting ? 'Sending Inquiry...' : 'Send Project Inquiry'}</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </MagneticWrapper>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
