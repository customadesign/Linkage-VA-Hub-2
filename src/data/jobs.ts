export interface Job {
  id: string;
  title: string;
  company: string;
  skills: string[];
  description: string;
  payType: string;
  rate: string;
  commitment: string;
  level: string;
}

// "Jobs Available Now" grid (2 rows x 3 cols) on the homepage comp.
export const jobs: Job[] = Array.from({ length: 6 }).map((_, i) => ({
  id: `executive-assistant-saas-${i + 1}`,
  title: 'Executive Assistant for SaaS Startup',
  company: 'TechGrowth Inc.',
  skills: ['Calendar Management', 'Email Management', 'Slack'],
  description:
    'Looking for an experienced EA to manage calendar, emails, and coordinate with international team. Must have excellent communication skills.',
  payType: 'Hourly',
  rate: '$15-20/hr',
  commitment: 'Full-Time',
  level: 'Expert Level',
}));
