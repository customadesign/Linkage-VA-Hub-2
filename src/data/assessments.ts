// Certification assessment catalog for the Course Catalog experience (MUR-758).
// VAs take a certification assessment; on passing, Linkage issues an NFT
// certificate that immutably proves completion. All blockchain data here is
// realistic-but-mock (UI-first) — no real web3 integration yet.

export type Difficulty = 'Foundation' | 'Professional' | 'Expert';
export type AssessmentFormat = 'Timed Quiz' | 'Practical Task' | 'Portfolio Review';

export interface AssessmentModule {
  title: string;
  description: string;
}

export interface ScoreBand {
  label: 'Pass' | 'Merit' | 'Distinction';
  range: string;
  note: string;
}

export interface Assessment {
  slug: string;
  title: string;
  track: string;
  difficulty: Difficulty;
  duration: string;        // est. total time
  moduleCount: number;
  finalExam: string;       // format of the final exam
  passingScore: number;    // percentage
  retakePolicy: string;
  validity: string;        // cert expiry / renewal note
  price: string;           // 'Free' or '$49'
  free: boolean;
  popular?: boolean;
  summary: string;
  skills: string[];
  formats: AssessmentFormat[];
  modules: AssessmentModule[];
  whatsTested: string[];
  scoreBands: ScoreBand[];
  earn: {
    certName: string;
    chain: string;         // e.g. 'Polygon'
    tokenSample: string;   // e.g. 'Token #4821'
    addressSample: string; // e.g. '0x3f…9e2'
  };
  promoVideo?: {
    src: string;           // path under /public, e.g. '/videos/foo.mp4'
    poster?: string;       // optional poster image path
  };
}

const defaultBands: ScoreBand[] = [
  { label: 'Pass', range: '70–84%', note: 'Meets the professional standard for the role.' },
  { label: 'Merit', range: '85–94%', note: 'Strong, consistent performance across all modules.' },
  { label: 'Distinction', range: '95–100%', note: 'Top-tier mastery — surfaced first to employers.' },
];

export const assessments: Assessment[] = [
  {
    slug: 'general-va-fundamentals',
    title: 'General VA Fundamentals',
    track: 'Foundations',
    difficulty: 'Foundation',
    duration: '3–4 hours',
    moduleCount: 5,
    finalExam: '40-question timed exam + 1 practical task',
    passingScore: 70,
    retakePolicy: 'One free retake after 48 hours; unlimited paid retakes.',
    validity: 'Valid 2 years · renewal assessment keeps your cert current',
    price: 'Free',
    free: true,
    popular: true,
    summary:
      'The entry-level gateway assessment every Linkage VA starts with. Proves you have the core remote-work habits, communication standards, and tooling fluency to be hired with confidence.',
    skills: ['Remote Work Etiquette', 'Email & Calendar Basics', 'Time Management', 'File Organization', 'Client Communication'],
    formats: ['Timed Quiz', 'Practical Task'],
    modules: [
      { title: 'Remote Work Foundations', description: 'Workspace setup, availability, async communication, and reliability standards.' },
      { title: 'Professional Communication', description: 'Writing clear emails, status updates, and handling feedback professionally.' },
      { title: 'Core Tools', description: 'Google Workspace, Slack, and project boards at a working level.' },
      { title: 'Time & Task Management', description: 'Prioritization, deadlines, and tracking your own workload.' },
      { title: 'Data Hygiene & Confidentiality', description: 'Handling client files and credentials responsibly.' },
    ],
    whatsTested: [
      'Drafting a professional client update from a messy brief',
      'Triaging a simulated inbox and calendar for one workday',
      'Identifying confidentiality and data-handling mistakes',
    ],
    scoreBands: defaultBands,
    earn: { certName: 'Linkage General VA Fundamentals', chain: 'Polygon', tokenSample: 'Token #4821', addressSample: '0x3f…9e2' },
    promoVideo: { src: '/videos/general-va-fundamentals-promo.mp4', poster: '/videos/general-va-fundamentals-poster.jpg' },
  },
  {
    slug: 'executive-assistant-certification',
    title: 'Executive Assistant Certification',
    track: 'Executive Support',
    difficulty: 'Professional',
    duration: '6–8 hours',
    moduleCount: 6,
    finalExam: 'Practical inbox/calendar simulation + scenario exam',
    passingScore: 75,
    retakePolicy: 'One free retake after 7 days; results banded Pass / Merit / Distinction.',
    validity: 'Valid 2 years · annual renewal recommended',
    price: '$49',
    free: false,
    popular: true,
    summary:
      'Prove you can run an executive’s day end-to-end — complex calendars, inbox triage, travel coordination, and discreet communication under pressure.',
    skills: ['Calendar Management', 'Inbox Triage', 'Travel Coordination', 'Meeting Prep', 'Executive Communication', 'Expense Tracking'],
    formats: ['Practical Task', 'Timed Quiz'],
    modules: [
      { title: 'Complex Calendar Management', description: 'Multi-timezone scheduling, conflict resolution, and recurring cadences.' },
      { title: 'Inbox Triage & Delegation', description: 'Prioritizing, drafting on behalf of, and protecting executive focus time.' },
      { title: 'Travel & Logistics', description: 'Itineraries, contingencies, and expense reconciliation.' },
      { title: 'Meeting Preparation', description: 'Agendas, briefs, and follow-up tracking.' },
      { title: 'Executive Communication', description: 'Tone, discretion, and stakeholder management.' },
      { title: 'Tools & Automation', description: 'Calendly, DocuSign, Expensify, and workflow shortcuts.' },
    ],
    whatsTested: [
      'Resolving a triple-booked executive calendar across 3 timezones',
      'Building a 4-day international travel itinerary with contingencies',
      'Drafting sensitive stakeholder emails on the executive’s behalf',
    ],
    scoreBands: defaultBands,
    earn: { certName: 'Linkage Executive Assistant', chain: 'Polygon', tokenSample: 'Token #5190', addressSample: '0x7a…1c4' },
    promoVideo: { src: '/videos/executive-assistant-certification-promo.mp4', poster: '/videos/executive-assistant-certification-poster.jpg' },
  },
  {
    slug: 'customer-support-specialist',
    title: 'Customer Support Specialist',
    track: 'Customer Support',
    difficulty: 'Professional',
    duration: '5–6 hours',
    moduleCount: 5,
    finalExam: 'Live-chat & ticket simulation + knowledge exam',
    passingScore: 75,
    retakePolicy: 'One free retake after 7 days.',
    validity: 'Valid 2 years · renewal assessment available',
    price: '$49',
    free: false,
    summary:
      'Demonstrate ticket triage, empathetic live-chat handling, and SLA discipline across Zendesk and modern helpdesk workflows.',
    skills: ['Zendesk', 'Live Chat', 'Ticket Triage', 'Macros & Templates', 'De-escalation', 'SLA Management'],
    formats: ['Practical Task', 'Timed Quiz'],
    modules: [
      { title: 'Helpdesk Fundamentals', description: 'Ticket lifecycle, tags, priorities, and SLAs.' },
      { title: 'Zendesk in Practice', description: 'Views, macros, triggers, and reporting basics.' },
      { title: 'Live Chat Handling', description: 'Concurrent chats, tone, and speed without sacrificing quality.' },
      { title: 'De-escalation', description: 'Turning frustrated customers into resolved tickets.' },
      { title: 'Knowledge & Self-Service', description: 'Writing help articles and canned responses.' },
    ],
    whatsTested: [
      'Triaging a backlog of 20 mixed-priority tickets',
      'Handling 3 concurrent live chats including one escalation',
      'Writing a clear, on-brand macro for a common issue',
    ],
    scoreBands: defaultBands,
    earn: { certName: 'Linkage Customer Support Specialist', chain: 'Polygon', tokenSample: 'Token #4477', addressSample: '0x2d…8b1' },
    promoVideo: { src: '/videos/customer-support-specialist-promo.mp4', poster: '/videos/customer-support-specialist-poster.jpg' },
  },
  {
    slug: 'social-media-management',
    title: 'Social Media Management',
    track: 'Marketing',
    difficulty: 'Professional',
    duration: '6–7 hours',
    moduleCount: 5,
    finalExam: 'Content calendar build + Canva portfolio review',
    passingScore: 75,
    retakePolicy: 'One free retake after 7 days.',
    validity: 'Valid 18 months · platforms change fast, renew to stay current',
    price: '$49',
    free: false,
    summary:
      'Plan, create, and schedule a month of on-brand content. Covers content strategy, Canva design, and cross-platform scheduling.',
    skills: ['Content Strategy', 'Canva', 'Scheduling', 'Copywriting', 'Analytics', 'Community Management'],
    formats: ['Practical Task', 'Portfolio Review'],
    modules: [
      { title: 'Content Strategy', description: 'Pillars, cadence, and matching content to platform.' },
      { title: 'Design with Canva', description: 'Templates, brand kits, and fast on-brand graphics.' },
      { title: 'Copy & Captions', description: 'Hooks, CTAs, and platform-native writing.' },
      { title: 'Scheduling & Tools', description: 'Buffer/Meta Business Suite and a publishing workflow.' },
      { title: 'Analytics & Iteration', description: 'Reading engagement and adjusting the plan.' },
    ],
    whatsTested: [
      'Building a 2-week multi-platform content calendar from a brief',
      'Designing 3 on-brand Canva posts to spec',
      'Interpreting an analytics snapshot into next-week actions',
    ],
    scoreBands: defaultBands,
    earn: { certName: 'Linkage Social Media Manager', chain: 'Polygon', tokenSample: 'Token #4912', addressSample: '0x9c…3f7' },
    promoVideo: { src: '/videos/social-media-management-promo.mp4', poster: '/videos/social-media-management-poster.jpg' },
  },
  {
    slug: 'bookkeeping-accounting',
    title: 'Bookkeeping & Accounting',
    track: 'Finance',
    difficulty: 'Expert',
    duration: '8–10 hours',
    moduleCount: 6,
    finalExam: 'Reconciliation practical + accounting principles exam',
    passingScore: 80,
    retakePolicy: 'One free retake after 14 days; accuracy-weighted scoring.',
    validity: 'Valid 2 years · annual renewal recommended for software updates',
    price: '$59',
    free: false,
    summary:
      'Show employer-grade accuracy in QuickBooks and Xero — invoicing, categorization, reconciliation, and clean monthly reporting.',
    skills: ['QuickBooks', 'Xero', 'Invoice Management', 'Bank Reconciliation', 'AP/AR', 'Financial Reporting'],
    formats: ['Practical Task', 'Timed Quiz'],
    modules: [
      { title: 'Bookkeeping Principles', description: 'Double-entry, chart of accounts, and accrual vs cash.' },
      { title: 'QuickBooks Online', description: 'Setup, transactions, and reports.' },
      { title: 'Xero in Practice', description: 'Bank feeds, rules, and reconciliation.' },
      { title: 'Invoicing & AP/AR', description: 'Billing, collections, and vendor payments.' },
      { title: 'Reconciliation', description: 'Matching, finding discrepancies, and month-end close.' },
      { title: 'Reporting', description: 'P&L, balance sheet, and cash-flow summaries.' },
    ],
    whatsTested: [
      'Reconciling a month of bank transactions with intentional discrepancies',
      'Producing a clean P&L from raw entries',
      'Resolving an AP/AR mismatch correctly',
    ],
    scoreBands: [
      { label: 'Pass', range: '80–88%', note: 'Meets the accuracy bar finance clients expect.' },
      { label: 'Merit', range: '89–96%', note: 'High accuracy with strong reconciliation discipline.' },
      { label: 'Distinction', range: '97–100%', note: 'Audit-grade precision — surfaced first to employers.' },
    ],
    earn: { certName: 'Linkage Bookkeeping & Accounting', chain: 'Polygon', tokenSample: 'Token #3820', addressSample: '0x5e…2a9' },
    promoVideo: { src: '/videos/bookkeeping-accounting-promo.mp4', poster: '/videos/bookkeeping-accounting-poster.jpg' },
  },
  {
    slug: 'virtual-receptionist',
    title: 'Virtual Receptionist',
    track: 'Executive Support',
    difficulty: 'Foundation',
    duration: '3–4 hours',
    moduleCount: 4,
    finalExam: 'Call-handling simulation + scheduling exam',
    passingScore: 70,
    retakePolicy: 'One free retake after 48 hours.',
    validity: 'Valid 2 years · renewal assessment available',
    price: 'Free',
    free: true,
    summary:
      'Be the polished first point of contact — professional phone handling, appointment scheduling, and CRM-logged follow-ups.',
    skills: ['Phone Handling', 'Appointment Scheduling', 'CRM Logging', 'Message Taking', 'Professional Etiquette'],
    formats: ['Practical Task', 'Timed Quiz'],
    modules: [
      { title: 'Phone & Voice Etiquette', description: 'Greetings, hold, transfers, and tone.' },
      { title: 'Scheduling', description: 'Booking, rescheduling, and conflict handling.' },
      { title: 'CRM & Logging', description: 'Capturing accurate contact and call records.' },
      { title: 'Message & Follow-up', description: 'Taking and routing messages reliably.' },
    ],
    whatsTested: [
      'Handling a simulated call flow with a booking and a transfer',
      'Logging a call accurately into a CRM record',
      'Resolving a double-booked appointment professionally',
    ],
    scoreBands: defaultBands,
    earn: { certName: 'Linkage Virtual Receptionist', chain: 'Polygon', tokenSample: 'Token #4103', addressSample: '0x8b…6d2' },
    promoVideo: { src: '/videos/virtual-receptionist-promo.mp4', poster: '/videos/virtual-receptionist-poster.jpg' },
  },
  {
    slug: 'project-coordination',
    title: 'Project Coordination',
    track: 'Operations',
    difficulty: 'Professional',
    duration: '6–7 hours',
    moduleCount: 5,
    finalExam: 'Asana project build + planning scenario exam',
    passingScore: 75,
    retakePolicy: 'One free retake after 7 days.',
    validity: 'Valid 2 years · renewal assessment available',
    price: '$49',
    free: false,
    summary:
      'Keep teams on track — planning, task boards, status reporting, and clear cross-team communication in Asana and similar tools.',
    skills: ['Asana', 'Project Planning', 'Team Communication', 'Status Reporting', 'Risk Tracking', 'Stakeholder Updates'],
    formats: ['Practical Task', 'Timed Quiz'],
    modules: [
      { title: 'Planning & Scoping', description: 'Milestones, dependencies, and timelines.' },
      { title: 'Task Boards in Asana', description: 'Projects, sections, assignees, and due dates.' },
      { title: 'Team Communication', description: 'Standups, async updates, and unblocking.' },
      { title: 'Status & Reporting', description: 'Dashboards and concise stakeholder updates.' },
      { title: 'Risk & Change', description: 'Spotting slippage and managing scope.' },
    ],
    whatsTested: [
      'Building a structured project board from a loose brief',
      'Writing a concise weekly status update for stakeholders',
      'Re-planning a timeline after a key dependency slips',
    ],
    scoreBands: defaultBands,
    earn: { certName: 'Linkage Project Coordinator', chain: 'Polygon', tokenSample: 'Token #5021', addressSample: '0x4f…7e3' },
    promoVideo: { src: '/videos/project-coordination-promo.mp4', poster: '/videos/project-coordination-poster.jpg' },
  },
  {
    slug: 'english-business-communication',
    title: 'English Proficiency & Business Communication',
    track: 'Foundations',
    difficulty: 'Foundation',
    duration: '2–3 hours',
    moduleCount: 4,
    finalExam: 'Writing & comprehension exam + recorded speaking task',
    passingScore: 70,
    retakePolicy: 'One free retake after 48 hours.',
    validity: 'Valid 3 years',
    price: 'Free',
    free: true,
    popular: true,
    summary:
      'Validate clear, professional written and spoken business English — the trust signal global employers screen for first.',
    skills: ['Business Writing', 'Comprehension', 'Spoken Fluency', 'Tone & Clarity', 'Grammar'],
    formats: ['Timed Quiz', 'Portfolio Review'],
    modules: [
      { title: 'Business Writing', description: 'Emails, summaries, and clear structure.' },
      { title: 'Comprehension', description: 'Understanding briefs and instructions accurately.' },
      { title: 'Spoken Communication', description: 'Clarity, pace, and professional tone.' },
      { title: 'Grammar & Style', description: 'Correctness without stiffness.' },
    ],
    whatsTested: [
      'Rewriting an unclear message into a professional email',
      'Answering comprehension questions on a client brief',
      'A short recorded spoken response to a workplace scenario',
    ],
    scoreBands: defaultBands,
    promoVideo: { src: '/videos/english-business-communication-promo.mp4', poster: '/videos/english-business-communication-poster.jpg' },
    earn: { certName: 'Linkage Business English', chain: 'Polygon', tokenSample: 'Token #3995', addressSample: '0x1a…4c8' },
  },
  {
    slug: 'data-entry-accuracy-speed',
    title: 'Data Entry Accuracy & Speed',
    track: 'Operations',
    difficulty: 'Foundation',
    duration: '2–3 hours',
    moduleCount: 4,
    finalExam: 'Timed accuracy/speed task + spreadsheet exam',
    passingScore: 80,
    retakePolicy: 'One free retake after 48 hours; accuracy-weighted.',
    validity: 'Valid 2 years',
    price: 'Free',
    free: true,
    summary:
      'Prove fast, accurate data handling — keystroke speed, spreadsheet hygiene, and error-catching under a clock.',
    skills: ['Typing Speed', 'Spreadsheet Hygiene', 'Data Validation', 'Attention to Detail', 'Excel/Sheets'],
    formats: ['Practical Task', 'Timed Quiz'],
    modules: [
      { title: 'Speed & Accuracy', description: 'Keystroke speed without sacrificing correctness.' },
      { title: 'Spreadsheet Basics', description: 'Formatting, formulas, and clean structure.' },
      { title: 'Data Validation', description: 'Catching and preventing errors.' },
      { title: 'Cleanup & Dedup', description: 'Normalizing messy datasets.' },
    ],
    whatsTested: [
      'A timed transcription task scored on accuracy and speed',
      'Cleaning and de-duplicating a messy dataset',
      'Building basic validation to catch bad entries',
    ],
    scoreBands: [
      { label: 'Pass', range: '80–89%', note: 'Reliable accuracy at working speed.' },
      { label: 'Merit', range: '90–96%', note: 'Fast and consistently accurate.' },
      { label: 'Distinction', range: '97–100%', note: 'Exceptional speed with near-perfect accuracy.' },
    ],
    earn: { certName: 'Linkage Data Entry', chain: 'Polygon', tokenSample: 'Token #3712', addressSample: '0x6c…9a0' },
    promoVideo: { src: '/videos/data-entry-accuracy-speed-promo.mp4', poster: '/videos/data-entry-accuracy-speed-poster.jpg' },
  },
  {
    slug: 'lead-generation-crm',
    title: 'Lead Generation & CRM Management',
    track: 'Marketing',
    difficulty: 'Professional',
    duration: '5–6 hours',
    moduleCount: 5,
    finalExam: 'Prospecting practical + CRM pipeline exam',
    passingScore: 75,
    retakePolicy: 'One free retake after 7 days.',
    validity: 'Valid 2 years · renewal assessment available',
    price: '$49',
    free: false,
    summary:
      'Build and maintain a healthy pipeline — research, list-building, outreach sequencing, and clean CRM hygiene.',
    skills: ['Prospecting', 'List Building', 'CRM Hygiene', 'Email Outreach', 'Pipeline Management', 'HubSpot'],
    formats: ['Practical Task', 'Timed Quiz'],
    modules: [
      { title: 'Prospect Research', description: 'Finding and qualifying the right leads.' },
      { title: 'List Building', description: 'Sourcing and structuring clean lead lists.' },
      { title: 'Outreach Sequencing', description: 'Personalized, compliant outreach cadences.' },
      { title: 'CRM Management', description: 'Stages, properties, and pipeline hygiene.' },
      { title: 'Reporting', description: 'Conversion tracking and pipeline health.' },
    ],
    whatsTested: [
      'Building a qualified lead list from a target profile',
      'Setting up a clean CRM pipeline with correct stages',
      'Drafting a personalized outreach sequence',
    ],
    scoreBands: defaultBands,
    earn: { certName: 'Linkage Lead Generation & CRM', chain: 'Polygon', tokenSample: 'Token #4655', addressSample: '0x0d…5b6' },
    promoVideo: { src: '/videos/lead-generation-crm-promo.mp4', poster: '/videos/lead-generation-crm-poster.jpg' },
  },
  {
    slug: 'ecommerce-store-management',
    title: 'E-commerce Store Management',
    track: 'E-commerce',
    difficulty: 'Professional',
    duration: '6–7 hours',
    moduleCount: 5,
    finalExam: 'Shopify store-ops practical + exam',
    passingScore: 75,
    retakePolicy: 'One free retake after 7 days.',
    validity: 'Valid 18 months · platforms update, renew to stay current',
    price: '$49',
    free: false,
    summary:
      'Run the day-to-day of a Shopify store — product listings, order processing, and customer-facing operations.',
    skills: ['Shopify', 'Product Listings', 'Order Processing', 'Inventory', 'Returns & Support', 'Basic Merchandising'],
    formats: ['Practical Task', 'Timed Quiz'],
    modules: [
      { title: 'Shopify Basics', description: 'Admin, products, and collections.' },
      { title: 'Listings & Merchandising', description: 'Titles, images, variants, and SEO basics.' },
      { title: 'Order Processing', description: 'Fulfillment, tracking, and exceptions.' },
      { title: 'Inventory', description: 'Stock levels and restock workflows.' },
      { title: 'Customer Operations', description: 'Returns, refunds, and support.' },
    ],
    whatsTested: [
      'Creating a complete product listing with variants',
      'Processing an order including a fulfillment exception',
      'Handling a return/refund correctly end-to-end',
    ],
    scoreBands: defaultBands,
    earn: { certName: 'Linkage E-commerce Store Manager', chain: 'Polygon', tokenSample: 'Token #4288', addressSample: '0x3b…1f9' },
    promoVideo: { src: '/videos/ecommerce-store-management-promo.mp4', poster: '/videos/ecommerce-store-management-poster.jpg' },
  },
  {
    slug: 'ai-tools-for-vas',
    title: 'AI Tools for VAs',
    track: 'Modern Skills',
    difficulty: 'Professional',
    duration: '4–5 hours',
    moduleCount: 5,
    finalExam: 'Prompting practical + responsible-use exam',
    passingScore: 75,
    retakePolicy: 'One free retake after 7 days.',
    validity: 'Valid 12 months · AI moves fast, renew annually to stay current',
    price: '$49',
    free: false,
    popular: true,
    summary:
      'The modern differentiator — use ChatGPT and Claude responsibly to draft, summarize, and automate VA workflows without losing accuracy or judgment.',
    skills: ['Prompt Engineering', 'ChatGPT', 'Claude', 'Workflow Automation', 'Summarization', 'Responsible AI Use'],
    formats: ['Practical Task', 'Timed Quiz'],
    modules: [
      { title: 'AI Fundamentals for VAs', description: 'Where AI helps, where it doesn’t, and the risks.' },
      { title: 'Effective Prompting', description: 'Clear instructions, context, and iteration.' },
      { title: 'Drafting & Summarizing', description: 'Emails, briefs, and meeting notes with AI assist.' },
      { title: 'Workflow Automation', description: 'Chaining tools to save repetitive time.' },
      { title: 'Responsible Use', description: 'Confidentiality, fact-checking, and disclosure.' },
    ],
    whatsTested: [
      'Turning a vague request into a well-structured prompt',
      'Using AI to draft then critically edit a client deliverable',
      'Identifying when an AI output must not be trusted as-is',
    ],
    scoreBands: defaultBands,
    earn: { certName: 'Linkage AI Tools for VAs', chain: 'Polygon', tokenSample: 'Token #5310', addressSample: '0xa7…0e2' },
    promoVideo: { src: '/videos/ai-tools-for-vas-promo.mp4', poster: '/videos/ai-tools-for-vas-poster.jpg' },
  },
];

export const tracks: string[] = [
  'All Tracks',
  ...Array.from(new Set(assessments.map((a) => a.track))),
];

export const difficulties: Difficulty[] = ['Foundation', 'Professional', 'Expert'];

export function getAssessment(slug: string): Assessment | undefined {
  return assessments.find((a) => a.slug === slug);
}

// --- Mock verification records for the employer-facing /verify trust page ---
export interface VerifiedCert {
  certId: string;
  holder: string;
  assessment: string;
  track: string;
  scoreBand: 'Pass' | 'Merit' | 'Distinction';
  scorePercent: number;
  issueDate: string;
  expiryDate: string;
  chain: string;
  tokenId: string;
  contract: string;
  txHash: string;
}

export const verifiedCerts: VerifiedCert[] = [
  {
    certId: 'LNK-EA-4821',
    holder: 'VA#4821',
    assessment: 'Executive Assistant Certification',
    track: 'Executive Support',
    scoreBand: 'Distinction',
    scorePercent: 97,
    issueDate: 'January 14, 2026',
    expiryDate: 'January 14, 2028',
    chain: 'Polygon',
    tokenId: '4821',
    contract: '0x3f29ab74c1d5e0f8a1b6c4d2e9f0a3b5c7d8e9e2',
    txHash: '0x7a1c4e9b2d6f8a0c3e5b7d9f1a2c4e6b8d0f2a4c6e8b0d2f4a6c8e0b2d4f6a8c',
  },
  {
    certId: 'LNK-CS-4477',
    holder: 'VA#4477',
    assessment: 'Customer Support Specialist',
    track: 'Customer Support',
    scoreBand: 'Merit',
    scorePercent: 91,
    issueDate: 'March 3, 2026',
    expiryDate: 'March 3, 2028',
    chain: 'Polygon',
    tokenId: '4477',
    contract: '0x2d18bc63a0c4d9e7f0a5b3c1d8e6f4a2b9c0d1b1',
    txHash: '0x2d6f8a0c3e5b7d9f1a2c4e6b8d0f2a4c6e8b0d2f4a6c8e0b2d4f6a8c0e2b4d6f',
  },
  {
    certId: 'LNK-AI-5310',
    holder: 'VA#9132',
    assessment: 'AI Tools for VAs',
    track: 'Modern Skills',
    scoreBand: 'Distinction',
    scorePercent: 98,
    issueDate: 'April 22, 2026',
    expiryDate: 'April 22, 2027',
    chain: 'Polygon',
    tokenId: '5310',
    contract: '0xa7e0bc94d1f5a2c8e0b3d6f9a1c4e7b0d2f5a8e2',
    txHash: '0xa70e2b4d6f8a0c2e4b6d8f0a2c4e6b8d0f2a4c6e8b0d2f4a6c8e0b2d4f6a8c0e',
  },
];

export function getVerifiedCert(id: string): VerifiedCert | undefined {
  const q = id.trim().toUpperCase();
  return verifiedCerts.find((c) => c.certId.toUpperCase() === q);
}
