export interface NavChild {
  label: string;
  href: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavChild[];
}

// Auth lives on the platform app, not on this marketing site.
export const APP_SIGN_IN = 'https://app.linkage.ph/sign-in';
export const APP_SIGN_UP = 'https://app.linkage.ph/sign-up';

// Deliberately small: three text items plus the two action pills. Everything
// else that used to sit in the four mega-menus now lives in the footer
// (see footerColumns), which keeps it reachable and crawlable.
export const navItems: NavItem[] = [
  {
    label: 'How It Works',
    href: '/how-it-works',
    children: [
      { label: 'For Employers', href: '/how-it-works#employers', icon: 'briefcase' },
      { label: 'For VAs', href: '/how-it-works#vas', icon: 'headset' },
      { label: 'How Payment Works', href: '/how-it-works#payment', icon: 'wallet' },
    ],
  },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Real Results', href: '/real-results' },
];

// Skills below are real values taken from src/data/vas.ts, so every link
// returns actual profiles on /find-a-virtual-assistant?q=<skill>.
const skillLink = (label: string) => ({
  label,
  href: `/find-a-virtual-assistant?q=${encodeURIComponent(label)}`,
});

export const footerColumns = [
  {
    heading: 'Employers',
    links: [
      { label: 'How It Works', href: '/how-it-works#employers' },
      { label: 'Post a Job', href: '/post-a-job' },
      { label: 'Browse Talent', href: '/find-a-virtual-assistant' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Real Results', href: '/real-results' },
      { label: 'Business Intake', href: '/business-intake' },
    ],
  },
  {
    heading: 'Workers',
    links: [
      { label: 'How It Works', href: '/how-it-works#vas' },
      { label: 'Find a Job', href: '/find-a-job' },
      { label: 'Apply as a VA', href: '/apply-as-va' },
      { label: 'Career Path', href: '/job-seekers' },
      { label: 'Certification Profile', href: '/va-profile/va-5179/certificate/' },
    ],
  },
  {
    heading: 'Training & Certification',
    links: [
      { label: 'Training Overview', href: '/start-training' },
      { label: 'Course Catalog', href: '/course-catalog' },
      { label: 'Start Training', href: '/start-training' },
      { label: 'Verify a Certificate', href: '/verify' },
    ],
  },
  {
    heading: 'Talent by Skill',
    links: [
      skillLink('Calendar Management'),
      skillLink('Inbox Management'),
      skillLink('Data Entry'),
      skillLink('GoHighLevel'),
      skillLink('Email Support'),
      skillLink('Adobe Photoshop'),
      skillLink('Canva'),
      skillLink('HubSpot'),
      skillLink('Social Media Scheduling'),
      { label: 'Browse All Talent', href: '/find-a-virtual-assistant' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Cross-Border Payments', href: '/payments' },
      { label: 'For Businesses', href: '/employer' },
      { label: 'Contact', href: '/business-intake' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
];
