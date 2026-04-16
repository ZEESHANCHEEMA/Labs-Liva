export const projectTypes = [
  'Full-Stack Web App',
  'SaaS Platform',
  'Mobile Application',
  'Enterprise System',
  'Real-Time System',
  'CRM / Internal Tool',
  'Admin Dashboard',
  'Custom API',
  'Desktop Application',
  'Other',
];

export const budgets = [
  'Under $1K',
  '$1K — $5K',
  '$5K — $15K',
  '$15K — $50K',
  '$50K+',
  'Tell me what I can get',
];

export type FormState = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
};

export const initialForm: FormState = {
  name: '',
  email: '',
  company: '',
  projectType: '',
  budget: '',
  message: '',
};
