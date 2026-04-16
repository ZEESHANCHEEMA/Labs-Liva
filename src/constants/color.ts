export const COLORS = {
  brand: {
    primary: '#20D18C',
    primaryHover: '#14B874',
    primarySoft: 'rgba(32, 209, 140, 0.12)',
    secondary: '#0EA5E9',
    accent: '#F59E0B',
  },
  text: {
    primary: '#0F172A',
    secondary: '#334155',
    muted: '#64748B',
    inverse: '#FFFFFF',
  },
  surface: {
    page: '#F8FAFC',
    card: 'rgba(255, 255, 255, 0.8)',
    cardSolid: '#FFFFFF',
    glass: 'rgba(255, 255, 255, 0.72)',
    dark: '#0F172A',
  },
  border: {
    light: 'rgba(226, 232, 240, 0.7)',
    default: '#E2E8F0',
    strong: '#CBD5E1',
    focus: 'rgba(16, 185, 129, 0.45)',
  },
  status: {
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
  },
  gradients: {
    brand: 'linear-gradient(135deg, #20D18C 0%, #0EA5E9 100%)',
    heroText: 'linear-gradient(90deg, #0F172A 0%, #334155 100%)',
    testimonialGlow:
      'linear-gradient(180deg, rgba(16, 185, 129, 0.14) 0%, rgba(14, 165, 233, 0.08) 100%)',
  },
  shadow: {
    brand: '0 18px 48px -24px rgba(16, 185, 129, 0.28)',
    card: '0 18px 55px -28px rgba(15, 23, 42, 0.18)',
    elevated: '0 24px 80px -36px rgba(15, 23, 42, 0.22)',
  },
} as const;

export type ColorToken = typeof COLORS;
