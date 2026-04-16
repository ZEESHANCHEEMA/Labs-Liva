import type { LucideIcon } from 'lucide-react';
import { Code2, Users, Zap, Shield, Clock, TrendingUp } from 'lucide-react';

/* ── AboutMission beliefs ── */

export const beliefs = [
  {
    number: '01',
    title: 'Software is a long game.',
    body: 'Decisions made in week one echo through years of product evolution. We engineer for the product you will have in three years, not just the one you are launching today.',
  },
  {
    number: '02',
    title: 'Excellence is not negotiable.',
    body: 'We do not cut corners. We do not ship anything we would not stake our name on. Every engagement gets our absolute best — because that is the only standard we recognise.',
  },
  {
    number: '03',
    title: 'Transparency creates trust.',
    body: 'No black boxes. No surprise bills. No vague status updates. You get shared task boards, weekly written updates, and direct access to the engineer building your product.',
  },
  {
    number: '04',
    title: 'Performance is a feature.',
    body: 'Slow software drives users away. We treat Lighthouse scores, Core Web Vitals, and query performance as first-class requirements — not polish applied at the end.',
  },
];

/* ── AboutValues core values ── */

export type CoreValue = {
  icon: LucideIcon;
  title: string;
  body: string;
  color: string;
};

export const coreValues: CoreValue[] = [
  {
    icon: Code2,
    title: 'Craft Over Speed',
    body: 'We take the time to do it right. Clean architecture, clear naming, tested logic. The extra days upfront save months of maintenance later.',
    color: 'text-[var(--color-secondary)]',
  },
  {
    icon: Users,
    title: 'Direct Communication',
    body: 'You talk to engineers, not project managers. No translation layer between your vision and the people executing it.',
    color: 'text-[var(--devsoul-primary)]',
  },
  {
    icon: Zap,
    title: 'Obsessive Performance',
    body: 'Every millisecond counts. Every query optimised. Every bundle trimmed. Performance is baked in from the first component.',
    color: 'text-[var(--color-accent)]',
  },
  {
    icon: Shield,
    title: 'Security by Default',
    body: 'Not a compliance checkbox. Security is part of our architecture decisions, our code reviews, and our deployment configs.',
    color: 'text-[var(--devsoul-primary)]',
  },
  {
    icon: Clock,
    title: 'Deadlines are Promises',
    body: 'We scope with buffer. We communicate early if anything shifts. When we give you a date, we hit it. That is the commitment.',
    color: 'text-[var(--color-secondary)]',
  },
  {
    icon: TrendingUp,
    title: 'Think at Scale',
    body: 'We design for 10x the current load by default. No painful rewrites when growth arrives. The architecture handles it because we planned for it.',
    color: 'text-[var(--color-accent)]',
  },
];
