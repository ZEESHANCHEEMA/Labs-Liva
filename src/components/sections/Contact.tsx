'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ArrowRight, Mail } from 'lucide-react';
import { projectTypes, budgets, initialForm, type FormState } from '@/constants';
import styles from './Contact.module.css';

const FloatingLabel = ({
  label,
  value,
  htmlFor,
  children,
}: {
  label: string;
  value: string;
  htmlFor: string;
  children: React.ReactNode;
}) => {
  const hasValue = value.length > 0;
  return (
    <div className={styles.fieldWrap}>
      <label
        htmlFor={htmlFor}
        className={`${styles.fieldLabel} ${
          hasValue ? styles.fieldLabelRaised : styles.fieldLabelIdle
        }`}
      >
        {label}
      </label>
      {children}
    </div>
  );
};

const Contact = () => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [focused, setFocused] = useState<string | null>(null);

  const inputClass = (name: string) =>
    `${styles.inputBase} ${styles.inputField} ${
      focused === name ? styles.inputFocused : styles.inputIdle
    }`;

  const textareaClass = (name: string) =>
    `${styles.inputBase} ${styles.textareaField} ${
      focused === name ? styles.inputFocused : styles.inputIdle
    }`;

  const update =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    await new Promise((r) => setTimeout(r, 1800));
    setStatus('success');
  };

  return (
    <section id="contact" className="bg-page relative overflow-hidden py-32 md:py-40">
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-125 w-175 -translate-x-1/2"
        style={{
          background: 'radial-gradient(ellipse at center top, var(--orb-cyan) 0%, transparent 60%)',
        }}
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-125 w-125"
        style={{
          background:
            'radial-gradient(circle at bottom right, var(--orb-violet) 0%, transparent 60%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16 text-center"
        >
          <div className="section-label mx-auto mb-6">Get in Touch</div>
          <h2
            className="text-hi mb-6 text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] font-black tracking-[-0.03em]"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            {"Let's Build the "}
            <span className="text-gradient">Next Big Thing</span>
          </h2>
          <p className="text-md mx-auto max-w-lg text-base leading-relaxed">
            Drop us your vision. We will review it within 24 hours and get back to you with a plan.
            No obligations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-5">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-6 lg:col-span-2"
          >
            <a
              href="mailto:support@labsliva.com"
              className="glass card-lift block rounded-2xl border border-[var(--border-default)] p-6 transition-all duration-300 hover:border-[var(--border-hover)]"
            >
              <div className="mb-3 flex items-center gap-3 text-[var(--devsoul-primary)]">
                <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
                  Email Us
                </span>
              </div>
              <div className="text-hi mb-1 text-sm font-semibold">support@labsliva.com</div>
              <div className="text-lo text-xs">Response within 24 hours</div>
            </a>

            <div className="glass rounded-2xl border border-[var(--devsoul-primary)]/10 bg-[var(--devsoul-primary)]/[0.04] p-6">
              <p className="text-lo mb-4 text-xs leading-relaxed">
                Our commitment to every inquiry:
              </p>
              {[
                'No spam, ever',
                'Response within 24 hours',
                'Zero obligation, ever',
                'Full NDA available on request',
              ].map((item) => (
                <div key={item} className="mb-2 flex items-center gap-2.5 last:mb-0">
                  <CheckCircle
                    size={13}
                    className="shrink-0 text-[var(--devsoul-primary)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="text-md text-xs">{item}</span>
                </div>
              ))}
            </div>

            {/* Response time badge */}
            <div className="glass rounded-2xl border border-[var(--border-default)] p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-lo text-[10px] tracking-[0.2em] uppercase">
                  Average Response
                </span>
                <span className="text-xs font-semibold text-[var(--devsoul-primary)]">{'< 4 hours'}</span>
              </div>
              <div className="mb-4 h-px bg-linear-to-r from-[var(--devsoul-primary)]/30 via-[var(--color-secondary)]/30 to-transparent" />
              <p className="text-lo text-xs leading-relaxed">
                Every inquiry is reviewed by an engineer, not a sales rep. You will speak directly
                with the person who will build your product.
              </p>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-3"
          >
            <div
              className={`glass rounded-2xl border border-[var(--border-default)] p-5 sm:p-8 md:p-10 ${styles.formCard}`}
            >
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className={styles.successPanel}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                      className={styles.successBadge}
                    >
                      <CheckCircle
                        size={36}
                        className="text-black"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </motion.div>
                    <h3
                      className="text-hi mb-3 text-2xl font-black"
                      style={{ fontFamily: 'var(--font-space-grotesk)' }}
                    >
                      Message Received.
                    </h3>
                    <p className="text-lo max-w-xs text-sm leading-relaxed">
                      We will review your project and reach out within 24 hours. Keep an eye on your
                      inbox.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <FloatingLabel label="Your Name *" value={form.name} htmlFor="contact-name">
                        <input
                          id="contact-name"
                          type="text"
                          required
                          aria-required="true"
                          value={form.name}
                          onChange={update('name')}
                          onFocus={() => setFocused('name')}
                          onBlur={() => setFocused(null)}
                          className={inputClass('name')}
                          placeholder="Your Name"
                        />
                      </FloatingLabel>
                      <FloatingLabel
                        label="Email Address *"
                        value={form.email}
                        htmlFor="contact-email"
                      >
                        <input
                          id="contact-email"
                          type="email"
                          required
                          aria-required="true"
                          value={form.email}
                          onChange={update('email')}
                          onFocus={() => setFocused('email')}
                          onBlur={() => setFocused(null)}
                          className={inputClass('email')}
                          placeholder="Email Address"
                        />
                      </FloatingLabel>
                    </div>

                    <FloatingLabel
                      label="Company (Optional)"
                      value={form.company}
                      htmlFor="contact-company"
                    >
                      <input
                        id="contact-company"
                        type="text"
                        value={form.company}
                        onChange={update('company')}
                        onFocus={() => setFocused('company')}
                        onBlur={() => setFocused(null)}
                        className={inputClass('company')}
                        placeholder="Company"
                      />
                    </FloatingLabel>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className={styles.fieldWrap}>
                        <label
                          htmlFor="project-type"
                          className={`${styles.fieldLabel} ${styles.fieldLabelRaised}`}
                        >
                          Project Type *
                        </label>
                        <select
                          id="project-type"
                          required
                          aria-required="true"
                          value={form.projectType}
                          onChange={update('projectType')}
                          onFocus={() => setFocused('projectType')}
                          onBlur={() => setFocused(null)}
                          className={`${inputClass('projectType')} ${styles.selectField}`}
                        >
                          <option value="" disabled className="bg-[var(--bg-card-t)]">
                            Select type
                          </option>
                          {projectTypes.map((t) => (
                            <option key={t} value={t} className="bg-[var(--bg-card-t)]">
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className={styles.fieldWrap}>
                        <label
                          htmlFor="budget-range"
                          className={`${styles.fieldLabel} ${styles.fieldLabelRaised}`}
                        >
                          Budget Range
                        </label>
                        <select
                          id="budget-range"
                          value={form.budget}
                          onChange={update('budget')}
                          onFocus={() => setFocused('budget')}
                          onBlur={() => setFocused(null)}
                          className={`${inputClass('budget')} ${styles.selectField}`}
                        >
                          <option value="" disabled className="bg-[var(--bg-card-t)]">
                            Select range
                          </option>
                          {budgets.map((b) => (
                            <option key={b} value={b} className="bg-[var(--bg-card-t)]">
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className={styles.fieldWrap}>
                      <label
                        htmlFor="contact-message"
                        className={`${styles.fieldLabel} ${
                          form.message.length > 0 || focused === 'message'
                            ? styles.textareaLabelRaised
                            : styles.textareaLabelIdle
                        }`}
                      >
                        Project Brief *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        aria-required="true"
                        rows={5}
                        value={form.message}
                        onChange={update('message')}
                        onFocus={() => setFocused('message')}
                        onBlur={() => setFocused(null)}
                        placeholder="Project Brief"
                        className={textareaClass('message')}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className={styles.submitButton}
                    >
                      <span className={styles.submitButtonGlow} />
                      <span className={styles.submitButtonContent}>
                        {status === 'sending' ? (
                          <>
                            <span className={styles.spinner} />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Project Brief
                            <ArrowRight
                              size={15}
                              strokeWidth={2}
                              aria-hidden="true"
                              className={styles.submitIcon}
                            />
                          </>
                        )}
                      </span>
                    </button>

                    <p className="text-lo text-center text-[11px]">
                      By submitting, you agree to our{' '}
                      <a
                        href="#"
                        className="text-md hover:text-hi underline underline-offset-2 transition-colors"
                      >
                        Privacy Policy
                      </a>
                      . No spam, guaranteed.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
