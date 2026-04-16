export const techCategories = [
  {
    label: 'Frontend',
    color: 'from-[var(--devsoul-primary)] to-[var(--color-secondary)]',
    techs: [
      { name: 'React', emoji: '\u269B\uFE0F' },
      { name: 'Next.js', emoji: '\u25B2' },
      { name: 'TypeScript', emoji: 'TS' },
      { name: 'Tailwind CSS', emoji: '\uD83C\uDF0A' },
      { name: 'Framer Motion', emoji: '\u25D0' },
      { name: 'Three.js', emoji: '\uD83D\uDCE6' },
    ],
  },
  {
    label: 'Backend',
    color: 'from-[var(--color-secondary)] to-[var(--devsoul-primary)]',
    techs: [
      { name: 'Node.js', emoji: '\uD83D\uDFE2' },
      { name: 'Python', emoji: '\uD83D\uDC0D' },
      { name: 'GraphQL', emoji: '\u25C8' },
      { name: 'PostgreSQL', emoji: '\uD83D\uDC18' },
      { name: 'Redis', emoji: '\uD83D\uDD34' },
      { name: 'Prisma', emoji: '\u25C6' },
    ],
  },
  {
    label: 'Mobile',
    color: 'from-[var(--devsoul-primary)] to-[var(--color-secondary)]',
    techs: [
      { name: 'React Native', emoji: '\uD83D\uDCF1' },
      { name: 'Expo', emoji: '\uD83D\uDE80' },
      { name: 'iOS', emoji: '' },
      { name: 'Android', emoji: '\uD83E\uDD16' },
    ],
  },
  {
    label: 'DevOps & Cloud',
    color: 'from-[var(--color-secondary)] to-[var(--color-accent)]',
    techs: [
      { name: 'AWS', emoji: '\u2601\uFE0F' },
      { name: 'Docker', emoji: '\uD83D\uDC33' },
      { name: 'Kubernetes', emoji: '\u2699\uFE0F' },
      { name: 'GitHub Actions', emoji: '\u26A1' },
      { name: 'Terraform', emoji: '\uD83C\uDFD7\uFE0F' },
      { name: 'Vercel', emoji: '\u25B2' },
    ],
  },
];

export const techItemVariants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: [0.23, 1, 0.32, 1] as const },
  },
};
