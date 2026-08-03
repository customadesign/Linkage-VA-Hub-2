// Homepage content blocks.
//
// Every number that appears here must be verifiable. The previous version of
// this file shipped invented stats ("834M Total Virtual Assistants", a
// duplicated "Positive Reviews" row) and a single unattributed testimonial;
// those are gone. Real proof lives in ./testimonials.ts.

export const heroCopy = {
  // The <em> spans are rendered as .h-accent keyword highlights.
  headlineBefore: 'Hire ',
  headlineAccent: 'Filipino Virtual Assistants',
  headlineAfter: ' Without the Middleman',
  sub: 'Browse vetted, certified VAs and hire them direct. No subscription, no posting fees, no salary markup — and your money sits in escrow until you approve the work.',
};

export const popularSearches = [
  'GoHighLevel',
  'Inbox Management',
  'Canva',
  'Data Entry',
];

// The long-form section directly under the hero. Conversational, second
// person, one idea per paragraph.
export const moreThanVa = {
  heading: 'More than a "virtual assistant"',
  paragraphs: [
    "Let's be honest — you want more than someone to hold your hand while you run your business.",
    'You want somebody who can own the inbox, chase the invoice, build the funnel, edit the video, and tell you what needs doing before you ask. Someone skilled, reliable, and genuinely good at the thing you hired them for.',
    'Filipino professionals are exactly that. Fluent Western English, highly educated, and used to working American and Australian hours. What you are really hiring is a specialist who happens to be remote.',
    'That is the whole idea behind Linkage: skip the agency, skip the markup, and hire the person directly — with the payment protection that hiring someone across an ocean actually requires.',
  ],
};

export const steps = [
  {
    icon: 'clipboard',
    title: 'Post a job — free',
    body: 'Describe the role in a few minutes. There is no posting fee and no subscription to list it.',
  },
  {
    icon: 'users',
    title: 'Browse vetted, certified profiles',
    body: 'Every VA on Linkage has a verified profile and completed skills assessments. Read the real bios, check the certifications, shortlist who fits.',
  },
  {
    icon: 'share',
    title: 'Interview your way',
    body: 'Message on the platform, jump on a call, or run a paid trial task. We do not pick the person for you and we do not stand between you and your hire.',
  },
  {
    icon: 'lock',
    title: 'Fund escrow, approve, release',
    body: 'You fund the job into escrow so your VA knows the money is real. It stays there until you approve the work. Only then does it release — and only then do we take 10%.',
  },
];

// Negative space: what Linkage deliberately does not do.
export const notAnAgency = {
  heading: "We're not an agency. We're a platform.",
  items: [
    'No subscription to browse or contact talent',
    'No posting fees, ever',
    'No salary markup — the rate you agree is the rate they earn',
    'No contracts, no term limits, no minimum spend',
  ],
  kicker: 'You do not pay a cent until you approve the work.',
};

// Three-way comparison. Deliberately generic — no competitor is named.
export const comparison = {
  heading: 'Where your money actually goes',
  rows: [
    {
      model: 'A typical job board',
      cost: 'You pay a monthly subscription just to search and message. Cancel it and you lose access.',
      protection: 'None. You pay your hire off-platform and carry all the risk yourself.',
    },
    {
      model: 'A staffing agency',
      cost: 'The agency marks up the wage — often keeping 60–80% of what you pay.',
      protection: 'The agency holds the relationship, not you.',
    },
    {
      model: 'Linkage',
      cost: 'Free to post, browse, message, and manage. A flat 10% on release. Nothing else.',
      protection: 'Escrow-backed. Funds release only when you approve the work.',
      highlight: true,
    },
  ],
};

export const whyPhilippines = {
  heading: 'Why the Philippines?',
  lede: 'English is one of two official languages, the workforce is highly educated, and remote work with Western businesses is an established career path rather than a side hustle.',
  traits: [
    'Fluent Western English',
    'Highly educated',
    'Overlaps US and AU hours',
    'Long-tenure oriented',
    'Deep remote-work culture',
  ],
  close: 'You can find good people anywhere. The Philippines meaningfully improves your odds.',
};

// Real skill values from src/data/vas.ts, so every link returns actual
// profiles via /find-a-virtual-assistant?q=<skill>.
export const skillLinks = [
  'Calendar Management',
  'Inbox Management',
  'Data Entry',
  'GoHighLevel',
  'Google Workspace',
  'Email Support',
  'Microsoft Office',
  'File Organization',
  'Adobe Photoshop',
  'Accounts Payable',
  'Canva',
  'Invoicing',
  'Billing Management',
  'HubSpot',
  'Phone Support',
  'Document Formatting',
  'CRM Data Updates',
  'Make Automation',
  'Adobe Illustrator',
  'Social Media Scheduling',
  'Funnel Configuration',
  'Travel Coordination',
  'Contact Management',
  'Live Chat Support',
  'Newsletter Management',
  'Blog Publishing',
  'WordPress Maintenance',
  'Landing Page Development',
  'SOP Documentation',
  'Zapier',
  'CRM Pipeline Management',
  'Lead Qualification',
];
