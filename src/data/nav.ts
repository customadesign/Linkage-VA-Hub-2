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

// Top-level nav with the 5 dropdown menus (see design/components/dropdown-*.png).
// Child links point at their eventual routes (built across the 7-issue series).
export const navItems: NavItem[] = [
  {
    label: 'Hire Talent',
    children: [
      { label: 'Browse Talent', href: '/find-a-virtual-assistant', icon: 'users' },
      { label: 'How Hiring Works', href: '/employer', icon: 'clipboard' },
      { label: 'Business Intake', href: '/business-intake', icon: 'briefcase' },
    ],
  },
  {
    label: 'Training',
    children: [
      { label: 'Training Overview', href: '/start-training', icon: 'presentation' },
      { label: 'Course Catalog', href: '/course-catalog', icon: 'book' },
      { label: 'Certification', href: '/verify', icon: 'certificate' },
      { label: 'Start Training', href: '/start-training', icon: 'play' },
    ],
  },
  {
    label: 'Find Work',
    children: [
      { label: "For VA's", href: '/job-seekers', icon: 'headset' },
      { label: 'Apply as a VA', href: '/apply-as-va', icon: 'monitor' },
      { label: 'Career Path', href: '/job-seekers', icon: 'steps' },
      { label: 'Certification Profile', href: '/va-profile/va-5179/certificate/', icon: 'badge' },
    ],
  },
  {
    label: 'Why Linkage',
    children: [
      { label: 'Cross-Border Payments', href: '/payments', icon: 'globe' },
      { label: 'Community', href: '/employer', icon: 'community' },
      { label: 'About', href: '/about', icon: 'info' },
      { label: 'Blockchain-Backed Records', href: '/verify', icon: 'blocks' },
      { label: 'Resources', href: '/resources', icon: 'folder' },
    ],
  },
  { label: 'Pricing', href: '/pricing' },
];

export const footerColumns = [
  {
    heading: 'Navigation',
    links: [
      { label: 'Hire Talent', href: '/find-a-virtual-assistant' },
      { label: 'Training', href: '/start-training' },
      { label: 'Find Work', href: '/find-a-job' },
      { label: 'Why Linkage', href: '/employer' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    heading: 'Marketplace',
    links: [
      { label: 'Enter Marketplace', href: '/find-a-virtual-assistant' },
      { label: 'Cross-Border Payments', href: '/payments' },
      { label: 'For Businesses', href: '/employer' },
      { label: 'For VAs', href: '/job-seekers' },
      { label: 'Marketplace Preview', href: '/find-a-virtual-assistant' },
    ],
  },
  {
    heading: 'Training',
    links: [
      { label: 'Training Overview', href: '/start-training' },
      { label: 'Course Catalog', href: '/course-catalog' },
      { label: 'Certification', href: '/verify' },
      { label: 'Start Training', href: '/start-training' },
    ],
  },
  {
    heading: 'Community',
    links: [
      { label: 'Mission', href: '/employer' },
      { label: 'About', href: '/about' },
      { label: 'Resources', href: '/resources' },
      { label: 'Contact', href: '/employer' },
    ],
  },
];
