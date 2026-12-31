export const primaryNavLinks = [
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'Projects', to: '/projects' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Writings', to: '/blogs' },
] as const;

export const footerNavLinks = [...primaryNavLinks] as const;

export const legalNavLinks = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
] as const;
