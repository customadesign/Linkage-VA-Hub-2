// Marketplace listing data for the Find-a-Job, Find-a-VA and Job-Description
// pages (issue 3/7). Kept separate from the homepage-oriented jobs.ts / vas.ts
// so the richer listing/detail schema can evolve independently.

export interface SimilarJobRef {
  slug: string;
  title: string;
  company: string;
  salary: string;
}

export interface JobListing {
  slug: string;
  title: string;
  company: string;
  companyType: string;
  logoColor: string;
  workSetup: string;
  salary: string;
  experience: 'Entry Level' | 'Intermediate' | 'Expert Level';
  jobType: string;
  payType: 'Hourly' | 'Monthly' | 'Fixed';
  category: string;
  publishedDate: string;
  location: string;
  summary: string;
  categories: string[];
  featured?: boolean;
  // Detail-page fields
  description: string[];
  responsibilities: string[];
  requirements: string[];
  skills: string[];
  offers: string[];
  about: { industry: string; size: string; blurb: string };
  deadline: string;
  applicantsPercent: number;
  spotsNote: string;
}

export const jobListings: JobListing[] = [
  {
    slug: 'executive-assistant-saudi-startup',
    title: 'Executive Assistant for Saudi Startup',
    company: 'Nimbus Ventures',
    companyType: 'Technology • Startup',
    logoColor: '#0D72B9',
    workSetup: 'Remote (PH Time)',
    salary: '$800 – $1,200 / mo',
    experience: 'Expert Level',
    jobType: 'Full-Time',
    payType: 'Monthly',
    category: 'Executive Assistant',
    publishedDate: 'June 2026',
    location: 'Remote · Riyadh hours',
    summary:
      'We are looking for a detail-oriented Executive Assistant to support a fast-growing Saudi-based startup founder. You will manage calendars, coordinate cross-timezone meetings, and own day-to-day operations.',
    categories: ['Executive Assistant', 'Calendar Management', 'Operations'],
    featured: true,
    description: [
      'We are looking for a highly organized and proactive Executive Assistant to support the founder of a fast-growing technology startup based in Riyadh, Saudi Arabia. This is a fully remote role on Riyadh business hours (UTC+3) with significant overlap with Philippine time.',
      'You will be the founder’s right hand — owning the calendar, triaging communication, preparing briefs, and making sure nothing falls through the cracks. The ideal candidate is discreet, resourceful, and thrives in a fast-paced environment where priorities shift quickly.',
    ],
    responsibilities: [
      'Manage the founder’s calendar, scheduling and rescheduling meetings across multiple time zones.',
      'Triage and respond to incoming email, flagging items that need direct attention.',
      'Prepare meeting agendas, take notes, and track action items to completion.',
      'Coordinate domestic and international travel, accommodation, and itineraries.',
      'Maintain CRM records, dashboards, and internal documentation.',
      'Handle confidential information with the highest level of discretion.',
    ],
    requirements: [
      '3+ years of experience as an Executive or Personal Assistant to senior leadership.',
      'Exceptional written and spoken English communication skills.',
      'Proficiency with Google Workspace, Slack, Notion, and modern scheduling tools.',
      'Comfortable working Riyadh business hours with strong overlap to PH time.',
      'Highly organized with obsessive attention to detail.',
      'Reliable home internet connection and a quiet, professional workspace.',
    ],
    skills: [
      'Calendar Management',
      'Email Management',
      'Travel Coordination',
      'Notion',
      'Slack',
      'Meeting Notes',
      'CRM',
    ],
    offers: [
      'Competitive monthly salary ($800–$1,200) paid in USD.',
      'Fully remote with a flexible, results-driven culture.',
      'Paid time off and recognized public holidays.',
      'Annual learning stipend for courses and certifications.',
      'Direct mentorship from an experienced founder.',
      'Long-term, stable role with room to grow into an Operations lead.',
    ],
    about: {
      industry: 'Technology / SaaS',
      size: '11–50 employees',
      blurb:
        'Nimbus Ventures builds workflow automation tools for small and medium businesses across the Middle East. Backed by regional investors, the team is small, ambitious, and fully distributed.',
    },
    deadline: 'June 30, 2026',
    applicantsPercent: 64,
    spotsNote: '18 of 28 applicant spots filled',
  },
  {
    slug: 'customer-support-specialist',
    title: 'Customer Support Specialist (Night Shift)',
    company: 'BrightDesk',
    companyType: 'E-commerce • SaaS',
    logoColor: '#7A5AF8',
    workSetup: 'Remote (PH Time)',
    salary: '$700 – $950 / mo',
    experience: 'Intermediate',
    jobType: 'Full-Time',
    payType: 'Monthly',
    category: 'Customer Support',
    publishedDate: 'June 2026',
    location: 'Remote · US hours',
    summary:
      'Join a friendly support team helping US customers over chat and email. Strong written English and a calm, empathetic tone are a must for this night-shift role.',
    categories: ['Customer Support', 'Live Chat', 'Zendesk'],
    description: [
      'BrightDesk is hiring a Customer Support Specialist to delight US-based customers over live chat and email during the night shift (PH time).',
      'You will resolve tickets, escalate bugs, and turn frustrated users into loyal fans with patience and clear communication.',
    ],
    responsibilities: [
      'Respond to customer inquiries over chat and email within SLA.',
      'Troubleshoot account and billing issues end to end.',
      'Document recurring issues and suggest help-center improvements.',
      'Collaborate with the product team to escalate bugs.',
    ],
    requirements: [
      '2+ years in customer support or a similar role.',
      'Excellent written English with a warm, professional tone.',
      'Experience with Zendesk, Intercom, or similar tools.',
      'Willing to work the US night shift (PH time).',
    ],
    skills: ['Zendesk', 'Live Chat', 'Email Support', 'Troubleshooting', 'CRM'],
    offers: [
      'Competitive salary with a night-shift differential.',
      'Fully remote with supportive team culture.',
      'Paid training and clear growth path.',
    ],
    about: {
      industry: 'E-commerce / SaaS',
      size: '51–200 employees',
      blurb:
        'BrightDesk powers customer happiness for hundreds of online brands with a people-first support philosophy.',
    },
    deadline: 'July 5, 2026',
    applicantsPercent: 41,
    spotsNote: '12 of 30 applicant spots filled',
  },
  {
    slug: 'social-media-manager',
    title: 'Social Media Manager for Fashion Brand',
    company: 'Coral & Co.',
    companyType: 'Fashion • Retail',
    logoColor: '#E2557B',
    workSetup: 'Remote / Flexible',
    salary: '$900 – $1,300 / mo',
    experience: 'Intermediate',
    jobType: 'Full-Time',
    payType: 'Monthly',
    category: 'Social Media',
    publishedDate: 'June 2026',
    location: 'Remote · Flexible hours',
    summary:
      'Own the content calendar, schedule posts, and grow engagement across Instagram, TikTok and Pinterest for a boutique fashion label.',
    categories: ['Social Media', 'Content Creation', 'Canva'],
    description: [
      'Coral & Co. is a boutique fashion label looking for a creative Social Media Manager to own our online presence.',
      'You will plan campaigns, create scroll-stopping content, and build an engaged community across platforms.',
    ],
    responsibilities: [
      'Plan and maintain the monthly content calendar.',
      'Design graphics and short-form video in Canva and CapCut.',
      'Schedule posts and engage with the community daily.',
      'Report on growth and engagement metrics.',
    ],
    requirements: [
      '2+ years managing social media for a brand.',
      'A strong eye for fashion aesthetics and trends.',
      'Hands-on experience with Canva, CapCut, and scheduling tools.',
      'Self-starter who can work independently.',
    ],
    skills: ['Instagram', 'TikTok', 'Canva', 'Content Strategy', 'Community Management'],
    offers: [
      'Flexible, fully remote schedule.',
      'Product allowance each season.',
      'Creative freedom and a collaborative team.',
    ],
    about: {
      industry: 'Fashion / Retail',
      size: '11–50 employees',
      blurb:
        'Coral & Co. designs sustainable, size-inclusive fashion for the modern wardrobe.',
    },
    deadline: 'July 12, 2026',
    applicantsPercent: 55,
    spotsNote: '22 of 40 applicant spots filled',
  },
  {
    slug: 'bookkeeper-real-estate',
    title: 'Bookkeeper for Real Estate Agency',
    company: 'Keystone Realty',
    companyType: 'Real Estate',
    logoColor: '#0DA678',
    workSetup: 'Remote',
    salary: '$10 – $14 / hr',
    experience: 'Intermediate',
    jobType: 'Part-Time',
    payType: 'Hourly',
    category: 'Bookkeeping',
    publishedDate: 'June 2026',
    location: 'Remote · US hours',
    summary:
      'Handle accounts payable/receivable, monthly reconciliation, and QuickBooks reporting for a busy US property management team.',
    categories: ['Bookkeeping', 'QuickBooks', 'Data Entry'],
    description: [
      'Keystone Realty needs a reliable Bookkeeper to keep our property-management finances accurate and up to date.',
      'This is a part-time role with the potential to grow into full-time for the right person.',
    ],
    responsibilities: [
      'Record and reconcile transactions in QuickBooks Online.',
      'Manage accounts payable and receivable.',
      'Prepare monthly financial reports.',
      'Coordinate with the CPA at tax time.',
    ],
    requirements: [
      '3+ years of bookkeeping experience.',
      'Proficiency with QuickBooks Online.',
      'Familiarity with US real estate accounting is a plus.',
      'Detail-oriented and deadline-driven.',
    ],
    skills: ['QuickBooks', 'Reconciliation', 'Accounts Payable', 'Reporting', 'Data Entry'],
    offers: [
      'Stable part-time role with flexible hours.',
      'Path to full-time employment.',
      'Friendly, low-drama team.',
    ],
    about: {
      industry: 'Real Estate',
      size: '11–50 employees',
      blurb:
        'Keystone Realty manages residential and commercial properties across the US Midwest.',
    },
    deadline: 'July 1, 2026',
    applicantsPercent: 30,
    spotsNote: '9 of 30 applicant spots filled',
  },
  {
    slug: 'data-entry-virtual-assistant',
    title: 'Data Entry & General Virtual Assistant',
    company: 'Atlas Logistics',
    companyType: 'Logistics',
    logoColor: '#F2994A',
    workSetup: 'Remote',
    salary: '$6 – $9 / hr',
    experience: 'Entry Level',
    jobType: 'Full-Time',
    payType: 'Hourly',
    category: 'Data Entry',
    publishedDate: 'June 2026',
    location: 'Remote · Flexible hours',
    summary:
      'Perfect first remote role: accurate data entry, CRM updates, and inbox triage. We provide full onboarding and a supportive mentor.',
    categories: ['Data Entry', 'Admin Support', 'CRM'],
    description: [
      'Atlas Logistics is looking for a dependable General Virtual Assistant to support our operations team.',
      'No prior remote experience required — we provide full onboarding and ongoing mentorship.',
    ],
    responsibilities: [
      'Enter and verify shipment data accurately.',
      'Update CRM and tracking spreadsheets.',
      'Triage the shared inbox and route messages.',
      'Assist the operations team with ad-hoc admin tasks.',
    ],
    requirements: [
      'Strong attention to detail and typing accuracy.',
      'Good written English.',
      'Comfortable learning new tools quickly.',
      'Reliable internet connection.',
    ],
    skills: ['Data Entry', 'CRM', 'Google Sheets', 'Admin Support', 'Email Triage'],
    offers: [
      'Full onboarding and mentorship.',
      'Stable, entry-level remote role.',
      'Clear path to higher-responsibility positions.',
    ],
    about: {
      industry: 'Logistics',
      size: '201–500 employees',
      blurb:
        'Atlas Logistics moves freight across North America with a tech-forward operations team.',
    },
    deadline: 'July 8, 2026',
    applicantsPercent: 72,
    spotsNote: '36 of 50 applicant spots filled',
  },
  {
    slug: 'appointment-setter',
    title: 'Appointment Setter for Insurance Agency',
    company: 'SafeGuard Insurance',
    companyType: 'Insurance',
    logoColor: '#2D9CDB',
    workSetup: 'Remote (PH Time)',
    salary: '$700 – $1,000 / mo',
    experience: 'Intermediate',
    jobType: 'Full-Time',
    payType: 'Monthly',
    category: 'Lead Generation',
    publishedDate: 'June 2026',
    location: 'Remote · US hours',
    summary:
      'Make outbound calls, qualify leads, and book appointments for a US insurance team. Clear phone English and resilience required.',
    categories: ['Appointment Setting', 'Cold Calling', 'Lead Generation'],
    description: [
      'SafeGuard Insurance is hiring an Appointment Setter to fuel our sales pipeline.',
      'You will make outbound calls, qualify prospects, and book qualified appointments for our licensed agents.',
    ],
    responsibilities: [
      'Make outbound calls to warm and cold leads.',
      'Qualify prospects against our criteria.',
      'Book and confirm appointments for agents.',
      'Keep the CRM accurate and up to date.',
    ],
    requirements: [
      '2+ years in appointment setting or telesales.',
      'Clear, confident phone English.',
      'Resilient and target-driven.',
      'Experience with a dialer and CRM.',
    ],
    skills: ['Cold Calling', 'Lead Qualification', 'Appointment Setting', 'CRM', 'Sales'],
    offers: [
      'Base salary plus performance bonuses.',
      'Fully remote, US business hours.',
      'Supportive sales coaching.',
    ],
    about: {
      industry: 'Insurance',
      size: '51–200 employees',
      blurb:
        'SafeGuard Insurance helps US families protect what matters most with tailored coverage.',
    },
    deadline: 'July 15, 2026',
    applicantsPercent: 48,
    spotsNote: '19 of 40 applicant spots filled',
  },
];

// VA listing/profile data now lives in the canonical src/data/vas.ts source.

export const jobCategoryOptions = [
  'All Categories',
  'Executive Assistant',
  'Customer Support',
  'Social Media',
  'Bookkeeping',
  'Data Entry',
  'Lead Generation',
];
export const jobSetupOptions = ['Any Setup', 'Remote', 'Hybrid', 'On-site'];
export const jobLevelOptions = ['Any Level', 'Entry Level', 'Intermediate', 'Expert Level'];

export const vaCategoryOptions = [
  'All Specialties',
  'Executive Assistant',
  'Customer Support',
  'Social Media',
  'Bookkeeping',
  'Design',
  'Lead Generation',
];
export const vaRateOptions = ['Any Rate', '$10–$15 / hr', '$15–$20 / hr', '$20+ / hr'];

export function getJobListing(slug: string): JobListing | undefined {
  return jobListings.find((j) => j.slug === slug);
}

export function similarJobs(slug: string, limit = 3): SimilarJobRef[] {
  return jobListings
    .filter((j) => j.slug !== slug)
    .slice(0, limit)
    .map((j) => ({ slug: j.slug, title: j.title, company: j.company, salary: j.salary }));
}
