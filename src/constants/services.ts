import type { LucideIcon } from 'lucide-react';
import {
  Globe,
  Layers,
  Building2,
  Smartphone,
  Zap,
  LayoutDashboard,
  ShieldCheck,
  Code2,
  Monitor,
  Database,
  Settings2,
  Users,
} from 'lucide-react';

/* ── Homepage service cards (WhatWeBuild) ── */

export type ServiceCard = {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: string;
  iconColor: string;
  border: string;
  glow: string;
};

export const serviceCards: ServiceCard[] = [
  {
    icon: Globe,
    title: 'Full-Stack Web Apps',
    description:
      'End-to-end web systems engineered for scale, speed, and long-term maintainability. From architecture to deployment.',
    accent: 'from-[var(--devsoul-primary)]/12 to-[var(--devsoul-primary)]/0',
    iconColor: 'text-[var(--devsoul-primary)]',
    border: 'hover:border-[color:var(--devsoul-primary)]/25',
    glow: 'hover:shadow-[0_0_40px_rgba(32,209,140,0.12)]',
  },
  {
    icon: Layers,
    title: 'SaaS Platforms',
    description:
      'Revenue-generating software products with multi-tenant architecture, subscription billing, and analytics dashboards.',
    accent: 'from-[var(--color-secondary)]/12 to-[var(--color-secondary)]/0',
    iconColor: 'text-[var(--color-secondary)]',
    border: 'hover:border-[color:var(--color-secondary)]/25',
    glow: 'hover:shadow-[0_0_40px_rgba(14,165,233,0.12)]',
  },
  {
    icon: Building2,
    title: 'Enterprise Systems',
    description:
      'Complex business logic, third-party integrations, and workflow automation for organisations at scale.',
    accent: 'from-[var(--color-accent)]/12 to-[var(--color-accent)]/0',
    iconColor: 'text-[var(--color-accent)]',
    border: 'hover:border-[color:var(--color-accent)]/25',
    glow: 'hover:shadow-[0_0_40px_rgba(245,158,11,0.12)]',
  },
  {
    icon: Smartphone,
    title: 'Mobile Applications',
    description:
      'Cross-platform React Native apps for iOS and Android. Native performance. Single codebase. App Store ready.',
    accent: 'from-[var(--color-secondary)]/12 to-[var(--devsoul-primary)]/0',
    iconColor: 'text-[var(--color-secondary)]',
    border: 'hover:border-[color:var(--color-secondary)]/25',
    glow: 'hover:shadow-[0_0_40px_rgba(14,165,233,0.1)]',
  },
  {
    icon: Zap,
    title: 'Real-Time Systems',
    description:
      'WebSocket-powered live dashboards, multiplayer features, event-driven architectures, and instant data sync.',
    accent: 'from-[var(--color-accent)]/12 to-[var(--color-accent)]/0',
    iconColor: 'text-[var(--color-accent)]',
    border: 'hover:border-[color:var(--color-accent)]/25',
    glow: 'hover:shadow-[0_0_40px_rgba(245,158,11,0.12)]',
  },
  {
    icon: LayoutDashboard,
    title: 'CRM & Internal Tools',
    description:
      'Custom management platforms built to your exact workflow. Replace generic tools with precision-built systems.',
    accent: 'from-[var(--devsoul-primary)]/10 to-[var(--color-secondary)]/0',
    iconColor: 'text-[var(--devsoul-primary)]',
    border: 'hover:border-[color:var(--devsoul-primary)]/25',
    glow: 'hover:shadow-[0_0_40px_rgba(32,209,140,0.1)]',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Role Systems',
    description:
      'Multi-tier authentication, RBAC, SSO integration, and enterprise-grade security patterns from day one.',
    accent: 'from-[var(--color-accent)]/10 to-[var(--color-secondary)]/0',
    iconColor: 'text-[var(--color-accent)]',
    border: 'hover:border-[color:var(--color-accent)]/25',
    glow: 'hover:shadow-[0_0_40px_rgba(245,158,11,0.1)]',
  },
  {
    icon: Code2,
    title: 'Custom APIs',
    description:
      'GraphQL and REST APIs engineered for scale, designed for developer experience, and documented to production standard.',
    accent: 'from-[var(--color-secondary)]/10 to-[var(--color-accent)]/0',
    iconColor: 'text-[var(--color-secondary)]',
    border: 'hover:border-[color:var(--color-secondary)]/25',
    glow: 'hover:shadow-[0_0_40px_rgba(14,165,233,0.1)]',
  },
  {
    icon: Monitor,
    title: 'Desktop Applications',
    description:
      'Electron-powered cross-platform desktop software with the full power of web technologies in a native shell.',
    accent: 'from-[var(--devsoul-primary)]/10 to-[var(--color-secondary)]/0',
    iconColor: 'text-[var(--devsoul-primary)]',
    border: 'hover:border-[color:var(--devsoul-primary)]/25',
    glow: 'hover:shadow-[0_0_40px_rgba(32,209,140,0.1)]',
  },
];

export const serviceCardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] as const } },
};

/* ── Services page detailed list (ServicesList) ── */

export type ServiceDetail = {
  icon: LucideIcon;
  title: string;
  tagline: string;
  body: string;
  stack: string[];
  accent: string;
};

export const serviceDetails: ServiceDetail[] = [
  {
    icon: Globe,
    title: 'Full-Stack Web Applications',
    tagline: 'End-to-end systems engineered for scale.',
    body: 'We architect and build complete web applications from database schema to UI. Monorepos, microservices, or serverless — we choose the right pattern for your workload, not the one we find easiest.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    accent: '#0EA5E9',
  },
  {
    icon: Layers,
    title: 'SaaS Platforms',
    tagline: 'Revenue-generating software, built to last.',
    body: 'Multi-tenant architecture, subscription billing, usage metering, onboarding flows, and analytics dashboards. We build the infrastructure for recurring revenue, not just the front-end.',
    stack: ['Next.js', 'Stripe', 'Prisma', 'PostgreSQL', 'tRPC'],
    accent: '#20D18C',
  },
  {
    icon: Building2,
    title: 'Enterprise Systems',
    tagline: 'Complex logic. Zero shortcuts.',
    body: 'Business process automation, legacy system integration, ERP connectors, and high-volume workflows. We handle enterprise complexity without adding unnecessary abstraction layers.',
    stack: ['Node.js', 'GraphQL', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
    accent: '#0EA5E9',
  },
  {
    icon: LayoutDashboard,
    title: 'Admin Dashboards & Internal Tools',
    tagline: 'Precision-built for your exact workflow.',
    body: 'Custom management platforms that replace five generic tools with one. Role-based access, audit logs, bulk operations, and real-time data. Built around how your team actually works.',
    stack: ['Next.js', 'TypeScript', 'Recharts', 'PostgreSQL', 'Prisma'],
    accent: '#F59E0B',
  },
  {
    icon: Users,
    title: 'CRM & Task Management Systems',
    tagline: 'Tools your team will actually use.',
    body: 'Custom CRMs, project management platforms, and collaboration tools engineered to your pipeline. No square-peg-round-hole fits — every workflow is yours.',
    stack: ['Next.js', 'WebSockets', 'PostgreSQL', 'Prisma', 'Redis'],
    accent: '#20D18C',
  },
  {
    icon: Smartphone,
    title: 'Mobile Applications',
    tagline: 'Native performance. One codebase.',
    body: 'Cross-platform React Native apps for iOS and Android. App Store and Play Store optimised, with native gesture handling, push notifications, offline support, and deep linking.',
    stack: ['React Native', 'Expo', 'TypeScript', 'iOS', 'Android'],
    accent: '#20D18C',
  },
  {
    icon: Zap,
    title: 'Real-Time Systems',
    tagline: 'Live data. Zero latency.',
    body: 'WebSocket-powered dashboards, multiplayer features, collaborative editors, live fleet tracking, and event-driven architectures. We build systems where stale data is unacceptable.',
    stack: ['WebSockets', 'Redis Pub/Sub', 'Node.js', 'Socket.io'],
    accent: '#F59E0B',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Backend Systems',
    tagline: 'Security is architecture, not an add-on.',
    body: 'Multi-tier authentication, RBAC, SSO with SAML and OAuth 2.0, API gateway patterns, secrets management, and HIPAA/SOC 2 compliance pathways. Built secure from the first commit.',
    stack: ['Auth.js', 'JWT', 'OAuth 2.0', 'RBAC', 'AWS IAM'],
    accent: '#F59E0B',
  },
  {
    icon: Code2,
    title: 'Custom APIs',
    tagline: 'Scalable interfaces. Developer-grade docs.',
    body: 'RESTful and GraphQL APIs engineered for scale, versioned correctly, documented to OpenAPI 3.0 standard, and tested to production confidence levels. SDKs and client libraries on request.',
    stack: ['GraphQL', 'REST', 'OpenAPI', 'Node.js', 'Prisma'],
    accent: '#0EA5E9',
  },
  {
    icon: Database,
    title: 'Database Architecture',
    tagline: 'Data that survives growth.',
    body: 'Schema design, indexing strategy, query optimisation, replication, partitioning, and migration planning. We turn database bottlenecks into competitive advantages.',
    stack: ['PostgreSQL', 'MySQL', 'Redis', 'MongoDB', 'Prisma'],
    accent: '#20D18C',
  },
  {
    icon: Settings2,
    title: 'DevOps & Infrastructure',
    tagline: 'Ship with confidence. Scale without friction.',
    body: 'CI/CD pipelines, containerisation, Kubernetes orchestration, infrastructure as code, observability stacks (logs, metrics, traces), and zero-downtime deployment strategies.',
    stack: ['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Datadog'],
    accent: '#0EA5E9',
  },
  {
    icon: Monitor,
    title: 'Desktop Applications',
    tagline: 'Web power in a native shell.',
    body: 'Electron-powered cross-platform desktop applications that bring full web technology capabilities to macOS, Windows, and Linux. Native file system, notifications, and OS integrations included.',
    stack: ['Electron', 'React', 'TypeScript', 'Node.js'],
    accent: '#20D18C',
  },
];
