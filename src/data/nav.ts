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
      { label: 'Certification Profile', href: '/va-profile/maria-santos/certificate/', icon: 'badge' },
    ],
  },
  {
    label: 'Why Linkage',
    children: [
      { label: 'Cross-Border Payments', href: '/payments', icon: 'globe' },
      { label: 'Community', href: '/employer', icon: 'community' },
      { label: 'About', href: '/employer', icon: 'info' },
      { label: 'Blockchain-Backed Records', href: '/verify', icon: 'blocks' },
      { label: 'Resources', href: '/employer', icon: 'folder' },
    ],
  },
  {
    label: 'Pricing',
    children: [
      { label: 'Business Pricing', href: '/post-a-job', icon: 'tag' },
      { label: 'Training Pricing', href: '/start-training', icon: 'tag' },
      { label: 'Marketplace Pricing', href: '/find-a-virtual-assistant', icon: 'store' },
    ],
  },
];

export const footerColumns = [
  {
    heading: 'Navigation',
    links: [
      { label: 'Hire Talent', href: '/find-a-virtual-assistant' },
      { label: 'Training', href: '/start-training' },
      { label: 'Find Work', href: '/find-a-job' },
      { label: 'Why Linkage', href: '/employer' },
      { label: 'Pricing', href: '/post-a-job' },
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
      { label: 'About', href: '/employer' },
      { label: 'Resources', href: '/employer' },
      { label: 'Contact', href: '/employer' },
    ],
  },
];
