export const SITE = {
  title: 'Unc Knowledge',
  description: '',
  author: 'Mikaeil Orfanian',
  githubUsername: 'mikaeilorfanian',
  githubUrl: 'https://github.com/mikaeilorfanian',
  xUsername: 'mikaeilo',
  xUrl: 'https://x.com/mikaeilo',
  url: 'https://mikaeilorfanian.github.io',
  postsPerPage: 10,
  recentPostsCount: 5,
} as const;

export const NAV_LINKS = [
  { label: 'Blog', href: '/blog' },
  { label: 'Tags', href: '/tags' },
  { label: 'Archive', href: '/archive' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
] as const;
