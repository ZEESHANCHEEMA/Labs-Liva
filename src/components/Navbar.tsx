'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';
import { navLinks } from '@/constants';
import AnimatedCtaButton from '@/components/ui/AnimatedCtaButton';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleHashLink = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith('/#')) return;
    if (pathname === '/') {
      e.preventDefault();
      const id = href.replace('/#', '#');
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? theme === 'dark'
              ? 'navbar-scrolled-dark py-3 backdrop-blur-xl'
              : 'navbar-scrolled-light py-3 backdrop-blur-xl'
            : 'py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2">
            <span className="relative flex h-8 w-8 items-center justify-center">
              <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-[var(--devsoul-primary)] via-[var(--color-secondary)] to-[var(--color-accent)] opacity-80 transition-opacity group-hover:opacity-100" />
              <span className="relative text-[11px] font-black tracking-tight text-white">LL</span>
            </span>
            <span
              className="text-hi text-sm font-black tracking-[0.15em] uppercase"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              Labs Liva
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleHashLink(e, link.href)}
                  className={`group relative text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-200 ${
                    isActive ? 'text-hi' : 'text-lo hover:text-hi'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-linear-to-r from-[var(--devsoul-primary)] to-[var(--color-secondary)] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="glass text-md hover:text-hi flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-200"
            >
              <AnimatePresence mode="wait">
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun size={14} strokeWidth={1.5} aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ scale: 0, rotate: 90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: -90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon size={14} strokeWidth={1.5} aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <AnimatedCtaButton
              href="/#contact"
              onClick={(e) => handleHashLink(e, '/#contact')}
              size="sm"
              wrapperClassName="rounded-md"
              buttonClassName="min-h-10"
            >
              Start a Project
              <span aria-hidden="true">→</span>
            </AnimatedCtaButton>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="glass text-md flex h-9 w-9 items-center justify-center rounded-full"
            >
              {theme === 'dark' ? (
                <Sun size={14} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Moon size={14} strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-1.5 p-2"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="block h-[1px] w-6 origin-center bg-(--text-hi)"
                transition={{ duration: 0.3 }}
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block h-[1px] w-6 bg-(--text-hi)"
                transition={{ duration: 0.2 }}
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="block h-[1px] w-6 origin-center bg-(--text-hi)"
                transition={{ duration: 0.3 }}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-page/95 fixed inset-0 z-40 flex flex-col items-center justify-center backdrop-blur-2xl"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => {
                      handleHashLink(e, link.href);
                      setMenuOpen(false);
                    }}
                    className="text-md hover:text-hi text-3xl font-black tracking-[0.15em] uppercase transition-colors"
                    style={{ fontFamily: 'var(--font-space-grotesk)' }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.07 + 0.1 }}
              >
                <AnimatedCtaButton
                  href="/#contact"
                  onClick={() => setMenuOpen(false)}
                  wrapperClassName="mt-4"
                  buttonClassName="text-sm"
                >
                  Start a Project
                </AnimatedCtaButton>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
