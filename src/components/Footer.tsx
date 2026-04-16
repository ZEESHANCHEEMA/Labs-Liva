'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { navLinks, legalLinks, socialLinks, footerServicesList } from '@/constants';
import AnimatedCtaButton from '@/components/ui/AnimatedCtaButton';

const Footer = () => {
  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-page relative overflow-hidden border-t border-[var(--border-default)]">
      <div className="absolute top-0 right-0 left-0 h-px bg-linear-to-r from-transparent via-[var(--devsoul-primary)]/20 to-transparent" />

      {/* CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden border-b border-[var(--border-default)] px-6 py-16 md:py-20"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 80% at 50% 50%, var(--orb-blue) 0%, transparent 60%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl text-center">
          <p className="text-lo mb-5 text-[10px] font-medium tracking-[0.3em] uppercase">
            Ready to build?
          </p>
          <h2
            className="text-hi mb-8 text-[clamp(2rem,5vw,4.5rem)] leading-none font-black tracking-[-0.04em]"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            Your next system starts <span className="text-gradient">here.</span>
          </h2>
          <AnimatedCtaButton
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#contact');
            }}
            size="lg"
            buttonClassName="text-sm md:px-10 md:py-5"
          >
            Start a Project
            <ArrowUpRight size={16} aria-hidden="true" />
          </AnimatedCtaButton>
        </div>
      </motion.div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-14 grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-5 flex items-center gap-2">
              <span className="relative flex h-8 w-8 items-center justify-center">
                <span className="absolute inset-0 rounded-lg bg-linear-to-br from-[var(--devsoul-primary)] via-[var(--color-secondary)] to-[var(--color-accent)] opacity-80" />
                <span className="relative text-[11px] font-black tracking-tight text-white">
                  LL
                </span>
              </span>
              <span
                className="text-hi text-sm font-black tracking-[0.15em] uppercase"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                Labs Liva
              </span>
            </div>
            <p className="text-lo mb-6 max-w-[200px] text-xs leading-relaxed">
              Elite software engineering for companies that demand excellence.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="glass text-lo hover:text-hi flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-default)] transition-all duration-200 hover:border-[var(--border-hover)]"
                  >
                    <Icon size={13} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-1">
            <h3 className="text-lo mb-5 text-[10px] font-semibold tracking-[0.25em] uppercase">
              Navigation
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith('/#') ? (
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href.slice(1));
                      }}
                      className="text-md hover:text-hi text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-md hover:text-hi text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-1">
            <h3 className="text-lo mb-5 text-[10px] font-semibold tracking-[0.25em] uppercase">
              Services
            </h3>
            <ul className="space-y-3">
              {footerServicesList.map((s) => (
                <li key={s}>
                  <span className="text-lo text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-1">
            <h3 className="text-lo mb-5 text-[10px] font-semibold tracking-[0.25em] uppercase">
              Contact
            </h3>
            <div className="space-y-4">
              <div>
                <div className="text-lo mb-1 text-[10px] tracking-[0.15em] uppercase">Email</div>
                <a
                  href="mailto:support@labsliva.com"
                  className="text-md hover:text-hi text-sm transition-colors duration-200"
                >
                  support@labsliva.com
                </a>
              </div>
              <div>
                <div className="text-lo mb-1 text-[10px] tracking-[0.15em] uppercase">
                  Response Time
                </div>
                <span className="text-md text-sm">Within 24 hours</span>
              </div>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--devsoul-primary)]/20 bg-[var(--devsoul-primary)]/[0.06] px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-[var(--devsoul-primary)] uppercase">
                  <span className="animate-glow-pulse h-1.5 w-1.5 rounded-full bg-[var(--devsoul-primary)]" />
                  Accepting Projects
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--border-default)] pt-8 sm:flex-row">
          <p className="text-lo text-[11px]">
            © {new Date().getFullYear()} Labs Liva. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {legalLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-lo hover:text-md text-[11px] transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
