/** Site-wide settings. Change contact details or navigation here. */
export const site = {
  name: 'NexWave Solutions',
  shortName: 'NexWave',
  url: 'https://www.nexwavesolutions.net',
  tagline: 'Useful web tools, built to stay out of your way.',
  description:
    'NexWave Solutions designs and builds focused, privacy-first web tools that run in your browser. Home of Pegboard and Dino Run.',
  email: 'support@nexwavesolutions.net',
  foundedYear: 2026,
};

export const mainNav = [
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Updates', href: '/updates' },
];

export const footerNav = [
  {
    title: 'Products',
    links: [
      { label: 'Pegboard', href: '/products/pegboard' },
      { label: 'Dino Run', href: '/products/dino-run' },
      { label: 'All products', href: '/products' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Updates', href: '/updates' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
    ],
  },
];
