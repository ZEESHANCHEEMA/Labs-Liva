import type { LucideIcon } from 'lucide-react';
import { TrendingUp, Shield, Clock, Users, Zap, MessageSquare } from 'lucide-react';

export const commitments = [
  { value: 'Zero', suffix: '', label: 'Compromise policy', decimal: false, raw: null },
  { value: '100', suffix: '%', label: 'Code ownership', decimal: false, raw: 100 },
  { value: 'Your', suffix: '', label: 'Budget. Our best.', decimal: false, raw: null },
  { value: '24/7', suffix: '', label: 'Development pace', decimal: false, raw: null },
];

export type Reason = {
  icon: LucideIcon;
  title: string;
  description: string;
  iconColor: string;
  borderColor: string;
};

export const reasons: Reason[] = [
  {
    icon: Users,
    title: 'Unmatched Standards',
    description:
      'We hold ourselves to a standard most agencies cannot touch. Every line of code, every deployment, every decision — built to be the best. No exceptions.',
    iconColor: 'text-[var(--color-secondary)]',
    borderColor: 'group-hover:border-[color:var(--color-secondary)]/25',
  },
  {
    icon: Shield,
    title: 'Full-Stack Ownership',
    description:
      'We own the entire stack. No outsourcing, no handoff surprises. One team, total accountability from the first commit to final deployment.',
    iconColor: 'text-[var(--devsoul-primary)]',
    borderColor: 'group-hover:border-[color:var(--devsoul-primary)]/25',
  },
  {
    icon: MessageSquare,
    title: 'Radical Transparency',
    description:
      'Weekly written updates. Shared task boards. Direct access to your lead engineer. You are never left guessing about status, blockers, or timelines.',
    iconColor: 'text-[var(--color-secondary)]',
    borderColor: 'group-hover:border-[color:var(--color-secondary)]/25',
  },
  {
    icon: Clock,
    title: 'On-Time, Every Time',
    description:
      'We scope projects with buffer built in. If timelines shift for any reason, you hear it from us first — never after the deadline passes.',
    iconColor: 'text-[var(--devsoul-primary)]',
    borderColor: 'group-hover:border-[color:var(--devsoul-primary)]/25',
  },
  {
    icon: Zap,
    title: 'Performance-First Architecture',
    description:
      'Lighthouse 95+ is our floor. We obsess over Core Web Vitals, query optimisation, and bundle size from the first component, not as an afterthought.',
    iconColor: 'text-[var(--color-accent)]',
    borderColor: 'group-hover:border-[color:var(--color-accent)]/25',
  },
  {
    icon: TrendingUp,
    title: 'Built to Scale',
    description:
      'We engineer for 10\u00D7 your current load by default. No painful rewrites when growth hits. The architecture absorbs it because we planned for it.',
    iconColor: 'text-[var(--color-accent)]',
    borderColor: 'group-hover:border-[color:var(--color-accent)]/25',
  },
];
