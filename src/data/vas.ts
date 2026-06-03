// Canonical VA data source for the whole site.
// Drives the homepage "Available Virtual Assistants" grid (VACard), the
// /find-a-virtual-assistant listing (VaListingCard) and the per-VA profile
// pages 09–12 (/va-profile/[slug]/…). One record per VA, keyed by `slug`.

export interface ProfileStat {
  icon: string;
  label: string;
  value: string;
}

export interface SidebarDetail {
  icon: string;
  label: string;
  value: string;
}

export interface AvailabilityRow {
  label: string;
  value: string;
}

export interface WorkEntry {
  title: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
}

export interface Review {
  name: string;
  role: string;
  when: string;
  rating: number;
  text: string;
}

export interface Certification {
  title: string;
  issuer: string;
  completed: string;
  description: string;
}

export interface RatingBar {
  stars: number;
  count: number;
}

// Authored, role-specific fields per VA. Structural/derived fields
// (rateRange, badges, stats, sidebar, ratingBreakdown) are computed in build().
interface VaSource {
  slug: string;
  name: string;
  role: string; // short role used on cards
  title: string; // longer headline on the profile
  location: string; // "City, Philippines"
  shortLocation: string; // sidebar "Location" value
  rating: number;
  reviews: number;
  rate: number;
  verified: boolean;
  avatar: string; // card avatar (160/200)
  profileAvatar: string; // profile header avatar
  bio: string; // listing bio
  skills: string[]; // card skill tags (3)
  highlights: string[]; // listing highlight tags (2)
  gender: string;
  languages: string;
  englishLevel: string;
  memberSince: string; // full, e.g. "April 2, 2025"
  memberSinceShort: string; // sidebar, e.g. "April 2025"
  lastDelivery: string;
  responseTime: string;
  jobsCompleted: number;
  description: string[];
  coreSkills: string[];
  tools: string[];
  availability: AvailabilityRow[];
  workHistory: WorkEntry[];
  profileReviews: Review[];
  certifications: Certification[];
}

export interface VA extends VaSource {
  rateRange: string;
  badges: string[];
  stats: ProfileStat[];
  sidebar: SidebarDetail[];
  ratingBreakdown: RatingBar[];
}

function deriveBreakdown(reviews: number, rating: number): RatingBar[] {
  const c5 = Math.round(reviews * Math.min(0.98, 0.55 + (rating - 4.5) * 0.8));
  let rem = reviews - c5;
  const c4 = Math.max(0, Math.round(rem * 0.65));
  rem -= c4;
  const c3 = Math.max(0, Math.round(rem * 0.7));
  rem -= c3;
  const c2 = Math.max(0, rem);
  return [
    { stars: 5, count: c5 },
    { stars: 4, count: c4 },
    { stars: 3, count: c3 },
    { stars: 2, count: c2 },
    { stars: 1, count: 0 },
  ];
}

function build(s: VaSource): VA {
  const rateRange = `$${s.rate}–${s.rate + 7}`;
  const badges = s.verified
    ? ['Linkage Certified', 'Verified Profile']
    : ['Linkage Certified'];
  return {
    ...s,
    rateRange,
    badges,
    stats: [
      { icon: 'rate', label: 'Hourly Rate', value: `${rateRange}/hr` },
      { icon: 'completed', label: 'Total Jobs', value: `${s.jobsCompleted} Completed` },
      { icon: 'clock', label: 'Response Time', value: s.responseTime },
    ],
    sidebar: [
      { icon: 'pin', label: 'Location', value: s.shortLocation },
      { icon: 'calendar', label: 'Member since', value: s.memberSinceShort },
      { icon: 'truck', label: 'Last Delivery', value: s.lastDelivery },
      { icon: 'user', label: 'Gender', value: s.gender },
      { icon: 'globe', label: 'Languages', value: s.languages },
      { icon: 'chat', label: 'English Level', value: s.englishLevel },
    ],
    ratingBreakdown: deriveBreakdown(s.reviews, s.rating),
  };
}

const sources: VaSource[] = [
  // 1 — Maria Santos -----------------------------------------------------
  {
    slug: 'maria-santos',
    name: 'Maria Santos',
    role: 'Executive Assistant',
    title: 'Executive Assistant & Calendar Manager',
    location: 'Manila, Philippines',
    shortLocation: 'Manila',
    rating: 4.9,
    reviews: 340,
    rate: 18,
    verified: true,
    avatar: 'https://i.pravatar.cc/200?img=47',
    profileAvatar: 'https://i.pravatar.cc/200?img=47',
    bio: 'Seasoned EA supporting founders with calendar, inbox, and travel management across global time zones.',
    skills: ['Calendar Management', 'Email Support', 'Travel Coordination'],
    highlights: ['Meeting Coordination', 'Notion'],
    gender: 'Female',
    languages: 'English, Filipino',
    englishLevel: 'Fluent',
    memberSince: 'April 2, 2023',
    memberSinceShort: 'April 2023',
    lastDelivery: '5 days',
    responseTime: '1 hour',
    jobsCompleted: 340,
    description: [
      'Experienced Executive Assistant with 8+ years supporting C-level executives in fast-paced startup and corporate environments. I excel at managing complex calendars, coordinating international travel, and maintaining executive communications with precision and confidentiality.',
      'My approach is proactive and detail-oriented. I anticipate needs before they arise, streamline workflows, and ensure nothing falls through the cracks. I am comfortable working across time zones and pride myself on professional communication and reliability.',
    ],
    coreSkills: [
      'Calendar Management',
      'Email Management',
      'Travel Coordination',
      'Meeting Preparation',
      'Expense Tracking',
      'Document Management',
      'Client Relations',
      'Project Coordination',
    ],
    tools: ['Google Workspace', 'Microsoft Office', 'Slack', 'Asana', 'Trello', 'Zoom', 'DocuSign', 'Expensify', 'Calendly'],
    availability: [
      { label: 'Work Schedule', value: 'Monday – Friday | 9 AM – 6 PM (GMT+8)' },
      { label: 'Flexible for', value: 'US EST/PST hours with advance notice' },
      { label: 'Start Date', value: 'Available Immediately' },
    ],
    workHistory: [
      {
        title: 'Executive Assistant to CEO',
        company: 'Tech Startup Inc.',
        period: 'Jan 2022 – Present',
        description:
          'Support CEO of a 50-person SaaS startup. Manage a complex calendar with 30+ weekly meetings, coordinate quarterly board meetings, and handle travel logistics for international conferences.',
        skills: ['Calendar Management', 'Travel Coordination', 'Meeting Preparation'],
      },
      {
        title: 'Senior Executive Assistant',
        company: 'Digital Marketing Agency',
        period: 'Mar 2020 – Dec 2021',
        description:
          'Supported 3 executives simultaneously. Managed schedules, coordinated client meetings, prepared presentations, and handled expense reports and vendor relationships.',
        skills: ['Meeting Preparation', 'Client Relations', 'Project Coordination'],
      },
      {
        title: 'Executive Assistant',
        company: 'E-commerce Company',
        period: 'Jun 2018 – Feb 2020',
        description:
          'Provided comprehensive EA support to the VP of Operations. Managed calendar, travel, email screening, meeting preparation, and special project coordination.',
        skills: ['Email Management', 'Travel Coordination', 'Expense Tracking'],
      },
      {
        title: 'Administrative Assistant',
        company: 'Consulting Firm',
        period: 'Aug 2016 – May 2018',
        description:
          'Supported a team of consultants with scheduling, document preparation, and client communications. Maintained filing systems and coordinated office logistics.',
        skills: ['Document Management', 'Client Relations', 'Calendar Management'],
      },
    ],
    profileReviews: [
      {
        name: 'Sarah Johnson',
        role: 'CEO, TechStart',
        when: '2 weeks ago',
        rating: 5,
        text: 'Maria has been absolutely phenomenal. She is proactive, detail-oriented, and has completely transformed how I manage my time. Her calendar management skills are top-notch, and she anticipates my needs before I even realize them. Highly recommend!',
      },
      {
        name: 'Michael Chen',
        role: 'Founder, Startup',
        when: '1 month ago',
        rating: 5,
        text: 'Working with Maria for 6 months now. She is reliable, professional, and incredibly efficient. Travel coordination used to be a nightmare, but Maria handles it seamlessly. Great communicator and always responsive.',
      },
      {
        name: 'Emily Rodriguez',
        role: 'VP Operations, Digital Co.',
        when: '1 month ago',
        rating: 5,
        text: 'Maria is a gem! She manages my complex schedule with ease, prepares excellent meeting briefs, and keeps everything organized. I can focus on strategic work knowing the details are handled perfectly.',
      },
      {
        name: 'David Park',
        role: 'Managing Director, Aubrey Partners',
        when: '2 months ago',
        rating: 4,
        text: 'Dependable and discreet. Maria kept three of our partners on schedule through a hectic fundraising quarter. Communication was always clear and timely.',
      },
    ],
    certifications: [
      {
        title: 'Executive Assistant Professional Certification',
        issuer: 'Linkage',
        completed: 'Completed January 2024',
        description:
          'Comprehensive certification covering calendar management, executive communication, travel coordination, and professional standards.',
      },
      {
        title: 'Remote Work Foundations',
        issuer: 'Linkage',
        completed: 'Completed December 2023',
        description: 'Core training in remote work best practices, communication standards, and professional development.',
      },
      {
        title: 'Google Workspace Certification',
        issuer: 'Linkage',
        completed: 'Completed October 2023',
        description: 'Advanced proficiency in Gmail, Calendar, Drive, Docs, Sheets, and collaborative tools.',
      },
      {
        title: 'Project Management Fundamentals',
        issuer: 'Linkage',
        completed: 'Completed August 2023',
        description: 'Training in project coordination, task management, and workflow optimization.',
      },
    ],
  },

  // 2 — Carlos Reyes -----------------------------------------------------
  {
    slug: 'carlos-reyes',
    name: 'Carlos Reyes',
    role: 'Customer Support Specialist',
    title: 'Customer Support Specialist & Live Chat Lead',
    location: 'Quezon City, Philippines',
    shortLocation: 'Quezon City',
    rating: 4.8,
    reviews: 215,
    rate: 15,
    verified: true,
    avatar: 'https://i.pravatar.cc/200?img=12',
    profileAvatar: 'https://i.pravatar.cc/200?img=12',
    bio: 'Friendly support pro who turns tickets into happy customers over chat, email, and phone.',
    skills: ['Zendesk', 'Live Chat', 'Email Support'],
    highlights: ['Phone Support', 'Troubleshooting'],
    gender: 'Male',
    languages: 'English, Filipino',
    englishLevel: 'Fluent',
    memberSince: 'July 18, 2023',
    memberSinceShort: 'July 2023',
    lastDelivery: '2 days',
    responseTime: '30 minutes',
    jobsCompleted: 240,
    description: [
      'Customer Support Specialist with 6 years on the front line for SaaS and e-commerce brands. I resolve tickets quickly without sacrificing warmth, and I keep CSAT high even on the toughest night-shift queues.',
      'I love turning a frustrated customer into a loyal one. I document recurring issues, suggest help-center improvements, and partner closely with product teams so problems get fixed at the root, not just patched.',
    ],
    coreSkills: [
      'Live Chat Support',
      'Email Support',
      'Phone Support',
      'Ticket Triage',
      'Troubleshooting',
      'Billing Support',
      'CRM Management',
      'Help Center Writing',
    ],
    tools: ['Zendesk', 'Intercom', 'Freshdesk', 'Slack', 'Notion', 'Shopify', 'Stripe', 'Aircall'],
    availability: [
      { label: 'Work Schedule', value: 'Monday – Friday | 9 PM – 6 AM (GMT+8, US night shift)' },
      { label: 'Flexible for', value: 'Weekend coverage and rotating shifts' },
      { label: 'Start Date', value: 'Two weeks notice' },
    ],
    workHistory: [
      {
        title: 'Senior Support Specialist',
        company: 'BrightDesk',
        period: 'Feb 2021 – Present',
        description:
          'Lead a 4-person night-shift pod handling 120+ daily chats and emails for US e-commerce clients. Maintained a 96% CSAT and cut average first-response time to under 4 minutes.',
        skills: ['Live Chat', 'Zendesk', 'Troubleshooting'],
      },
      {
        title: 'Customer Support Representative',
        company: 'CloudHost Co.',
        period: 'Jan 2019 – Jan 2021',
        description:
          'Handled tier-1 and tier-2 hosting tickets over email and phone. Wrote 40+ help-center articles that deflected repetitive billing questions.',
        skills: ['Email Support', 'Billing Support', 'Help Center Writing'],
      },
      {
        title: 'Technical Support Agent',
        company: 'Gadget Retailer PH',
        period: 'Mar 2018 – Dec 2018',
        description:
          'Diagnosed device issues for retail customers, processed RMAs, and coordinated warranty replacements with suppliers.',
        skills: ['Troubleshooting', 'CRM Management', 'Phone Support'],
      },
    ],
    profileReviews: [
      {
        name: 'Laura Bennett',
        role: 'Support Lead, BrightDesk',
        when: '3 weeks ago',
        rating: 5,
        text: 'Carlos is the calm in every storm. Even on our busiest launch nights he keeps the queue under control and the customers smiling. His CSAT numbers speak for themselves.',
      },
      {
        name: 'Tom Alvarez',
        role: 'Founder, CloudHost Co.',
        when: '1 month ago',
        rating: 5,
        text: 'Reliable, patient, and genuinely good with people. Carlos rebuilt our help center and our ticket volume dropped noticeably. Would hire again in a heartbeat.',
      },
      {
        name: 'Priya Nair',
        role: 'Ops Manager, ShopWave',
        when: '2 months ago',
        rating: 4,
        text: 'Great communicator and very dependable on the night shift. Took a little ramp-up time on our custom tooling but quickly became one of our strongest agents.',
      },
    ],
    certifications: [
      {
        title: 'Customer Support Professional Certification',
        issuer: 'Linkage',
        completed: 'Completed March 2024',
        description: 'Certification covering ticket handling, de-escalation, CSAT optimization, and multi-channel support.',
      },
      {
        title: 'Zendesk Support Administrator',
        issuer: 'Linkage',
        completed: 'Completed November 2023',
        description: 'Hands-on training in Zendesk workflows, macros, triggers, and reporting dashboards.',
      },
      {
        title: 'Remote Work Foundations',
        issuer: 'Linkage',
        completed: 'Completed September 2023',
        description: 'Core training in remote work best practices, communication standards, and professional development.',
      },
    ],
  },

  // 3 — Elena Cruz -------------------------------------------------------
  {
    slug: 'elena-cruz',
    name: 'Elena Cruz',
    role: 'Social Media Manager',
    title: 'Social Media Manager & Content Strategist',
    location: 'Cebu City, Philippines',
    shortLocation: 'Cebu City',
    rating: 5.0,
    reviews: 142,
    rate: 22,
    verified: true,
    avatar: 'https://i.pravatar.cc/200?img=45',
    profileAvatar: 'https://i.pravatar.cc/200?img=45',
    bio: 'Creative strategist growing brands on Instagram and TikTok with scroll-stopping content.',
    skills: ['Instagram', 'Content Strategy', 'Canva'],
    highlights: ['TikTok', 'CapCut'],
    gender: 'Female',
    languages: 'English, Filipino, Cebuano',
    englishLevel: 'Fluent',
    memberSince: 'February 9, 2024',
    memberSinceShort: 'February 2024',
    lastDelivery: '1 day',
    responseTime: '2 hours',
    jobsCompleted: 156,
    description: [
      'Social Media Manager and content strategist who has grown boutique and DTC brands from a few hundred followers into engaged communities. I live in the feed: planning campaigns, shooting short-form video, and reading the analytics to double down on what works.',
      'I bring a strong visual eye and a data-backed strategy. From the content calendar to the final caption, I make sure every post is on-brand, on-trend, and pulling its weight toward real business goals.',
    ],
    coreSkills: [
      'Content Strategy',
      'Instagram Marketing',
      'TikTok & Reels',
      'Short-form Video Editing',
      'Community Management',
      'Copywriting',
      'Influencer Outreach',
      'Analytics & Reporting',
    ],
    tools: ['Canva', 'CapCut', 'Adobe Express', 'Later', 'Meta Business Suite', 'Buffer', 'Notion', 'Figma'],
    availability: [
      { label: 'Work Schedule', value: 'Monday – Friday | 10 AM – 7 PM (GMT+8)' },
      { label: 'Flexible for', value: 'Campaign launches and scheduled content drops' },
      { label: 'Start Date', value: 'Available in one week' },
    ],
    workHistory: [
      {
        title: 'Social Media Manager',
        company: 'Coral & Co. (Fashion)',
        period: 'May 2022 – Present',
        description:
          'Own the full content engine for a boutique fashion label. Grew Instagram from 4k to 78k followers in 18 months and tripled engagement through a consistent Reels strategy.',
        skills: ['Instagram Marketing', 'TikTok & Reels', 'Content Strategy'],
      },
      {
        title: 'Content Creator & Strategist',
        company: 'Wellness Brand Collective',
        period: 'Aug 2020 – Apr 2022',
        description:
          'Produced daily short-form video and managed three wellness brand accounts. Built monthly content calendars and ran influencer seeding campaigns.',
        skills: ['Short-form Video Editing', 'Influencer Outreach', 'Copywriting'],
      },
      {
        title: 'Social Media Coordinator',
        company: 'Creative Agency Cebu',
        period: 'Jun 2019 – Jul 2020',
        description:
          'Coordinated posting schedules and community management for five SME clients. Reported weekly on reach, engagement, and follower growth.',
        skills: ['Community Management', 'Analytics & Reporting', 'Canva'],
      },
    ],
    profileReviews: [
      {
        name: 'Bianca Tan',
        role: 'Founder, Coral & Co.',
        when: '1 week ago',
        rating: 5,
        text: 'Elena transformed our brand presence. Our Reels finally go viral, our DMs are full of orders, and the whole feed looks gorgeous and cohesive. She just gets our aesthetic.',
      },
      {
        name: 'Marcus Lee',
        role: 'Marketing Director, Wellgood',
        when: '3 weeks ago',
        rating: 5,
        text: 'Strategic and creative in equal measure. Elena does not just make pretty posts — she ties everything back to growth metrics. Our engagement rate doubled in three months.',
      },
      {
        name: 'Hannah Reyes',
        role: 'Owner, Bloom Studio',
        when: '1 month ago',
        rating: 5,
        text: 'A joy to work with. Elena is fast, full of ideas, and incredibly organized with the content calendar. I never worry about what is posting next.',
      },
    ],
    certifications: [
      {
        title: 'Social Media Marketing Professional Certification',
        issuer: 'Linkage',
        completed: 'Completed February 2024',
        description: 'Certification covering content strategy, platform algorithms, paid social basics, and analytics.',
      },
      {
        title: 'Short-form Video Production',
        issuer: 'Linkage',
        completed: 'Completed December 2023',
        description: 'Hands-on training in Reels and TikTok production, editing in CapCut, and hook-driven storytelling.',
      },
      {
        title: 'Meta Blueprint Fundamentals',
        issuer: 'Linkage',
        completed: 'Completed October 2023',
        description: 'Foundational certification in Meta Business Suite, ads manager, and audience targeting.',
      },
    ],
  },

  // 4 — Isabella Fernandez ----------------------------------------------
  {
    slug: 'isabella-fernandez',
    name: 'Isabella Fernandez',
    role: 'Bookkeeping Specialist',
    title: 'Bookkeeping Specialist & QuickBooks ProAdvisor',
    location: 'Makati, Philippines',
    shortLocation: 'Makati',
    rating: 4.9,
    reviews: 187,
    rate: 25,
    verified: true,
    avatar: 'https://i.pravatar.cc/200?img=32',
    profileAvatar: 'https://i.pravatar.cc/200?img=32',
    bio: 'Numbers-obsessed bookkeeper keeping small businesses audit-ready with QuickBooks and Xero.',
    skills: ['QuickBooks', 'Xero', 'Invoice Management'],
    highlights: ['Reconciliation', 'Payroll'],
    gender: 'Female',
    languages: 'English, Filipino',
    englishLevel: 'Fluent',
    memberSince: 'September 5, 2022',
    memberSinceShort: 'September 2022',
    lastDelivery: '3 days',
    responseTime: '3 hours',
    jobsCompleted: 198,
    description: [
      'Detail-driven Bookkeeping Specialist with 9 years keeping small and mid-sized businesses audit-ready. I own the full cycle: accounts payable and receivable, monthly reconciliations, payroll, and clean, on-time financial reports.',
      'I am a certified QuickBooks ProAdvisor and Xero partner. Clients trust me with their numbers because I am meticulous, deadline-driven, and always ready for tax season before it arrives.',
    ],
    coreSkills: [
      'Bookkeeping',
      'Bank Reconciliation',
      'Accounts Payable',
      'Accounts Receivable',
      'Payroll Processing',
      'Financial Reporting',
      'Invoice Management',
      'Tax Preparation Support',
    ],
    tools: ['QuickBooks Online', 'Xero', 'Bill.com', 'Gusto', 'Expensify', 'Excel', 'Google Sheets', 'Hubdoc'],
    availability: [
      { label: 'Work Schedule', value: 'Monday – Friday | 8 AM – 5 PM (GMT+8)' },
      { label: 'Flexible for', value: 'Month-end close and tax-season crunch' },
      { label: 'Start Date', value: 'Available Immediately' },
    ],
    workHistory: [
      {
        title: 'Senior Bookkeeper',
        company: 'Keystone Realty',
        period: 'Mar 2021 – Present',
        description:
          'Manage end-to-end books for a US property-management firm with 200+ units. Handle AP/AR, monthly reconciliations across 12 accounts, and CPA-ready reporting.',
        skills: ['Bank Reconciliation', 'Financial Reporting', 'QuickBooks Online'],
      },
      {
        title: 'Bookkeeper',
        company: 'Atlas Accounting Services',
        period: 'Jan 2018 – Feb 2021',
        description:
          'Maintained books for a portfolio of 15 small-business clients on QuickBooks and Xero. Ran bi-weekly payroll and prepared quarterly financial statements.',
        skills: ['Payroll Processing', 'Accounts Payable', 'Xero'],
      },
      {
        title: 'Accounting Assistant',
        company: 'Manila Trading Corp.',
        period: 'Jun 2015 – Dec 2017',
        description:
          'Processed invoices and vendor payments, reconciled petty cash, and supported the annual external audit with clean schedules.',
        skills: ['Invoice Management', 'Accounts Receivable', 'Tax Preparation Support'],
      },
    ],
    profileReviews: [
      {
        name: 'Robert Hayes',
        role: 'Owner, Keystone Realty',
        when: '2 weeks ago',
        rating: 5,
        text: 'Isabella is the most thorough bookkeeper we have ever worked with. Our books are spotless, reports arrive early, and tax season is finally stress-free. She is worth every cent.',
      },
      {
        name: 'Grace Lim',
        role: 'Partner, Atlas Accounting',
        when: '1 month ago',
        rating: 5,
        text: 'We handed Isabella our messiest client accounts and she cleaned them up flawlessly. Reliable, precise, and proactive about flagging issues before they become problems.',
      },
      {
        name: 'Daniel Wu',
        role: 'Founder, Brewline Coffee',
        when: '2 months ago',
        rating: 4,
        text: 'Excellent with the numbers and very organized. Reconciliations are always on time. Communication is professional, if a touch formal — exactly what I want from a bookkeeper.',
      },
    ],
    certifications: [
      {
        title: 'QuickBooks Online ProAdvisor',
        issuer: 'Linkage',
        completed: 'Completed January 2024',
        description: 'Advanced certification in QuickBooks Online setup, reconciliation, and reporting for small business.',
      },
      {
        title: 'Xero Advisor Certification',
        issuer: 'Linkage',
        completed: 'Completed October 2023',
        description: 'Certification covering Xero ledger management, bank feeds, and financial reporting.',
      },
      {
        title: 'Bookkeeping Professional Certification',
        issuer: 'Linkage',
        completed: 'Completed July 2023',
        description: 'Comprehensive training in double-entry bookkeeping, payroll, and tax-prep support.',
      },
    ],
  },

  // 5 — Daniel Mercado ---------------------------------------------------
  {
    slug: 'daniel-mercado',
    name: 'Daniel Mercado',
    role: 'Virtual Receptionist',
    title: 'Virtual Receptionist & Scheduling Coordinator',
    location: 'Pasig City, Philippines',
    shortLocation: 'Pasig City',
    rating: 4.8,
    reviews: 167,
    rate: 16,
    verified: false,
    avatar: 'https://i.pravatar.cc/200?img=15',
    profileAvatar: 'https://i.pravatar.cc/200?img=15',
    bio: 'Warm, professional first point of contact handling calls, scheduling, and CRM updates.',
    skills: ['Phone Support', 'Scheduling', 'CRM'],
    highlights: ['Data Entry', 'Email'],
    gender: 'Male',
    languages: 'English, Filipino',
    englishLevel: 'Conversational',
    memberSince: 'November 22, 2023',
    memberSinceShort: 'November 2023',
    lastDelivery: '4 days',
    responseTime: '1 hour',
    jobsCompleted: 172,
    description: [
      'Virtual Receptionist with 5 years being the friendly, professional first voice clients hear. I answer and route calls, manage busy appointment books, and make sure every caller feels looked after — even at peak hours.',
      'Beyond the phones, I keep CRMs tidy, confirm appointments, and follow up so nothing slips. Clinics, agencies, and service businesses rely on me to keep their front desk running smoothly from anywhere.',
    ],
    coreSkills: [
      'Inbound Call Handling',
      'Appointment Scheduling',
      'Calendar Management',
      'CRM Updates',
      'Email Correspondence',
      'Data Entry',
      'Customer Intake',
      'Follow-up Coordination',
    ],
    tools: ['RingCentral', 'Aircall', 'Calendly', 'Acuity Scheduling', 'HubSpot CRM', 'Google Workspace', 'Zoom', 'Slack'],
    availability: [
      { label: 'Work Schedule', value: 'Monday – Saturday | 8 AM – 5 PM (GMT+8)' },
      { label: 'Flexible for', value: 'US business hours with rotating coverage' },
      { label: 'Start Date', value: 'Available Immediately' },
    ],
    workHistory: [
      {
        title: 'Virtual Receptionist',
        company: 'Bright Smile Dental Group',
        period: 'Apr 2021 – Present',
        description:
          'First point of contact for a 4-location dental group. Handle 80+ inbound calls daily, manage the shared appointment book, and run new-patient intake.',
        skills: ['Inbound Call Handling', 'Appointment Scheduling', 'Customer Intake'],
      },
      {
        title: 'Front Desk Coordinator (Remote)',
        company: 'Pinnacle Law Offices',
        period: 'Jul 2019 – Mar 2021',
        description:
          'Managed call routing, scheduled consultations across three attorneys, and kept client records current in the CRM.',
        skills: ['Calendar Management', 'CRM Updates', 'Follow-up Coordination'],
      },
      {
        title: 'Customer Service Associate',
        company: 'Metro Fitness Centers',
        period: 'Feb 2018 – Jun 2019',
        description:
          'Answered member inquiries, booked classes, and handled membership data entry and renewals.',
        skills: ['Data Entry', 'Email Correspondence', 'Customer Intake'],
      },
    ],
    profileReviews: [
      {
        name: 'Dr. Aileen Soriano',
        role: 'Owner, Bright Smile Dental',
        when: '2 weeks ago',
        rating: 5,
        text: 'Daniel is wonderful with our patients. Warm, patient, and never flustered even on our busiest mornings. Our no-show rate dropped once he took over confirmations.',
      },
      {
        name: 'James Whitfield',
        role: 'Partner, Pinnacle Law',
        when: '1 month ago',
        rating: 5,
        text: 'Professional and dependable. Daniel kept our calendars perfectly organized and never missed a client follow-up. Clients regularly complimented how courteous he was.',
      },
      {
        name: 'Carmen Diaz',
        role: 'Manager, Metro Fitness',
        when: '2 months ago',
        rating: 4,
        text: 'Friendly and reliable on the phones. Took a bit of coaching on our booking software at first, but became a real asset to the front desk.',
      },
    ],
    certifications: [
      {
        title: 'Virtual Receptionist Professional Certification',
        issuer: 'Linkage',
        completed: 'Completed February 2024',
        description: 'Certification covering call etiquette, scheduling systems, and professional client intake.',
      },
      {
        title: 'CRM & Scheduling Tools',
        issuer: 'Linkage',
        completed: 'Completed December 2023',
        description: 'Hands-on training in HubSpot CRM, Calendly, and Acuity for appointment-based businesses.',
      },
      {
        title: 'Remote Work Foundations',
        issuer: 'Linkage',
        completed: 'Completed November 2023',
        description: 'Core training in remote work best practices, communication standards, and professional development.',
      },
    ],
  },

  // 6 — Ana Rivera -------------------------------------------------------
  {
    slug: 'ana-rivera',
    name: 'Ana Rivera',
    role: 'Project Coordinator',
    title: 'Project Coordinator & Operations Support',
    location: 'Cebu City, Philippines',
    shortLocation: 'Cebu City',
    rating: 5.0,
    reviews: 98,
    rate: 20,
    verified: true,
    avatar: 'https://i.pravatar.cc/200?img=24',
    profileAvatar: 'https://i.pravatar.cc/200?img=24',
    bio: 'Keeps remote teams on track with clear plans, tidy boards, and proactive follow-through.',
    skills: ['Asana', 'Project Planning', 'Team Coordination'],
    highlights: ['Trello', 'Reporting'],
    gender: 'Female',
    languages: 'English, Filipino, Cebuano',
    englishLevel: 'Fluent',
    memberSince: 'May 14, 2024',
    memberSinceShort: 'May 2024',
    lastDelivery: '2 days',
    responseTime: '90 minutes',
    jobsCompleted: 104,
    description: [
      'Project Coordinator who keeps distributed teams moving in the same direction. I turn fuzzy goals into clear plans, tidy boards, and realistic timelines — then chase the details so deadlines actually get hit.',
      'I am the person who runs the standup, updates the tracker, and flags the blocker before it becomes a fire. Calm, organized, and relentlessly proactive, I help teams ship on time without the chaos.',
    ],
    coreSkills: [
      'Project Planning',
      'Sprint Coordination',
      'Task & Board Management',
      'Timeline Tracking',
      'Stakeholder Updates',
      'Meeting Facilitation',
      'Process Documentation',
      'Status Reporting',
    ],
    tools: ['Asana', 'Trello', 'ClickUp', 'Monday.com', 'Notion', 'Slack', 'Google Workspace', 'Miro'],
    availability: [
      { label: 'Work Schedule', value: 'Monday – Friday | 9 AM – 6 PM (GMT+8)' },
      { label: 'Flexible for', value: 'Overlap with EU and US-East mornings' },
      { label: 'Start Date', value: 'Available in two weeks' },
    ],
    workHistory: [
      {
        title: 'Project Coordinator',
        company: 'Northwind Digital',
        period: 'Jun 2022 – Present',
        description:
          'Coordinate 6–8 concurrent client projects for a remote web agency. Run sprint planning, keep boards current, and deliver weekly status reports that keep clients confident.',
        skills: ['Sprint Coordination', 'Status Reporting', 'Asana'],
      },
      {
        title: 'Operations Associate',
        company: 'Skybound SaaS',
        period: 'Aug 2020 – May 2022',
        description:
          'Documented internal processes, managed the company-wide task tracker, and facilitated cross-team standups for a 40-person startup.',
        skills: ['Process Documentation', 'Meeting Facilitation', 'Task & Board Management'],
      },
      {
        title: 'Administrative Coordinator',
        company: 'Cebu Events Co.',
        period: 'Jan 2019 – Jul 2020',
        description:
          'Planned timelines and vendor logistics for corporate events, tracking dozens of moving parts against tight deadlines.',
        skills: ['Project Planning', 'Timeline Tracking', 'Stakeholder Updates'],
      },
    ],
    profileReviews: [
      {
        name: 'Olivia Grant',
        role: 'Director, Northwind Digital',
        when: '1 week ago',
        rating: 5,
        text: 'Ana is the glue that holds our delivery team together. Nothing slips when she is coordinating. Clients constantly tell us how organized and on-top-of-things our projects feel.',
      },
      {
        name: 'Ravi Patel',
        role: 'CTO, Skybound',
        when: '3 weeks ago',
        rating: 5,
        text: 'Incredibly organized and proactive. Ana documented processes we did not even realize we needed and our standups became actually useful. A true force multiplier.',
      },
      {
        name: 'Sophie Martin',
        role: 'Producer, Cebu Events',
        when: '1 month ago',
        rating: 5,
        text: 'Calm under pressure and brilliant with timelines. Ana juggled a dozen vendors for our biggest event and everything landed perfectly on schedule.',
      },
    ],
    certifications: [
      {
        title: 'Project Coordination Professional Certification',
        issuer: 'Linkage',
        completed: 'Completed March 2024',
        description: 'Certification covering project planning, agile coordination, and stakeholder communication.',
      },
      {
        title: 'Agile & Scrum Foundations',
        issuer: 'Linkage',
        completed: 'Completed January 2024',
        description: 'Training in sprint planning, backlog grooming, and running effective standups and retros.',
      },
      {
        title: 'Asana & ClickUp Workflow Mastery',
        issuer: 'Linkage',
        completed: 'Completed November 2023',
        description: 'Hands-on training in board setup, automation, and reporting across leading PM tools.',
      },
    ],
  },

  // 7 — Miguel Torres ----------------------------------------------------
  {
    slug: 'miguel-torres',
    name: 'Miguel Torres',
    role: 'Lead Generation Specialist',
    title: 'Lead Generation Specialist & Outreach Strategist',
    location: 'Davao City, Philippines',
    shortLocation: 'Davao City',
    rating: 4.7,
    reviews: 124,
    rate: 17,
    verified: true,
    avatar: 'https://i.pravatar.cc/200?img=8',
    profileAvatar: 'https://i.pravatar.cc/200?img=8',
    bio: 'Builds qualified pipelines with targeted prospecting, outreach, and CRM hygiene.',
    skills: ['Lead Gen', 'LinkedIn', 'Outreach'],
    highlights: ['Apollo', 'Cold Email'],
    gender: 'Male',
    languages: 'English, Filipino',
    englishLevel: 'Fluent',
    memberSince: 'August 30, 2023',
    memberSinceShort: 'August 2023',
    lastDelivery: '3 days',
    responseTime: '2 hours',
    jobsCompleted: 130,
    description: [
      'Lead Generation Specialist who fills sales pipelines with qualified, sales-ready prospects. I build targeted lists, write outreach that gets replies, and keep the CRM clean so reps can focus on closing.',
      'I treat prospecting like a system: clear ICP, tested messaging, and disciplined follow-up. Across B2B SaaS and agency clients I have booked hundreds of qualified meetings through cold email and LinkedIn.',
    ],
    coreSkills: [
      'Prospect Research',
      'List Building',
      'Cold Email Outreach',
      'LinkedIn Outreach',
      'Lead Qualification',
      'CRM Hygiene',
      'A/B Testing',
      'Appointment Setting',
    ],
    tools: ['Apollo.io', 'LinkedIn Sales Navigator', 'HubSpot', 'Lemlist', 'Instantly', 'Clay', 'Google Sheets', 'Notion'],
    availability: [
      { label: 'Work Schedule', value: 'Monday – Friday | 2 PM – 11 PM (GMT+8, US overlap)' },
      { label: 'Flexible for', value: 'US time-zone calls and campaign sprints' },
      { label: 'Start Date', value: 'Available in one week' },
    ],
    workHistory: [
      {
        title: 'Lead Generation Specialist',
        company: 'PipelinePros Agency',
        period: 'Sep 2021 – Present',
        description:
          'Run outbound campaigns for B2B SaaS clients. Built ICP-targeted lists and multi-step email sequences that book 25–40 qualified meetings per month per client.',
        skills: ['Cold Email Outreach', 'List Building', 'A/B Testing'],
      },
      {
        title: 'SDR (Remote)',
        company: 'CloudMetrics Inc.',
        period: 'Jan 2020 – Aug 2021',
        description:
          'Prospected and qualified inbound and outbound leads, booking demos for account executives and maintaining a pristine HubSpot pipeline.',
        skills: ['Lead Qualification', 'LinkedIn Outreach', 'CRM Hygiene'],
      },
      {
        title: 'Market Research Assistant',
        company: 'Davao Growth Labs',
        period: 'May 2018 – Dec 2019',
        description:
          'Compiled prospect and competitor research, built contact databases, and supported the sales team with targeted lead lists.',
        skills: ['Prospect Research', 'List Building', 'Appointment Setting'],
      },
    ],
    profileReviews: [
      {
        name: 'Kevin Brooks',
        role: 'Founder, PipelinePros',
        when: '2 weeks ago',
        rating: 5,
        text: 'Miguel consistently keeps our clients pipelines full. His lists are sharp, his copy converts, and he iterates fast on what is working. A genuine pro at outbound.',
      },
      {
        name: 'Natalie Cho',
        role: 'Head of Sales, CloudMetrics',
        when: '1 month ago',
        rating: 5,
        text: 'Our calendars stayed booked thanks to Miguel. He qualifies hard so the meetings are actually worth taking, and his CRM hygiene is the best I have seen from an SDR.',
      },
      {
        name: 'Greg Sanders',
        role: 'CEO, Vantage Software',
        when: '2 months ago',
        rating: 4,
        text: 'Solid results and very data-driven. A couple of early campaigns needed tweaking on targeting, but once dialed in the meeting volume was excellent.',
      },
    ],
    certifications: [
      {
        title: 'Lead Generation Professional Certification',
        issuer: 'Linkage',
        completed: 'Completed January 2024',
        description: 'Certification covering prospecting, outreach copywriting, qualification, and pipeline management.',
      },
      {
        title: 'Cold Email & Outbound Mastery',
        issuer: 'Linkage',
        completed: 'Completed November 2023',
        description: 'Hands-on training in sequence design, deliverability, and A/B testing with modern outreach tools.',
      },
      {
        title: 'HubSpot CRM Fundamentals',
        issuer: 'Linkage',
        completed: 'Completed September 2023',
        description: 'Training in HubSpot pipeline management, lead scoring, and reporting.',
      },
    ],
  },

  // 8 — Sofia Dela Cruz --------------------------------------------------
  {
    slug: 'sofia-delacruz',
    name: 'Sofia Dela Cruz',
    role: 'Graphic Designer',
    title: 'Graphic Designer & Brand Visual Specialist',
    location: 'Iloilo City, Philippines',
    shortLocation: 'Iloilo City',
    rating: 4.9,
    reviews: 156,
    rate: 21,
    verified: true,
    avatar: 'https://i.pravatar.cc/200?img=20',
    profileAvatar: 'https://i.pravatar.cc/200?img=20',
    bio: 'Brand-focused designer crafting clean visuals for social, web, and presentations.',
    skills: ['Figma', 'Photoshop', 'Branding'],
    highlights: ['Illustrator', 'Canva'],
    gender: 'Female',
    languages: 'English, Filipino, Hiligaynon',
    englishLevel: 'Fluent',
    memberSince: 'March 19, 2023',
    memberSinceShort: 'March 2023',
    lastDelivery: '1 day',
    responseTime: '4 hours',
    jobsCompleted: 162,
    description: [
      'Graphic Designer focused on clean, on-brand visuals that actually move the needle. From social graphics and pitch decks to full brand kits, I translate fuzzy briefs into polished design that looks effortless.',
      'I work fast without cutting corners, communicate clearly through every revision, and obsess over the details — type, spacing, color — that make a brand feel premium. I have shipped work for startups, DTC brands, and agencies worldwide.',
    ],
    coreSkills: [
      'Brand Identity Design',
      'Social Media Graphics',
      'Presentation & Pitch Decks',
      'Marketing Collateral',
      'Web & UI Mockups',
      'Illustration',
      'Typography',
      'Print Design',
    ],
    tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'Canva', 'Procreate', 'Notion', 'Slack'],
    availability: [
      { label: 'Work Schedule', value: 'Monday – Friday | 10 AM – 7 PM (GMT+8)' },
      { label: 'Flexible for', value: 'Rush deliverables and design sprints' },
      { label: 'Start Date', value: 'Available Immediately' },
    ],
    workHistory: [
      {
        title: 'Senior Graphic Designer',
        company: 'Studio Mango',
        period: 'Apr 2021 – Present',
        description:
          'Lead designer for a remote creative studio. Deliver brand identities, social campaigns, and pitch decks for DTC and SaaS clients, managing 3–5 projects at a time.',
        skills: ['Brand Identity Design', 'Social Media Graphics', 'Presentation & Pitch Decks'],
      },
      {
        title: 'Brand Designer',
        company: 'Coral & Co. (Fashion)',
        period: 'Jul 2019 – Mar 2021',
        description:
          'Built the visual system for a boutique fashion label — lookbooks, packaging, and seasonal campaign assets across print and digital.',
        skills: ['Marketing Collateral', 'Print Design', 'Typography'],
      },
      {
        title: 'Junior Designer',
        company: 'Iloilo Creative Hub',
        period: 'Jun 2017 – Jun 2019',
        description:
          'Produced social graphics, logos, and web mockups for local SMEs while refining illustration and layout skills.',
        skills: ['Illustration', 'Web & UI Mockups', 'Social Media Graphics'],
      },
    ],
    profileReviews: [
      {
        name: 'Bianca Tan',
        role: 'Founder, Coral & Co.',
        when: '2 weeks ago',
        rating: 5,
        text: 'Sofia gave our brand a complete glow-up. Every asset is pixel-perfect and on-brand, and she turns revisions around incredibly fast. Our whole look feels premium now.',
      },
      {
        name: 'Andre Lopez',
        role: 'Creative Director, Studio Mango',
        when: '1 month ago',
        rating: 5,
        text: 'One of the most reliable designers on my roster. Sofia nails the brief, communicates clearly, and her decks consistently win pitches for our clients.',
      },
      {
        name: 'Megan Foster',
        role: 'Founder, Lumen Skincare',
        when: '2 months ago',
        rating: 4,
        text: 'Beautiful work and great taste. Delivery was on time and the packaging she designed got tons of compliments. Would happily work with her again.',
      },
    ],
    certifications: [
      {
        title: 'Graphic Design Professional Certification',
        issuer: 'Linkage',
        completed: 'Completed December 2023',
        description: 'Certification covering brand identity, layout, typography, and design systems.',
      },
      {
        title: 'Adobe Creative Suite Mastery',
        issuer: 'Linkage',
        completed: 'Completed October 2023',
        description: 'Hands-on training in Photoshop, Illustrator, and InDesign for professional production work.',
      },
      {
        title: 'Figma for UI & Brand Design',
        issuer: 'Linkage',
        completed: 'Completed August 2023',
        description: 'Training in component-based design, prototyping, and collaborative design workflows in Figma.',
      },
    ],
  },

  // 9 — Gabriel Ramos ----------------------------------------------------
  {
    slug: 'gabriel-ramos',
    name: 'Gabriel Ramos',
    role: 'Bookkeeping & Admin VA',
    title: 'Bookkeeping & Administrative Virtual Assistant',
    location: 'Baguio City, Philippines',
    shortLocation: 'Baguio City',
    rating: 4.8,
    reviews: 110,
    rate: 19,
    verified: false,
    avatar: 'https://i.pravatar.cc/200?img=33',
    profileAvatar: 'https://i.pravatar.cc/200?img=33',
    bio: 'All-round admin and bookkeeping support for busy small-business owners.',
    skills: ['Bookkeeping', 'Admin', 'Spreadsheets'],
    highlights: ['QuickBooks', 'Data Entry'],
    gender: 'Male',
    languages: 'English, Filipino',
    englishLevel: 'Fluent',
    memberSince: 'October 11, 2023',
    memberSinceShort: 'October 2023',
    lastDelivery: '4 days',
    responseTime: '3 hours',
    jobsCompleted: 118,
    description: [
      'Versatile Bookkeeping & Admin VA who handles the back-office so business owners can focus on growth. I keep the books current, the inbox under control, and the spreadsheets accurate — a true generalist for lean teams.',
      'From reconciliations and invoicing to scheduling and data entry, I wear many hats and switch between them smoothly. Small-business owners hire me because I am dependable, organized, and quick to learn their tools.',
    ],
    coreSkills: [
      'Bookkeeping',
      'Invoicing',
      'Bank Reconciliation',
      'Data Entry',
      'Spreadsheet Management',
      'Inbox & Calendar Management',
      'Expense Tracking',
      'Document Organization',
    ],
    tools: ['QuickBooks Online', 'Wave', 'Google Workspace', 'Microsoft Excel', 'Dropbox', 'Trello', 'Slack', 'Calendly'],
    availability: [
      { label: 'Work Schedule', value: 'Monday – Friday | 9 AM – 6 PM (GMT+8)' },
      { label: 'Flexible for', value: 'Part-time and split-shift arrangements' },
      { label: 'Start Date', value: 'Available Immediately' },
    ],
    workHistory: [
      {
        title: 'Bookkeeping & Admin VA',
        company: 'Highland Goods Co.',
        period: 'Jan 2022 – Present',
        description:
          'All-round support for an e-commerce small business: weekly bookkeeping in QuickBooks, invoicing, inbox triage, and order-data entry.',
        skills: ['Bookkeeping', 'Invoicing', 'Data Entry'],
      },
      {
        title: 'Administrative Assistant',
        company: 'Summit Consulting PH',
        period: 'Mar 2020 – Dec 2021',
        description:
          'Managed schedules, organized documents, and maintained expense spreadsheets for a small consulting team.',
        skills: ['Inbox & Calendar Management', 'Spreadsheet Management', 'Document Organization'],
      },
      {
        title: 'Accounting Clerk',
        company: 'Baguio Retail Group',
        period: 'Jun 2018 – Feb 2020',
        description:
          'Reconciled daily sales, processed supplier invoices, and tracked petty cash for a multi-store retailer.',
        skills: ['Bank Reconciliation', 'Expense Tracking', 'Data Entry'],
      },
    ],
    profileReviews: [
      {
        name: 'Helen Cruz',
        role: 'Owner, Highland Goods Co.',
        when: '3 weeks ago',
        rating: 5,
        text: 'Gabriel handles so much for us — books, invoices, inbox — and never drops a ball. Having one reliable person across admin and bookkeeping has been a game-changer for our shop.',
      },
      {
        name: 'Paolo Garcia',
        role: 'Director, Summit Consulting',
        when: '1 month ago',
        rating: 5,
        text: 'Organized, dependable, and a fast learner. Gabriel picked up our tools quickly and kept our admin running without me having to micromanage. Highly recommended.',
      },
      {
        name: 'Rebecca Stone',
        role: 'Founder, Trailhead Apparel',
        when: '2 months ago',
        rating: 4,
        text: 'Great value for a true generalist. Bookkeeping is accurate and on time, and he is responsive over Slack. A reliable extra pair of hands for a small team.',
      },
    ],
    certifications: [
      {
        title: 'Bookkeeping Professional Certification',
        issuer: 'Linkage',
        completed: 'Completed January 2024',
        description: 'Certification covering double-entry bookkeeping, reconciliation, and small-business reporting.',
      },
      {
        title: 'Administrative Support Certification',
        issuer: 'Linkage',
        completed: 'Completed November 2023',
        description: 'Training in calendar and inbox management, document organization, and data entry accuracy.',
      },
      {
        title: 'QuickBooks Online Fundamentals',
        issuer: 'Linkage',
        completed: 'Completed October 2023',
        description: 'Hands-on training in QuickBooks setup, invoicing, and monthly reconciliation for small business.',
      },
    ],
  },
];

export const vas: VA[] = sources.map(build);

// Homepage "Available Virtual Assistants" grid shows the first six.
export const homeVas: VA[] = vas.slice(0, 6);

export const DEFAULT_VA_SLUG = 'maria-santos';

export function getVa(slug: string): VA | undefined {
  return vas.find((v) => v.slug === slug);
}

export type ProfileTabKey = 'overview' | 'work-history' | 'reviews' | 'certificate';

export interface ProfileTab {
  key: ProfileTabKey;
  label: string;
  href: string;
}

export function profileTabs(slug: string): ProfileTab[] {
  const base = `/va-profile/${slug}`;
  return [
    { key: 'overview', label: 'Overview', href: `${base}/` },
    { key: 'work-history', label: 'Work History', href: `${base}/work-history/` },
    { key: 'reviews', label: 'Reviews', href: `${base}/reviews/` },
    { key: 'certificate', label: 'Certifications', href: `${base}/certificate/` },
  ];
}
