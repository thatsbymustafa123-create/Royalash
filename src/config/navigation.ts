export interface NavLinkItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Collections', href: '#collections' },
  { label: 'Featured', href: '#featured' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Discover', href: '#discover' },
];

export const BRAND_META = {
  name: 'ROYALASH',
  tagline: 'Mystery in Every Drop.',
  contactEmail: 'atelier@royalash.example',
  contactHours: 'Private Inquiries · Mon–Fri',
  instagramHandle: '@royalash.parfums',
  instagramUrl: 'https://instagram.com/royalash.parfums',
  copyright: '© 2026 ROYALASH. All rights reserved.',
} as const;
