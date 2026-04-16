import { Github, Linkedin, Twitter, Dribbble } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Process', href: '/#process' },
  { label: 'Contact', href: '/#contact' },
];

export const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
];

export const socialLinks: { icon: LucideIcon; href: string; label: string }[] = [
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter / X' },
  { icon: Dribbble, href: '#', label: 'Dribbble' },
];

export const footerServicesList = [
  'Web Applications',
  'SaaS Platforms',
  'Enterprise Systems',
  'Mobile Apps',
  'Real-Time Systems',
  'Desktop Apps',
];
