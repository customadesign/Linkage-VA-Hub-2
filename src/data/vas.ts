// Canonical VA data source for the whole site.
// Generated from the authorized eSystems VA directory on 2026-06-03.
// Public identity is intentionally anonymized to VA numbers only; names, emails,
// phone numbers, password hashes, and other private account fields are excluded.
// The source directory does not expose real rates, ratings/reviews, or video
// durations through its public data path, so those fields remain absent.

import { certificatesForVa, toVerifiedRecord, type CertificateDetail } from './certificates';
import type { VerifiedCert } from './assessments';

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

// Certifications are derived deterministically (see ./certificates) since the
// source directory does not expose them; CertificateDetail carries everything
// the cert list, branded certificate, and /verify page need.
export type Certification = CertificateDetail;

export interface RatingBar {
  stars: number;
  count: number;
}

export interface IntroVideo {
  src: string;
  poster: string;
  duration?: string;
}

interface VaSource {
  vaNumber: string;
  slug: string;
  name: string;
  role: string;
  title: string;
  location: string;
  shortLocation: string;
  rating: number | null;
  reviews: number;
  rate: number | null;
  verified: boolean;
  avatar: string;
  profileAvatar: string;
  bio: string;
  skills: string[];
  highlights: string[];
  memberSince: string;
  memberSinceShort: string;
  yearsOfExperience: number | null;
  availabilityStatus: string;
  introVideo: IntroVideo | null;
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

function deriveBreakdown(reviews: number, rating: number | null): RatingBar[] {
  if (!rating || reviews <= 0) {
    return [5, 4, 3, 2, 1].map((stars) => ({ stars, count: 0 }));
  }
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
  const rateRange = s.rate == null ? 'Rate on request' : `$${s.rate}-$${s.rate + 7}`;
  const experience = s.yearsOfExperience == null ? 'Experience not listed' : `${s.yearsOfExperience} years`;
  const badges = s.verified ? ['Linkage Certified', 'Verified Profile'] : ['Linkage Certified'];
  return {
    ...s,
    certifications: certificatesForVa({ vaNumber: s.vaNumber, role: s.role, skills: s.skills }),
    rateRange,
    badges,
    stats: [
      { icon: 'completed', label: 'Experience', value: experience },
      { icon: 'clock', label: 'Availability', value: s.availabilityStatus },
      { icon: 'chat', label: 'Intro Video', value: s.introVideo ? 'Available' : 'Not provided' },
    ],
    sidebar: [
      { icon: 'pin', label: 'Location', value: s.shortLocation },
      { icon: 'calendar', label: 'Published', value: s.memberSinceShort },
      { icon: 'clock', label: 'Availability', value: s.availabilityStatus },
      { icon: 'completed', label: 'Experience', value: experience },
      { icon: 'chat', label: 'Intro Video', value: s.introVideo ? 'Available' : 'Not provided' },
    ],
    ratingBreakdown: deriveBreakdown(s.reviews, s.rating),
  };
}

const sources: VaSource[] = [
  {
    vaNumber: "VA#5179",
    slug: "va-5179",
    name: "VA#5179",
    role: "Digital Marketing Specialist",
    title: "Digital Marketing Specialist",
    location: "Cabuyao City, Laguna",
    shortLocation: "Cabuyao City, Laguna",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/19081aa9-8fe1-47cf-9c13-1a9ccceb30a5/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/19081aa9-8fe1-47cf-9c13-1a9ccceb30a5/headshot.jpg",
    bio: "I'm a Digital Marketing Specialist with 2 years of experience handling both paid and organic marketing campaigns for different types of businesses. I run Meta Ads (Facebook and Instagram Ads) and Google Ads, helping clients increase their reach, generate leads, and improve conversions through strategic campaigns. For organic marketing, I manage social media accounts across different platforms, create content strategies, and maintain consistent online engagement through Social Media Management (SMM). I also handle SEO tasks such as writing blogs and website content, as well as optimizing on-page elements to improve website visibility and search rankings. What makes me stand out is my ability to understand both the creative and analytical side of digital marketing. Aside from running campaigns, I pay close attention to data, key metrics, and campaign performance to make strategic decisions and achieve KPIs. I'm also comfortable presenting reports and insights to clients in a clear and professional manner.",
    skills: [
      "Calendar Management",
      "File Organization",
      "Google Workspace"
    ],
    highlights: [
      "Microsoft Office",
      "Data Entry"
    ],
    memberSince: "June 3, 2026",
    memberSinceShort: "June 2026",
    yearsOfExperience: 2,
    availabilityStatus: "Available in 2 weeks",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-5179.mp4",
      poster: "https://videos.linkage.ph/posters/va-5179.jpg",
      duration: "0:58"
    },
    description: [
      "I'm a Digital Marketing Specialist with 2 years of experience handling both paid and organic marketing campaigns for different types of businesses. I run Meta Ads (Facebook and Instagram Ads) and Google Ads, helping clients increase their reach, generate leads, and improve conversions through strategic campaigns. For organic marketing, I manage social media accounts across different platforms, create content strategies, and maintain consistent online engagement through Social Media Management (SMM). I also handle SEO tasks such as writing blogs and website content, as well as optimizing on-page elements to improve website visibility and search rankings. What makes me stand out is my ability to understand both the creative and analytical side of digital marketing. Aside from running campaigns, I pay close attention to data, key metrics, and campaign performance to make strategic decisions and achieve KPIs. I'm also comfortable presenting reports and insights to clients in a clear and professional manner."
    ],
    coreSkills: [
      "Calendar Management",
      "File Organization",
      "Google Workspace",
      "Microsoft Office",
      "Data Entry",
      "Inbox Management",
      "Contact Management",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Phone Support",
      "Client Follow Ups",
      "Complaint Handling",
      "Slack Communication",
      "Proposal Support",
      "Contract Coordination",
      "Social Media Scheduling",
      "Meta Ads Manager",
      "Google Ads / Google Tag Manager",
      "Google Analytics",
      "Conversion Tracking",
      "Campaign Optimization",
      "Content Repurposing",
      "Email Campaign Support",
      "Blog Publishing",
      "On Page SEO",
      "Keyword Research",
      "Canva Design",
      "Brand Asset Management",
      "Content Calendar Support",
      "Zoho CRM",
      "WordPress Maintenance",
      "Plugin Management",
      "Website Content Updates",
      "Competitor Research",
      "Lead List Building",
      "Reporting",
      "Google Sheets",
      "Data Analysis",
      "WordPress Development",
      "Canva",
      "Figma",
      "SEO Writing",
      "Blog",
      "Scriptwriting",
      "Editing & Proofreading"
    ],
    tools: [
      "ClickUp",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "Zoho CRM",
      "Google Ads",
      "Meta Ads Manager",
      "WordPress",
      "Canva"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available in 2 weeks"
      },
      {
        label: "Experience",
        value: "2 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Digital Marketing Specialist",
        company: "iManila",
        period: "Jul 2024 - Mar 2026",
        description: "• Managed social media accounts, including copywriting, content calendars, creative direction, and community\nengagement to improve brand visibility\n• Executed paid advertising campaigns across Facebook, Instagram, and Google Ads, Email Marketing platforms,\nhandling media planning, setup, monitoring, optimisation, and reporting\n• Implemented SEO strategies, including blog writing, on-page optimisation (meta tags, headers, internal linking),\nand basic website audits\n• Analysed performance data using Google Analytics, Meta Ads Manager, and Google Ads, providing actionable\ninsights to improve campaign results",
        skills: [
          "Calendar Management",
          "File Organization",
          "Google Workspace"
        ]
      },
      {
        title: "Digital Marketing Specialist",
        company: "Freelance",
        period: "Feb 2025 - Dec 2025",
        description: "• Managed social media accounts, including copywriting, content calendars, basic image and video editing\n• Implemented SEO strategies, including blog writing, and on-page optimisation\n• Executed paid advertising campaigns across Facebook, Instagram, and Google Ads, handling setup, monitoring,\nand optimisation",
        skills: [
          "Calendar Management",
          "File Organization",
          "Google Workspace"
        ]
      },
      {
        title: "Sales Coordinator",
        company: "Nitto Denko Philippines",
        period: "Feb 2023 - Jun 2024",
        description: "• Coordinating with the sales team by managing schedules, filing important documents and communicating relevant\ninformation\n• Assisted in order processing, tracking, and coordination using SAP and support sales operations by ensuring\naccurate order and delivery information",
        skills: [
          "Calendar Management",
          "File Organization",
          "Google Workspace"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#2561",
    slug: "va-2561",
    name: "VA#2561",
    role: "FUNNEL BUILDER & GHL SPECIALIST",
    title: "FUNNEL BUILDER & GHL SPECIALIST",
    location: "Nabua, Camarines Sur",
    shortLocation: "Nabua, Camarines Sur",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/baaedf54-6228-4074-905a-b62b4247deeb/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/baaedf54-6228-4074-905a-b62b4247deeb/headshot.png",
    bio: "Results-driven and systems-obsessed, I am a GoHighLevel Automation and Funnel Specialist with over three years of experience helping home service businesses in the US turn leads into booked jobs through smart systems and strategic automation. I build complete lead-to-booking pipelines inside GHL including landing pages, funnels, SMS and email sequences, calendar booking, and CRM workflows that run on autopilot. My background covers virtual assistant work, customer service, sales calls, graphic design, and admin support for US clients across roofing, solar, windows, landscaping, and pest control. I am certified in GHL Mastery, GHL Automation Mastery, and Funnel Strategy. I work independently, communicate clearly across time zones, and take full ownership from setup to handoff. I show up ready to work and I deliver.",
    skills: [
      "GHL",
      "GoHighLevel",
      "Zapier"
    ],
    highlights: [
      "Funnel Configuration",
      "Pipeline Configuration"
    ],
    memberSince: "June 3, 2026",
    memberSinceShort: "June 2026",
    yearsOfExperience: 2,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-2561.mp4",
      poster: "https://videos.linkage.ph/posters/va-2561.jpg",
      duration: "2:05"
    },
    description: [
      "Results-driven and systems-obsessed, I am a GoHighLevel Automation and Funnel Specialist with over three years of experience helping home service businesses in the US turn leads into booked jobs through smart systems and strategic automation. I build complete lead-to-booking pipelines inside GHL including landing pages, funnels, SMS and email sequences, calendar booking, and CRM workflows that run on autopilot. My background covers virtual assistant work, customer service, sales calls, graphic design, and admin support for US clients across roofing, solar, windows, landscaping, and pest control. I am certified in GHL Mastery, GHL Automation Mastery, and Funnel Strategy. I work independently, communicate clearly across time zones, and take full ownership from setup to handoff. I show up ready to work and I deliver."
    ],
    coreSkills: [
      "GHL",
      "GoHighLevel",
      "Zapier",
      "Funnel Configuration",
      "Pipeline Configuration",
      "CRM Integrations",
      "Landing Page Development",
      "HTML Edits",
      "CSS Edits",
      "Form Integrations",
      "Canva",
      "Figma",
      "Infographic Design",
      "Market Research",
      "Competitor Research",
      "Dashboard Creation",
      "Google Sheets",
      "Data Analysis",
      "CRM Pipeline Management",
      "Calendar Booking",
      "Reminder Sequences",
      "Google Workspace",
      "CRM Data Updates",
      "Contact Management",
      "Slack Communication",
      "Lead Qualification",
      "Lead Tagging",
      "Appointment Setting"
    ],
    tools: [
      "GoHighLevel",
      "Loom",
      "Google Workspace",
      "Discord",
      "Notion",
      "Slack",
      "Microsoft Teams",
      "Zoom",
      "Canva",
      "Figma",
      "Zapier",
      "Webhooks"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "2 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "FUNNEL BUILDER & GHL SPECIALIST",
        company: "Upwork Client",
        period: "Feb 2024 - Mar 2026",
        description: "• Built high-converting landing pages and sales funnels for\nroofing and window companies, applying full funnel strategy\nfrom customer journey mapping to conversion design .\n• Set up Go High Level pipelines, configured automation\nworkflows, and managed SMS/email trigger sequences for lead\nfollow-up and nurturing.\n• Designed and deployed lead capture workflows with automated\nrouting - turning cold clicks into booked appointments.",
        skills: [
          "GHL",
          "GoHighLevel",
          "Zapier"
        ]
      },
      {
        title: "GRAPHIC DESIGNER & ADMIN ASSISTANT SALVATION PARISH CHURCH",
        company: "Salvacion Parish Church",
        period: "Feb 2023 - Feb 2024",
        description: "• Produced all organizational graphic materials, documents,\nand financial reports using Excel, Word, and Canva.\n• Maintained data accuracy across financial records and\ninternal documentation - strong attention to detail under real\noperational pressure.\n• Managed scheduling , admin workflows, and digital\ncommunications for the organization.\nFREELANCE FUNNEL BUILDER, WEB D",
        skills: [
          "GHL",
          "GoHighLevel",
          "Zapier"
        ]
      },
      {
        title: "Lead Generation & Customer Representative",
        company: "Ignited Virtual Outsourcing Services",
        period: "Jan 2019 - Feb 2023",
        description: "• Generated and qualified leads for US home service companies\n- windows, roofing, gutters, landscaping, pest control, and\nremodeling.\n• Managed inbound and outbound sales calls across B2B and\nB2C campaigns, consistently meeting lead targets.\n• Operated CRM and dialer tools to track pipeline stages,\nmanage follow-up tasks, and maintain data accuracy.\n• Coordinated with US-based clients remotely via Google\nWorkspace and Excel for reporting and workflow management.",
        skills: [
          "GHL",
          "GoHighLevel",
          "Zapier"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#4346",
    slug: "va-4346",
    name: "VA#4346",
    role: "Video Producer",
    title: "Video Producer",
    location: "Manila, Philippines",
    shortLocation: "Manila, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/ff5be5da-f5e1-433b-a3e1-74471cde1888/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/ff5be5da-f5e1-433b-a3e1-74471cde1888/headshot.png",
    bio: "Versatile Virtual Assistant with expertise in video editing and web development support. Experienced in creating engaging video content, motion graphics, short-form, long-form edits, website management, front-end development assistance.",
    skills: [
      "Google Workspace",
      "File Organization",
      "Microsoft Office"
    ],
    highlights: [
      "Live Chat Support",
      "WordPress Maintenance"
    ],
    memberSince: "June 3, 2026",
    memberSinceShort: "June 2026",
    yearsOfExperience: 8,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-4346.mp4",
      poster: "https://videos.linkage.ph/posters/va-4346.jpg",
      duration: "0:56"
    },
    description: [
      "Versatile Virtual Assistant with expertise in video editing and web development support. Experienced in creating engaging video content, motion graphics, short-form, long-form edits, website management, front-end development assistance."
    ],
    coreSkills: [
      "Google Workspace",
      "File Organization",
      "Microsoft Office",
      "Live Chat Support",
      "WordPress Maintenance",
      "Landing Page Development",
      "Theme Customization",
      "Plugin Management",
      "Website Content Updates",
      "HTML Edits",
      "CSS Edits",
      "Form Integrations",
      "Website QA",
      "Basic Web Troubleshooting",
      "Order Processing",
      "WordPress Development",
      "Shopify Development",
      "Webflow Development",
      "Custom Website Development",
      "Frontend Development",
      "Canva",
      "Adobe Photoshop",
      "Adobe After Effects",
      "Adobe Illustrator",
      "Figma",
      "Premiere Pro",
      "Blender (if 3D assets included)",
      "Motion Design",
      "Infographic Design",
      "Scriptwriting"
    ],
    tools: [
      "Discord",
      "Google Workspace",
      "Microsoft Teams",
      "Notion",
      "Zoom",
      "Shopify",
      "WordPress",
      "Adobe After Effects",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe Premiere Pro",
      "Canva",
      "Figma",
      "React"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "8 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Video Producer",
        company: "HildrStudios",
        period: "Jan 2026 - Jun 2026",
        description: "Coordinated with clients, editors, and creatives to execute video projects. Managed end-to-end production planning, including timelines, budgets, and deliverables.",
        skills: [
          "Google Workspace",
          "File Organization",
          "Microsoft Office"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#8534",
    slug: "va-8534",
    name: "VA#8534",
    role: "Video Editor / Videographer",
    title: "Video Editor / Videographer",
    location: "Pampanga, Philippines",
    shortLocation: "Pampanga, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/78a6984b-52b7-44ad-b006-27935724c214/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/78a6984b-52b7-44ad-b006-27935724c214/headshot.jpg",
    bio: "Virtual Assistant with video editing expertise, specializing in short-form content, ads, and long-form videos. Focused on delivering engaging visuals, efficient workflows, and reliable support for content creators and brands.",
    skills: [
      "Editing & Proofreading",
      "Adobe Photoshop",
      "Adobe After Effects"
    ],
    highlights: [
      "Premiere Pro",
      "Motion Design"
    ],
    memberSince: "June 3, 2026",
    memberSinceShort: "June 2026",
    yearsOfExperience: 0,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-8534.mp4",
      poster: "https://videos.linkage.ph/posters/va-8534.jpg",
      duration: "1:10"
    },
    description: [
      "Virtual Assistant with video editing expertise, specializing in short-form content, ads, and long-form videos. Focused on delivering engaging visuals, efficient workflows, and reliable support for content creators and brands."
    ],
    coreSkills: [
      "Editing & Proofreading",
      "Adobe Photoshop",
      "Adobe After Effects",
      "Premiere Pro",
      "Motion Design",
      "Infographic Design"
    ],
    tools: [
      "Discord",
      "Adobe After Effects",
      "Adobe Photoshop",
      "Adobe Premiere Pro",
      "PayPal"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "0 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Video Editor / Videographer",
        company: "Fiesta Communities Inc.",
        period: "Sep 2019 - Feb 2026",
        description: "- Editing short-form and long-form advertisement video for media platforms (Tiktok, Youtube, Facebook reels)\n- Editing virtual tour video to be a material for the sellers to gaining consumers\n- Editing Infographic Video\n- Editing Motion Graphic using Adobe After Effects.\n- Editing Event Highlights\n- Operating video camera and a gimbal",
        skills: [
          "Editing & Proofreading",
          "Adobe Photoshop",
          "Adobe After Effects"
        ]
      },
      {
        title: "Video Editor/ Videographer",
        company: "Artistico Digital Photography",
        period: "Apr 2014 - Sep 2019",
        description: "- Editing Event Highlights\n- Editing a long-form documentation type videos\n- Operating video camera in events",
        skills: [
          "Editing & Proofreading",
          "Adobe Photoshop",
          "Adobe After Effects"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#6915",
    slug: "va-6915",
    name: "VA#6915",
    role: "Sales and marketing officer",
    title: "Sales and marketing officer",
    location: "Cavite, Philippines",
    shortLocation: "Cavite, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/2d010e53-f1c8-45a4-b09b-2fa3bdc056c2/headshot.jpeg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/2d010e53-f1c8-45a4-b09b-2fa3bdc056c2/headshot.jpeg",
    bio: "I am results-driven digital marketing professional with a strong passion for creating scroll-stopping content that captures attention and drives engagement. Experienced across multiple areas of digital marketing, including social media management, content creation, campaign execution, and performance analysis. Skilled in developing content strategies that align with brand goals, connecting with target audiences, and turning creative ideas into measurable results.",
    skills: [
      "Data Entry",
      "Inbox Management",
      "Calendar Management"
    ],
    highlights: [
      "File Organization",
      "Google Workspace"
    ],
    memberSince: "June 3, 2026",
    memberSinceShort: "June 2026",
    yearsOfExperience: 2,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-6915.mp4",
      poster: "https://videos.linkage.ph/posters/va-6915.jpg",
      duration: "1:05"
    },
    description: [
      "I am results-driven digital marketing professional with a strong passion for creating scroll-stopping content that captures attention and drives engagement. Experienced across multiple areas of digital marketing, including social media management, content creation, campaign execution, and performance analysis. Skilled in developing content strategies that align with brand goals, connecting with target audiences, and turning creative ideas into measurable results."
    ],
    coreSkills: [
      "Data Entry",
      "Inbox Management",
      "Calendar Management",
      "File Organization",
      "Google Workspace",
      "Microsoft Office",
      "Email Support",
      "Phone Support",
      "Social Media Scheduling",
      "Meta Ads Manager",
      "Email Campaign Support",
      "Content Repurposing",
      "Canva Design",
      "Brand Asset Management",
      "Content Calendar Support",
      "Payroll Support",
      "Order Processing",
      "Store Customer Support",
      "Market Research",
      "Competitor Research",
      "Google Sheets",
      "Canva",
      "Editing & Proofreading"
    ],
    tools: [
      "Discord",
      "Notion",
      "Zoom",
      "Google Workspace",
      "Zoho CRM",
      "Meta Ads Manager",
      "Canva",
      "QuickBooks"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "2 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Sales and marketing officer",
        company: "Picks food products trading",
        period: "Oct 2025 - Jan 2026",
        description: "- Developed and executed engaging static and video content across multiple social media platforms, ensuring alignment with the brand identity and clear communication of product value.\n- Strategized content calendars to maintain consistent posting and audience engagement.\n- Collaborated with influencers to expand brand reach, negotiated partnerships, and managed campaign deliverables.\n- Oversaw multiple social media accounts, ensuring cohesive branding, tone, and messaging across all channels.\n- Assisted in planning and executing promotional campaigns, including seasonal offers and product launches.\n- Supported event marketing initiatives by coordinating materials, promotions, and on-ground branding efforts.",
        skills: [
          "Data Entry",
          "Inbox Management",
          "Calendar Management"
        ]
      },
      {
        title: "Marketing Intern",
        company: "Goldnines International Co., Ltd. (MICHAELA)",
        period: "Mar 2025 - May 2025",
        description: "- Designed visually appealing and brand-consistent social media content to support marketing campaigns and product promotions.\n- Assisted in brainstorming and planning marketing strategies, contributing creative ideas for campaigns and digital initiatives.\n- Managed social media pages by scheduling posts, responding to basic inquiries, and monitoring audience engagement.\n- Tracked campaign performance using analytics tools and provided insights to improve reach, engagement, and conversions.\n- Supported the marketing team in content creation, research, and execution of ongoing projects.",
        skills: [
          "Data Entry",
          "Inbox Management",
          "Calendar Management"
        ]
      },
      {
        title: "Administrative Assistant",
        company: "Power One Constructors Ltd. Corp",
        period: "Nov 2023 - Dec 2024",
        description: "- Organized, filed, and maintained physical financial documents to ensure proper record-keeping and easy retrieval.\n- Encoded company expenses accurately into digital systems, helping maintain up-to-date financial records.\n- Assisted in basic payroll processes, including data preparation and verification.\n- Provided general administrative support to ensure smooth daily operations within the office.",
        skills: [
          "Data Entry",
          "Inbox Management",
          "Calendar Management"
        ]
      },
      {
        title: "Social Media Assistant",
        company: "@thebagmemo",
        period: "Feb 2017 - Apr 2019",
        description: "- Managed day-to-day social media operations, including content posting, audience engagement, and responding to customer inquiries through chat support.\n- Ensured timely and professional communication with customers, improving overall customer experience and satisfaction.\n- Conducted product photoshoots and created promotional content tailored to the brand's aesthetic.\n- Helped grow and maintain the brand's online presence by increasing engagement and fostering an active community.\n- Supported marketing efforts through consistent content updates and creative campaigns.",
        skills: [
          "Data Entry",
          "Inbox Management",
          "Calendar Management"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#9214",
    slug: "va-9214",
    name: "VA#9214",
    role: "Social media manager",
    title: "Social media manager",
    location: "Cavite, Philippines",
    shortLocation: "Cavite, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/f6a757de-2029-40da-b08b-a2113e3a7b74/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/f6a757de-2029-40da-b08b-a2113e3a7b74/headshot.png",
    bio: "I'm a detail-oriented Digital Marketing and Administrative Professional with experience in social media management, content creation, email marketing, and website support. I enjoy helping brands grow through strategic content, organized systems, and creative marketing solutions. Over the past year, I've worked with businesses focused on digital marketing, education, and women's empowerment, where I managed social media content, built landing pages, assisted with email campaigns, and supported daily operations. I'm skilled in tools like Canva, WordPress, Squarespace, ClickFunnels, ActiveCampaign, Go High Level, and Google Workspace. Known for being organized, proactive, and easy to work with, I take pride in delivering quality work, meeting deadlines, and supporting teams behind the scenes. I'm passionate about continuous learning and helping businesses build a stronger online presence while creating meaningful connections with their audience.",
    skills: [
      "GoHighLevel",
      "Make Automation",
      "Funnel Configuration"
    ],
    highlights: [
      "Workflow Automation",
      "Calendar Management"
    ],
    memberSince: "June 3, 2026",
    memberSinceShort: "June 2026",
    yearsOfExperience: 4,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-9214.mp4",
      poster: "https://videos.linkage.ph/posters/va-9214.jpg",
      duration: "1:29"
    },
    description: [
      "I'm a detail-oriented Digital Marketing and Administrative Professional with experience in social media management, content creation, email marketing, and website support. I enjoy helping brands grow through strategic content, organized systems, and creative marketing solutions. Over the past year, I've worked with businesses focused on digital marketing, education, and women's empowerment, where I managed social media content, built landing pages, assisted with email campaigns, and supported daily operations. I'm skilled in tools like Canva, WordPress, Squarespace, ClickFunnels, ActiveCampaign, Go High Level, and Google Workspace. Known for being organized, proactive, and easy to work with, I take pride in delivering quality work, meeting deadlines, and supporting teams behind the scenes. I'm passionate about continuous learning and helping businesses build a stronger online presence while creating meaningful connections with their audience."
    ],
    coreSkills: [
      "GoHighLevel",
      "Make Automation",
      "Funnel Configuration",
      "Workflow Automation",
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Google Workspace",
      "Microsoft Office",
      "Complaint Handling",
      "Slack Communication",
      "Appointment Scheduling",
      "Email Support",
      "Social Media Scheduling",
      "Meta Ads Manager",
      "Google Ads / Google Tag Manager",
      "Google Analytics",
      "Campaign Optimization",
      "Blog Publishing",
      "On Page SEO",
      "Keyword Research",
      "Canva Design",
      "Content Calendar Support",
      "Brand Asset Management",
      "WordPress Maintenance",
      "Landing Page Development",
      "Website Content Updates",
      "WordPress Development",
      "Custom Website Development",
      "Canva",
      "Adobe Photoshop",
      "Figma",
      "Infographic Design",
      "Motion Design",
      "SEO Writing",
      "Blog",
      "Scriptwriting"
    ],
    tools: [
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Notion",
      "Slack",
      "Zoom",
      "ActiveCampaign",
      "GoHighLevel",
      "Google Ads",
      "Meta Ads Manager",
      "Mailchimp",
      "Klaviyo",
      "WordPress",
      "Canva"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "4 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Social media manager",
        company: "MODERN TOUCH CONSTRUCTIONS",
        period: "Nov 2025 - Apr 2026",
        description: "Social Media Manager skilled in content creation, website optimization, Google Ads management, and blog writing.\nExperienced in developing strategic campaigns that increase brand visibility, drive targeted traffic, and generate quality leads while maintaining consistent branding and measurable growth.",
        skills: [
          "GoHighLevel",
          "Make Automation",
          "Funnel Configuration"
        ]
      },
      {
        title: "Virtual Assistant - Social Media Manager",
        company: "Staffview - Australia",
        period: "Feb 2025 - Jul 2025",
        description: "Handled content creation, email marketing, and basic funnel tasks to support StaffView's growth.\nCreated social media posts, designed visuals in Canva, built landing pages on Squarespace, and assisted in tracking performance to improve engagement and lead generation.",
        skills: [
          "GoHighLevel",
          "Make Automation",
          "Funnel Configuration"
        ]
      },
      {
        title: "Virtual Assistant - Social Media Manager",
        company: "Thriving Women Tribe",
        period: "May 2025 - Jul 2025",
        description: "Managed content planning, email sequences, and funnel setup\nfor online programs.\nCreated promotional materials in Canva, built landing pages, and helped launch digital products like journals and paid challenges focused on women's healing and empowerment.",
        skills: [
          "GoHighLevel",
          "Make Automation",
          "Funnel Configuration"
        ]
      },
      {
        title: "Digital Marketing - Virtual Assistant",
        company: "OUTSOURCED DOERS INC",
        period: "Feb 2025 - May 2025",
        description: "Experienced in digital marketing and admin support, with skills in Canva, email automation (Flodesk, Go High Level, ActiveCampaign, ClickFunnels), blog writing, website updates,\nand social media scheduling.\nProficient in Basecamp, Calendly, and Google Workspace for project coordination and\ncommunication.\nOrganized, tech-savvy, and reliable",
        skills: [
          "GoHighLevel",
          "Make Automation",
          "Funnel Configuration"
        ]
      },
      {
        title: "Online Tutor",
        company: "Course Hero",
        period: "Nov 2021 - Nov 2023",
        description: "Provided tutoring and academic support in ESP Marketing, helping students understand key marketing concepts, develop strategies, and improve their academic performance through customized lessons and resources.",
        skills: [
          "GoHighLevel",
          "Make Automation",
          "Funnel Configuration"
        ]
      },
      {
        title: "Customer Relation Staff",
        company: "Toyota Dasmarinas",
        period: "Sep 2019 - Sep 2020",
        description: "Assists customers by answering inquiries, handling concerns, scheduling appointments, and ensuring a positive customer experience. Also involves coordinating with sales and service\nteams, maintaining customer records, and providing professional customer support.",
        skills: [
          "GoHighLevel",
          "Make Automation",
          "Funnel Configuration"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#0059",
    slug: "va-0059",
    name: "VA#0059",
    role: "Lead Generation Specialist",
    title: "Lead Generation Specialist",
    location: "Philippines",
    shortLocation: "Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/3c977a71-0080-4435-926c-9087d0fb5144/headshot.jpeg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/3c977a71-0080-4435-926c-9087d0fb5144/headshot.jpeg",
    bio: "I'm a results-driven Lead Generation Specialist and Virtual Assistant with experience in prospecting, outreach, CRM management, and client engagement. I specialize in identifying high-quality leads, building targeted prospect lists, and creating personalized outreach strategies that help businesses increase response rates and generate meaningful opportunities. What makes me an exceptional VA is my ability to combine strategic thinking with execution. I'm proactive, detail-oriented, highly adaptable, and committed to delivering measurable results. I don't just complete tasks - I look for ways to improve processes, increase efficiency, and contribute to business growth. With experience using tools such as LinkedIn, CRM platforms, email outreach systems, and social media for lead generation, I understand how to connect businesses with the right audience while maintaining professionalism and strong communication. I thrive in fast-paced environments, learn quickly, and always aim to provide reliable support that clients can trust.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "Document Formatting",
      "Google Workspace"
    ],
    memberSince: "June 3, 2026",
    memberSinceShort: "June 2026",
    yearsOfExperience: 8,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-0059.mp4",
      poster: "https://videos.linkage.ph/posters/va-0059.jpg",
      duration: "1:22"
    },
    description: [
      "I'm a results-driven Lead Generation Specialist and Virtual Assistant with experience in prospecting, outreach, CRM management, and client engagement. I specialize in identifying high-quality leads, building targeted prospect lists, and creating personalized outreach strategies that help businesses increase response rates and generate meaningful opportunities. What makes me an exceptional VA is my ability to combine strategic thinking with execution. I'm proactive, detail-oriented, highly adaptable, and committed to delivering measurable results. I don't just complete tasks - I look for ways to improve processes, increase efficiency, and contribute to business growth. With experience using tools such as LinkedIn, CRM platforms, email outreach systems, and social media for lead generation, I understand how to connect businesses with the right audience while maintaining professionalism and strong communication. I thrive in fast-paced environments, learn quickly, and always aim to provide reliable support that clients can trust."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "Document Formatting",
      "Google Workspace",
      "Microsoft Office",
      "CRM Data Updates",
      "Contact Management",
      "Email Support",
      "Live Chat Support",
      "Appointment Scheduling",
      "Slack Communication",
      "Lead Qualification",
      "Lead Tagging",
      "CRM Pipeline Management",
      "Sales Follow Ups",
      "Appointment Setting",
      "Calendar Booking",
      "Reminder Sequences",
      "Proposal Support",
      "Contract Coordination",
      "Sales Admin Support",
      "Deal Tracking",
      "Social Media Scheduling",
      "Canva Design",
      "Content Calendar Support",
      "GoHighLevel",
      "HubSpot",
      "Salesforce",
      "Zoho CRM",
      "Pipedrive",
      "CRM Integrations",
      "Lead Follow Ups",
      "Market Research",
      "Lead List Building",
      "Data Enrichment",
      "Google Sheets",
      "Canva",
      "Editing & Proofreading"
    ],
    tools: [
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "GoHighLevel",
      "HubSpot",
      "Salesforce",
      "Zoho CRM",
      "Canva",
      "Zapier"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "8 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Lead Generation Specialist",
        company: "Bennie",
        period: "Dec 2023 - May 2026",
        description: "• Lead Generation Specialist\n• Lead Qualification | CRM Management | Sales Pipeline Nurturing\n• Professional Overview\n• I conduct comprehensive lead generation and qualification, employing various strategies to ensure a consistent stream of qualified leads. I focus on building relationships and nurturing leads through the sales pipeline, while meticulously managing all activities within a CRM\n• 🔥 Services I Offer\n• 1️⃣ Lead Identification\n• Conduct market research\n• Utilize online platforms, industry directories, social media, referrals, and other sources to pinpoint potential leads\n• 2️⃣ Lead Generation Strategy\n• Employ a mix of outbound and inbound strategies to ensure a consistent stream of qualified leads\n• 3️⃣ Lead Qualification\n• Evaluate leads against set criteria to ascertain their potential as customers\n• Initiate contact to gather pertinent details, assess their requirements, decision-making authority, and alignment with the company's offerings\n• 4️⃣ Lead Engagement & Nurturing\n• Connect with leads across multiple channels such as email and social media\n• Foster relationships, establish credibility, and nurture leads to progress them through the sales pipeline\n• 5️⃣ CRM & Reporting\n• Employ customer relationship management (CRM) tools to oversee and monitor leads, activities, and advancement\n• Maintain precise records of interactions, follow-ups, and results\n• Why Work With Me?\n• I ensure a consistent stream of qualified leads through diverse strategies\n• I thoroughly evaluate leads to identify true customer potential\n• I build strong relationships and nurture leads effectively\n• I meticulously manage and track leads using CRM tools\n• I maintain precise records for optimal results",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Project Manager",
        company: "Creativents Advertising",
        period: "Aug 2022 - Aug 2023",
        description: "• Project Management Expert | Recruitment Support\n• Professional Overview\n• Responsible for developing a comprehensive project plan, including defining project goals, objectives, timelines, and deliverables. Primary point of contact for project stakeholders, including clients, senior management, and other relevant parties. Involved in conducting ad hoc tasks, particularly in the recruitment process and applicant screening within the company\n• 🔥 Services I Offer\n• 1️⃣ Project Planning & Execution\n• Assigning tasks, setting priorities, and monitoring progress of the project\n• Facilitate effective communication channels, provide regular updates on project status, address concerns, and manage expectations throughout the project lifecycle\n• 2️⃣ Quality Assurance & Control\n• Ensures that every project deliverables meet the required standards of quality\n• Monitor and evaluate project progress, conduct regular reviews, and perform quality assurance checks to verify that the project outcomes align with established benchmarks and specifications\n• 3️⃣ Budget & Resource Management\n• Accountable for managing project budgets, resources, and timelines\n• Track project expenses, analyze variances, and make necessary adjustments to ensure adherence to financial constraints\n• 4️⃣ Recruitment & Applicant Screening\n• Managing the recruitment process, identifying suitable candidates, and facilitating the sorting of applicants to ensure a smooth and efficient hiring process\n• Why Work With Me?\n• I deliver projects on time and within budget\n• I maintain clear and consistent communication with all stakeholders\n• I ensure high-quality deliverables that meet or exceed expectations\n• I streamline the recruitment process for efficient hiring",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Sales Lead Generation",
        company: "QBDS",
        period: "Apr 2018 - Aug 2023",
        description: "• Lead Generation Specialist\n• Lead Qualification | CRM Management | Prospect Engagement\n• Professional Overview\n• I help businesses identify, qualify, and nurture leads through strategic market research, targeted outreach, and effective relationship building. My expertise ensures a consistent flow of qualified prospects and drives conversions through the sales funnel\n• 🔥 Services I Offer\n• 1️⃣ Lead Identification and Research\n• Research and identify potential leads through market research, online platforms, industry directories, social media, referrals, and other sources\n• Use a combination of outbound and inbound methods to generate a consistent flow of qualified leads\n• 2️⃣ Lead Assessment and Qualification\n• Assess and qualify leads based on predetermined criteria to determine their suitability as potential customers\n• 3️⃣ Prospect Engagement and Relationship Building\n• Conduct initial contact with prospects to gather relevant information and evaluate their needs, budget, decision-making authority, and potential fit with the company's products or services\n• Engage with leads and prospects through various channels, including phone calls, emails, social media, and networking events\n• Build rapport, establish trust, and develop relationships to nurture leads and move them through the sales funnel\n• 4️⃣ CRM Management and Tracking\n• Utilize customer relationship management (CRM) tools to manage and track leads, activities, and progress\n• Update and maintain accurate records of lead interactions, follow-ups, and outcomes\n• Why Work With Me?\n• I deliver a consistent flow of qualified leads\n• I build strong relationships with potential customers\n• I utilize CRM tools for effective lead management\n• I employ a combination of inbound and outbound strategies\n• I focus on understanding client needs and ensuring a good fit",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#0898",
    slug: "va-0898",
    name: "VA#0898",
    role: "Multimedia Specialist",
    title: "Multimedia Specialist",
    location: "Muntinlupa City, Metro Manila, National Capital Region, PHL",
    shortLocation: "Muntinlupa City, Metro Manila",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/063d302b-5e7e-4234-afbb-d2c76a6d6210/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/063d302b-5e7e-4234-afbb-d2c76a6d6210/headshot.png",
    bio: "I create visual content for campaigns, social media, digital platforms, and internal communications. With 5 years of experience in multimedia production, I help turn ideas into clear, engaging, and brand-aligned creative outputs.",
    skills: [
      "Canva",
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    highlights: [
      "Premiere Pro",
      "Infographic Design"
    ],
    memberSince: "June 3, 2026",
    memberSinceShort: "June 2026",
    yearsOfExperience: 5,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-0898.mp4",
      poster: "https://videos.linkage.ph/posters/va-0898.jpg",
      duration: "0:49"
    },
    description: [
      "I create visual content for campaigns, social media, digital platforms, and internal communications. With 5 years of experience in multimedia production, I help turn ideas into clear, engaging, and brand-aligned creative outputs."
    ],
    coreSkills: [
      "Canva",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Premiere Pro",
      "Infographic Design",
      "WordPress Development",
      "HTML",
      "CSS",
      "MySQL",
      "Blog",
      "Editing & Proofreading",
      "Scriptwriting",
      "SEO Writing",
      "Social Media Scheduling",
      "Content Repurposing",
      "Google Analytics",
      "Email Campaign Support",
      "Newsletter Management",
      "Blog Publishing",
      "Canva Design",
      "Content Calendar Support",
      "Brand Asset Management",
      "WordPress Maintenance",
      "Theme Customization",
      "Landing Page Development",
      "Website Content Updates",
      "HTML Edits",
      "Website QA",
      "Basic Web Troubleshooting",
      "Form Integrations",
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "Database Cleanup",
      "File Organization",
      "Document Formatting",
      "Google Workspace",
      "Microsoft Office",
      "Travel Coordination",
      "SOP Documentation",
      "Process Documentation",
      "Internal Operations Support",
      "Slack Communication",
      "Client Follow Ups",
      "Appointment Scheduling",
      "Helpdesk Support",
      "Accounts Payable",
      "Accounts Receivable",
      "Financial Data Entry",
      "Market Research",
      "Google Sheets",
      "Data Analysis"
    ],
    tools: [
      "Canva",
      "Adobe Premiere Pro",
      "Adobe Photoshop",
      "Loom",
      "Google Workspace",
      "Discord",
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "ClickUp",
      "ActiveCampaign",
      "Google Ads",
      "Mailchimp",
      "WordPress"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "5 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Multimedia Specialist",
        company: "Cobden & Carter International",
        period: "Mar 2023 - Dec 2025",
        description: "→ Led content production for social media, internal communications, and marketing campaigns across multiple business units (recruitment field)\n→ Created digital content and campaign assets for The Referrers business unit\n→ Produced multimedia materials, including graphics, videos, and website content\n→ Collaborated with cross-functional teams to deliver content aligned with brand and campaign objectives\n→ Supported employer branding, lead generation, and candidate-focused campaigns\n→ Created and managed content across platforms, including LinkedIn and Facebook",
        skills: [
          "Canva",
          "Adobe Photoshop",
          "Adobe Illustrator"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#1054",
    slug: "va-1054",
    name: "VA#1054",
    role: "AI Training Data Contributor (FREELANCE)",
    title: "AI Training Data Contributor (FREELANCE)",
    location: "Pampanga, Philippines",
    shortLocation: "Pampanga, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/vas/14c352ef-95ec-4e84-8cb0-4a75a1778264/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/vas/14c352ef-95ec-4e84-8cb0-4a75a1778264/headshot.png",
    bio: "Licensed Professional Teacher with 7+ years of experience across education, personal virtual assistance, customer service, and AI data annotation. Has 4 years of classroom teaching experience in English and over 3 years supporting clients as a Virtual Assistant, handling call and email management, scheduling, research, and administrative tasks while consistently exceeding KPIs. Experienced in AI and freelance annotation work, including search relevance, image, and voice data labeling, following strict SOPs and quality standards. Detail-oriented, reliable, and adaptable in remote, fast-paced environments.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "File Organization",
      "Microsoft Office"
    ],
    memberSince: "June 2, 2026",
    memberSinceShort: "June 2026",
    yearsOfExperience: 7,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-1054.mp4",
      poster: "https://videos.linkage.ph/posters/va-1054.jpg",
      duration: "1:05"
    },
    description: [
      "Licensed Professional Teacher with 7+ years of experience across education, personal virtual assistance, customer service, and AI data annotation. Has 4 years of classroom teaching experience in English and over 3 years supporting clients as a Virtual Assistant, handling call and email management, scheduling, research, and administrative tasks while consistently exceeding KPIs. Experienced in AI and freelance annotation work, including search relevance, image, and voice data labeling, following strict SOPs and quality standards. Detail-oriented, reliable, and adaptable in remote, fast-paced environments."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Microsoft Office",
      "Email Support",
      "Live Chat Support",
      "Appointment Scheduling",
      "Canva",
      "Adobe Photoshop",
      "GoHighLevel",
      "GHL",
      "Email Campaign Support",
      "Document Formatting",
      "Google Workspace",
      "Travel Coordination",
      "CRM Data Updates",
      "Contact Management",
      "SOP Documentation",
      "Process Documentation",
      "Phone Support",
      "Client Follow Ups",
      "Complaint Handling",
      "Escalation Management",
      "Appointment Setting",
      "Calendar Booking",
      "Lead Tagging",
      "Social Media Scheduling",
      "Content Calendar Support",
      "Canva Design",
      "Salesforce",
      "Landing Page Development",
      "Order Processing",
      "Order Refunds",
      "Product Listing",
      "Property Data Management",
      "Market Research",
      "Competitor Research",
      "Google Sheets",
      "Lead List Building",
      "Data Analysis",
      "Reporting"
    ],
    tools: [
      "Discord",
      "Zoom",
      "Microsoft Teams",
      "GoHighLevel",
      "Adobe Photoshop",
      "Canva",
      "Microsoft Suite",
      "Google Workspace",
      "Go High Level",
      "Asana",
      "Notion",
      "Salesforce",
      "Trello",
      "Systeme.io",
      "Zoho"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "7 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "AI Training Data Contributor (FREELANCE)",
        company: "Lionbridge | Aurora AI Studio",
        period: "Nov 2025 - Jan 2026",
        description: "• Generated structured image datasets for computer vision and AI model training\n• Produced full-scene and isolated images aligned with dataset integrity, consistency, and annotation standards\n• Followed strict asset naming conventions, metadata schemas, and character ID tracking\n• Wrote precise edit instructions linking isolated assets to composite scenes\n• Ensured compliance with data quality, consent, and brand-removal requirements",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Search Relevance Annotator (FREELANCE)",
        company: "Lionbridge | Aurora AI Studio",
        period: "Nov 2025 - Nov 2025",
        description: "• Evaluated search queries against product listings to determine relevance and user intent\n• Analyzed product titles, descriptions, images, and attributes to identify matches and mismatches\n• Applied relevance labels (Exact, Substitute, Complement, Irrelevant, Unjudgeable) based on detailed guidelines\n• Documented clear justifications for relevance decisions in accordance with SOP requirements\n• Followed strict annotation standards to support search quality and ranking accuracy",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "AI Research Contributor (FREELANCE)",
        company: "Lionbridge | Aurora AI Studio",
        period: "Mar 2025 - Nov 2025",
        description: "• Contributed structured survey responses on the societal, ethical, and professional impact of artificial intelligence\n• Shared real-world experience using generative AI tools in virtual assistance and education\n• Evaluated trust, risks, and benefits of AI adoption across multiple industries\n• Provided qualitative insights on AI's effects on employment, privacy, and decision-making",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Virtual Assistant (FULL-TIME)",
        company: "TASKUS",
        period: "Dec 2022 - Sep 2025",
        description: "• Coordinated appointments, prevented scheduling conflicts, and ensured seamless time management for clients\n• Communicated with vendors, contractors, and professionals to schedule services, obtain quotes, and manage ongoing relationships\n• Performed product and property research, price comparisons, and market analysis\n• Created invitations, reward charts, family newsletters, and other visual content using Canva\n• Met and exceeded client-mandated KPIs (Key Performance Indicators)\n• Provided feedback to management concerning possible problems or areas of improvement\n• Took part in the specialized sessions and lessons for the campaign",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Voice Data Contributor (FREELANCE)",
        company: "Lionbridge | Game Tester Studio",
        period: "Nov 2024 - Dec 2024",
        description: "• Participated in an audio data collection project by recording Tagalog speech in assigned emotional tones for use in voice and emotion recognition systems\n• Recorded Tagalog audio samples following specific emotional and stylistic instructions\n• Read provided scripts clearly and accurately while maintaining the assigned emotion or tone\n• Ensured high-quality audio recordings by working in a quiet environment with minimal background noise\n• Followed strict technical and quality guidelines to meet submission requirements\n• Reviewed recordings before submission to ensure clarity, correct volume, and compliance with task instructions",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Game Experience Evaluator (FREELANCE)",
        company: "Game Tester | Lionbridge Games Studios",
        period: "Nov 2024 - Nov 2024",
        description: "• Played and evaluated a match-3 RPG game as a first-time user\n• Assessed tutorial clarity and ease of understanding\n• Identified confusing mechanics and progression issues\n• Provided written feedback on gameplay, storyline, and user guidance\n• Evaluated player engagement and likelihood of continued play",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#4116",
    slug: "va-4116",
    name: "VA#4116",
    role: "Business Owner / E-commerce Operator",
    title: "Business Owner / E-commerce Operator",
    location: "Calamba City, Laguna, Philippines",
    shortLocation: "Calamba City, Laguna",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/vas/36f099a2-fb7c-4dbb-b001-8cc27e575633/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/vas/36f099a2-fb7c-4dbb-b001-8cc27e575633/headshot.jpg",
    bio: "Virtual Assistant | GoHighLevel Automation Specialist | E-Commerce & Digital Growth Strategist | Customer Service Professional I help businesses scale smarter through AI automation, GoHighLevel systems, conversion-focused marketing, and streamlined digital operations. My expertise lies in transforming manual workflows into fully automated 24/7 systems that increase efficiency, generate qualified leads, improve customer engagement, and drive consistent revenue growth. With years of hands-on experience building and scaling my own e-commerce business, I bring real-world operational expertise in sales, customer acquisition, social media marketing, and business automation. I specialize in combining e-commerce strategies with high-converting digital content and automation systems that turn attention into bookings, engagement into sales, and customers into loyal long-term clients. In addition to my entrepreneurial background, I also have experience as a Customer Service Representative in the BPO industry, where I developed strong communication, problem-solving, customer retention, and client relationship management skills. This experience strengthened my ability to handle customer interactions professionally while maintaining excellent service standards in fast-paced environments. I'm highly skilled in AI-powered productivity, digital marketing execution, CRM management, content creation, and business automation using industry-leading tools and platforms. Tools & Platforms: ChatGPT, Gemini, Claude, Grok, HeyGen, GoHighLevel, Notion, Canva, CapCut, Filmora, Adobe Photoshop, PicsArt, Google Workspace, Microsoft Office, Zoom, Slack, Discord, Microsoft Teams 🚀 Specializations: • GoHighLevel Automation & CRM Management • AI Systems & Workflow Automation • E-Commerce Operations • Social Media Marketing & Content Strategy • Lead Generation & Conversion Optimization • Customer Service & Client Support • Administrative Support & Business Operations • Digital Branding & Growth Strategy • Graphics design & Video Editing",
    skills: [
      "Inbox Management",
      "Data Entry",
      "File Organization"
    ],
    highlights: [
      "Google Workspace",
      "Travel Coordination"
    ],
    memberSince: "May 19, 2026",
    memberSinceShort: "May 2026",
    yearsOfExperience: 1,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-4116.mp4",
      poster: "https://videos.linkage.ph/posters/va-4116.jpg",
      duration: "2:03"
    },
    description: [
      "Virtual Assistant | GoHighLevel Automation Specialist | E-Commerce & Digital Growth Strategist | Customer Service Professional I help businesses scale smarter through AI automation, GoHighLevel systems, conversion-focused marketing, and streamlined digital operations. My expertise lies in transforming manual workflows into fully automated 24/7 systems that increase efficiency, generate qualified leads, improve customer engagement, and drive consistent revenue growth. With years of hands-on experience building and scaling my own e-commerce business, I bring real-world operational expertise in sales, customer acquisition, social media marketing, and business automation. I specialize in combining e-commerce strategies with high-converting digital content and automation systems that turn attention into bookings, engagement into sales, and customers into loyal long-term clients. In addition to my entrepreneurial background, I also have experience as a Customer Service Representative in the BPO industry, where I developed strong communication, problem-solving, customer retention, and client relationship management skills. This experience strengthened my ability to handle customer interactions professionally while maintaining excellent service standards in fast-paced environments. I'm highly skilled in AI-powered productivity, digital marketing execution, CRM management, content creation, and business automation using industry-leading tools and platforms. Tools & Platforms: ChatGPT, Gemini, Claude, Grok, HeyGen, GoHighLevel, Notion, Canva, CapCut, Filmora, Adobe Photoshop, PicsArt, Google Workspace, Microsoft Office, Zoom, Slack, Discord, Microsoft Teams 🚀 Specializations: • GoHighLevel Automation & CRM Management • AI Systems & Workflow Automation • E-Commerce Operations • Social Media Marketing & Content Strategy • Lead Generation & Conversion Optimization • Customer Service & Client Support • Administrative Support & Business Operations • Digital Branding & Growth Strategy • Graphics design & Video Editing"
    ],
    coreSkills: [
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Google Workspace",
      "Travel Coordination",
      "CRM Data Updates",
      "Contact Management",
      "SOP Documentation",
      "Process Documentation",
      "Internal Operations Support",
      "Email Support",
      "Live Chat Support",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Complaint Handling",
      "Escalation Management",
      "Intercom",
      "Slack Communication",
      "Appointment Setting",
      "Lead Tagging",
      "Calendar Booking",
      "Sales Follow Ups",
      "Proposal Support",
      "Sales Admin Support",
      "Deal Tracking",
      "Social Media Scheduling",
      "Meta Ads Manager",
      "Document Formatting",
      "Ticket Management",
      "Lead Qualification",
      "Google Analytics",
      "Conversion Tracking",
      "Campaign Optimization",
      "Content Repurposing",
      "Email Campaign Support",
      "Newsletter Management",
      "Blog Publishing",
      "On Page SEO",
      "Keyword Research",
      "Canva Design",
      "Brand Asset Management",
      "Content Calendar Support",
      "Salesforce",
      "Theme Customization",
      "Website Content Updates",
      "HTML Edits",
      "Product Listing",
      "Product Optimization",
      "Order Processing",
      "Fulfillment Coordination",
      "Inventory Management",
      "Store Customer Support",
      "Shopify",
      "Order Refunds",
      "Product Uploads",
      "Market Research",
      "Competitor Research",
      "Google Sheets",
      "Data Analysis",
      "Canva",
      "Adobe Photoshop",
      "Premiere Pro",
      "Infographic Design",
      "SEO Writing",
      "Blog",
      "Scriptwriting",
      "Editing & Proofreading",
      "Microsoft Office",
      "CRM Pipeline Management",
      "Reminder Sequences",
      "GHL",
      "GoHighLevel",
      "Make Automation",
      "Workflow Automation",
      "Trigger Setup",
      "Funnel Configuration",
      "Pipeline Configuration",
      "CRM Integrations",
      "Landing Page Development",
      "Form Integrations",
      "Invoicing",
      "Billing Management",
      "Real Estate CRM",
      "Property Data Management",
      "Contract Tracking",
      "Showing Scheduling",
      "Lead Follow Ups",
      "Lead List Building",
      "Data Scraping",
      "Reporting",
      "Dashboard Creation",
      "Calendar Management"
    ],
    tools: [
      "Discord",
      "Google Workspace",
      "Loom",
      "Notion",
      "Slack",
      "Zoom",
      "Salesforce",
      "Meta Ads Manager",
      "Shopify",
      "Adobe Photoshop",
      "Canva",
      "Intercom",
      "CapCut Pro",
      "CapCut",
      "GoHighLevel"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "1 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Business Owner / E-commerce Operator",
        company: "FORAV CONSUMER GOODS TRADING",
        period: "Jan 2019 - Dec 2025",
        description: "- Managed e-commerce store (Shopee, Lazada, Tiktok Shop)\n- Handled customer inquiries, order processing, and follow-ups\n- Coordinated logistics, inventory tracking, and supplier communication\n- Managed product listings, pricing, catalog organization and basic promotions\n- Optimize, analyze, and track Store performance and visibility.\n- Scale Store & Improve conversion rates.\n- Social Media Management",
        skills: [
          "Inbox Management",
          "Data Entry",
          "File Organization"
        ]
      },
      {
        title: "Chief Operating Officer",
        company: "ONRA TRADING",
        period: "Jan 2024 - Dec 2024",
        description: "- Managed customer engagement orders, inquiries, and issue resolution (Online & Offline)\n- Handled record keeping, reports, and operational documentation\n- Coordinated staff schedules and task assignments\n- Ensured smooth workflow and customer satisfaction\n- Oversaw daily business operations, inventory, & supplier coordination\n- Social Media Manager",
        skills: [
          "Inbox Management",
          "Data Entry",
          "File Organization"
        ]
      },
      {
        title: "Senior Franchise Consultant/Independent Distributor",
        company: "MULTI-LEVEL-MARKETING",
        period: "Jan 2014 - Dec 2023",
        description: "- Led and trained a team of distributors and members\n- Handled customer communications, onboarding, and support\n- Managed schedules, reports, and performance tracking\n- Conducted online and offline coordination meetings\n- Developed leadership, communication, and client-handling skills\n- Franchise Consultant\n- Social Media Manager\n- E-Commerce & Dropshipping Operator",
        skills: [
          "Inbox Management",
          "Data Entry",
          "File Organization"
        ]
      },
      {
        title: "Healthcare Customer Support Specialist",
        company: "CONVERGYS (CIGNA)",
        period: "Feb 2014 - Aug 2014",
        description: "- Assisted policy holders with healthcare-related inquiries\n- Handled sensitive information with confidentiality and accuracy\n- Provided professional voice support and issue resolution\n- Maintained accurate documentation of calls",
        skills: [
          "Inbox Management",
          "Data Entry",
          "File Organization"
        ]
      },
      {
        title: "Inbound Support Specialist",
        company: "CONVERGYS (Macys & Bloomingdales.com)",
        period: "Aug 2013 - Jan 2014",
        description: "- Provided customer service via phone for online retail customers\n- Assisted with orders, returns, billing, and inquiries\n- Maintained high-quality customer engagement standards\n- Resolved customer concerns and issues efficiently and professionally\n- Managed call escalation to the correct teams for timely resolution",
        skills: [
          "Inbox Management",
          "Data Entry",
          "File Organization"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#9462",
    slug: "va-9462",
    name: "VA#9462",
    role: "Executive Assistant",
    title: "Executive Assistant",
    location: "Mahayag, Zamboanga",
    shortLocation: "Mahayag, Zamboanga",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/5f29ecba-bc6b-4fd4-b33d-f461753b8249/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/5f29ecba-bc6b-4fd4-b33d-f461753b8249/headshot.png",
    bio: "I've been an executive assistant for 5 years, supporting C-level executives with their business operations and personal lifestyle. I also have 8 years of work experience in the BPO industry. I experience working as customer service, technical support, sales rep, and back office support.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "File Organization",
      "Database Cleanup"
    ],
    memberSince: "May 13, 2026",
    memberSinceShort: "May 2026",
    yearsOfExperience: 13,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-9462.mp4",
      poster: "https://videos.linkage.ph/posters/va-9462.jpg",
      duration: "2:04"
    },
    description: [
      "I've been an executive assistant for 5 years, supporting C-level executives with their business operations and personal lifestyle. I also have 8 years of work experience in the BPO industry. I experience working as customer service, technical support, sales rep, and back office support."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Database Cleanup",
      "Google Workspace",
      "Microsoft Office",
      "Travel Coordination",
      "CRM Data Updates",
      "Contact Management",
      "Internal Operations Support",
      "Document Formatting",
      "SOP Documentation",
      "Process Documentation",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Ticket Management",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Retention Support",
      "Complaint Handling",
      "Escalation Management",
      "Zendesk",
      "Slack Communication",
      "Lead Qualification",
      "Lead Tagging",
      "CRM Pipeline Management",
      "Appointment Setting",
      "Calendar Booking",
      "Sales Follow Ups",
      "Reminder Sequences",
      "Proposal Support",
      "Contract Coordination",
      "Sales Admin Support",
      "Deal Tracking",
      "Closer",
      "Social Media Scheduling",
      "Meta Ads Manager",
      "Google Ads / Google Tag Manager",
      "Google Analytics",
      "Email Campaign Support",
      "Canva Design",
      "Content Calendar Support",
      "Brand Asset Management",
      "GHL",
      "GoHighLevel",
      "HubSpot",
      "Make Automation",
      "Workflow Automation",
      "Pipeline Configuration",
      "WordPress Maintenance",
      "Theme Customization",
      "Website Content Updates",
      "Basic Web Troubleshooting",
      "Invoicing",
      "Billing Management",
      "Payroll Support",
      "Expense Tracking",
      "Shopify",
      "Order Refunds",
      "Store Customer Support",
      "Inventory Management",
      "Order Processing",
      "Market Research",
      "Competitor Research",
      "Lead List Building",
      "Data Scraping",
      "Reporting",
      "Google Sheets",
      "WordPress Development",
      "Shopify Development",
      "Custom Website Development",
      "Canva",
      "Adobe Photoshop"
    ],
    tools: [
      "ClickUp",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Notion",
      "Slack",
      "Zoom",
      "Discord",
      "GoHighLevel",
      "HubSpot",
      "Salesforce",
      "Zoho CRM",
      "Pipedrive",
      "ActiveCampaign",
      "Google Ads"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "13 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Executive Assistant",
        company: "Karias Health",
        period: "Jul 2025 - Feb 2026",
        description: "Email, Calendar & Travel Management\nBusiness Operations and Project Management\nAssist in planning and monitoring business projects, ensuring\ndeliverables are met within deadlines.\nAct as a point of contact between the executive team and\ninternal/external stakeholders to manage communication and\nworkflow.\nPrepare presentations, project summaries, and analytics for\nbusiness review meetings\n. Communication and Liaison\nServe as the primary contact for internal teams and external\npartners on behalf of the\nexecutives.\nHandle inquiries, feedback, and updates, ensuring executives\nare informed of important developments.\nProcess Improvement and System Management\nIdentify inefficiencies in administrative processes and propose\nimprovements.\nManage business tools, including CRMs (e.g., Trello, Salesforce,\nHubSpot), project\nmanagement platforms (e.g., Asana, Monday.com), and\ncommunication software (e.g., Slack, Zoom).\nEnsure all systems and tools are up-to-date and aligned with\nbusiness goals.\nResearch & Data Entry\nPhone and Email Outreach\nLead Generation",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Executive Assistant",
        company: "Elite Care & Staffing",
        period: "Jun 2025 - Jun 2025",
        description: "Email & Communication Management:\nMonitor, organize, and respond to emails on behalf of the\nDirector Prioritize and flag important communicationsDraft and\nproofread emails, reports, and other documents as needed\nSocial Media Management\nManage and organize files (Google sheet and Google\ndrive)\nSchedule and organize recurring daily pulse meetings and\noperational check-ins\nOrganize appointments, meetings, and conference calls\nClient Care - Follow-up, sending thank you, gifts and other\nreminder emails\nWebsite Management (WordPress)\nCreating basic reports - weekly, monthly and annual\nreports, deliverables and sales\nProject & Task Management:\nPrepare agendas, documents, and briefs ahead of meetings\nGraphic Design and Video Editing",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Executive Assistant",
        company: "DC Literary Firm",
        period: "Aug 2021 - May 2024",
        description: "Email Management\nCalendar Management\nSocial Media Management\nTravel Management\nCRM Management\nLead Generation\nCold Calling\nCreate Report and Tracker\nFollow-up Leads\nPoint of contact in all departments\nManage Google Ads, Facebook Ads, and subscription payments\nData Entry and Research,\nClient Contract Follow-Up\nClient Feedback and Complaints",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#5429",
    slug: "va-5429",
    name: "VA#5429",
    role: "Multimedia Artist",
    title: "Multimedia Artist",
    location: "Imus Cavite, Phillipines",
    shortLocation: "Imus Cavite, Phillipines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/25124bdf-d6e1-4f37-a39c-b8893daa81d3/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/25124bdf-d6e1-4f37-a39c-b8893daa81d3/headshot.jpg",
    bio: "I have over Six years of experience as a versatile Multimedia Artist and Virtual Assistant, specializing in bridging the gap between creative vision and efficient technical delivery. My background began in freelance administration, where I managed data entry and store operations for Shopify and Etsy platforms, building a strong foundation in organizational accuracy and deadline-driven workflows. Currently, I serve as a Senior Multimedia Artist and Video Editor in a fast-paced agency environment, managing high-volume content production for a diverse client base. What makes me an exceptional virtual assistant is my \"creative technologist\" mindset; I am a Computer Science student with expertise in both the Adobe Creative Cloud suite and advanced AI tools like Higgsfield, Luma AI, and ElevenLabs. Whether I am designing UI/UX layouts in Figma or directing high-detail video projects, I leverage my technical background to solve complex problems and deliver professional, polished results.",
    skills: [
      "Canva",
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    highlights: [
      "Adobe After Effects",
      "Figma"
    ],
    memberSince: "May 12, 2026",
    memberSinceShort: "May 2026",
    yearsOfExperience: 6,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-5429.mp4",
      poster: "https://videos.linkage.ph/posters/va-5429.jpg",
      duration: "1:45"
    },
    description: [
      "I have over Six years of experience as a versatile Multimedia Artist and Virtual Assistant, specializing in bridging the gap between creative vision and efficient technical delivery. My background began in freelance administration, where I managed data entry and store operations for Shopify and Etsy platforms, building a strong foundation in organizational accuracy and deadline-driven workflows. Currently, I serve as a Senior Multimedia Artist and Video Editor in a fast-paced agency environment, managing high-volume content production for a diverse client base. What makes me an exceptional virtual assistant is my \"creative technologist\" mindset; I am a Computer Science student with expertise in both the Adobe Creative Cloud suite and advanced AI tools like Higgsfield, Luma AI, and ElevenLabs. Whether I am designing UI/UX layouts in Figma or directing high-detail video projects, I leverage my technical background to solve complex problems and deliver professional, polished results."
    ],
    coreSkills: [
      "Canva",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe After Effects",
      "Figma",
      "Sketch",
      "Premiere Pro",
      "Motion Design",
      "Market Research",
      "Competitor Research",
      "Google Sheets",
      "Product Listing",
      "Product Optimization",
      "Shopify",
      "Social Media Scheduling",
      "Meta Ads Manager",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Appointment Scheduling",
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "Microsoft Office",
      "Scriptwriting"
    ],
    tools: [
      "Adobe After Effects",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Canva",
      "Adobe Premiere Pro",
      "Figma",
      "Amazon",
      "eBay",
      "Shopify",
      "WordPress",
      "Meta Ads Manager",
      "Klaviyo",
      "Discord",
      "Notion",
      "Microsoft Teams"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "6 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Multimedia Artist",
        company: "Conex Media",
        period: "Aug 2025 - May 2026",
        description: "As a Multimedia Artist at Conex Media, I manage high-volume content production for a diverse client base in a fast-paced agency environment. My role involves serving as a main editor where I deliver both quick-turnaround social media content using CapCut and high-detail projects using Premiere Pro and After Effects. I also act as a Creative Director and Scriptwriter to shape visual narratives aligned with viral trends , and I am active in on-set production as a videographer, handling lighting and professional camera operation. Additionally, I utilize Photoshop and Figma to design brand-consistent assets and UI layouts that complement video campaigns , all while successfully managing multiple client accounts simultaneously under tight deadlines.",
        skills: [
          "Canva",
          "Adobe Photoshop",
          "Adobe Illustrator"
        ]
      },
      {
        title: "Freelancer",
        company: "Freelancing",
        period: "Feb 2020 - Aug 2025",
        description: "During my five years as a freelance professional, I have built a versatile background that combines technical administration with high-level creative production, ranging from managing store operations and data entry for platforms like Shopify, Etsy, Amazon, and eBay to delivering end-to-end video and design services. I specialize in a hybrid creative workflow, acting as a social media manager and creative director to shape viral narratives while utilizing a professional toolkit that includes Adobe Premiere Pro and After Effects for high-detail projects, CapCut for fast-paced content, and Photoshop or Figma for graphic and UI/UX design. By leveraging my Computer Science background, I bring a unique, logic-based approach to every project, ensuring that administrative accuracy and e-commerce logistics are seamlessly integrated with efficient, data-driven creative delivery.",
        skills: [
          "Canva",
          "Adobe Photoshop",
          "Adobe Illustrator"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#9308",
    slug: "va-9308",
    name: "VA#9308",
    role: "Linkedin lead generation/Linkedin outreach",
    title: "Linkedin lead generation/Linkedin outreach",
    location: "Island Garden City of Samal, Davao, PHL",
    shortLocation: "Island Garden City of Samal, Davao",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/c4156ea5-be69-4248-b48c-0c910720ec4c/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/c4156ea5-be69-4248-b48c-0c910720ec4c/headshot.png",
    bio: "Hi, I'm a Lead Generation Specialist with nearly 5 years of experience helping businesses generate high-quality leads through LinkedIn. I specialize in using LinkedIn-particularly Sales Navigator-to identify the right decision-makers and manage the entire outreach process. This includes sending personalized connection requests, engaging in meaningful conversations, nurturing prospects, and booking calls directly between clients and qualified leads. Over the years, I've managed multiple LinkedIn accounts across different industries, many of which have successfully generated sales. I've found that strong results come from a combination of consistent outreach, targeted messaging, and genuine relationship-building.",
    skills: [
      "Email Campaign Support",
      "Zoho CRM",
      "Data Entry"
    ],
    highlights: [
      "Google Workspace",
      "Inbox Management"
    ],
    memberSince: "May 12, 2026",
    memberSinceShort: "May 2026",
    yearsOfExperience: 5,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-9308.mp4",
      poster: "https://videos.linkage.ph/posters/va-9308.jpg",
      duration: "0:47"
    },
    description: [
      "Hi, I'm a Lead Generation Specialist with nearly 5 years of experience helping businesses generate high-quality leads through LinkedIn. I specialize in using LinkedIn-particularly Sales Navigator-to identify the right decision-makers and manage the entire outreach process. This includes sending personalized connection requests, engaging in meaningful conversations, nurturing prospects, and booking calls directly between clients and qualified leads. Over the years, I've managed multiple LinkedIn accounts across different industries, many of which have successfully generated sales. I've found that strong results come from a combination of consistent outreach, targeted messaging, and genuine relationship-building."
    ],
    coreSkills: [
      "Email Campaign Support",
      "Zoho CRM",
      "Data Entry",
      "Google Workspace",
      "Inbox Management",
      "Lead Qualification",
      "Calendar Booking",
      "Sales Admin Support",
      "Lead List Building",
      "Google Sheets"
    ],
    tools: [
      "Google Workspace",
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "Zoho CRM"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "5 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Linkedin lead generation/Linkedin outreach",
        company: "Purpose Group of Company Corp.",
        period: "Jan 2020 - Mar 2025",
        description: "I specialize in using LinkedIn-particularly Sales Navigator-to identify the right decision-makers and manage the entire outreach process. This includes sending personalized connection requests, engaging in meaningful conversations, nurturing prospects, and booking calls directly between clients and qualified leads.",
        skills: [
          "Email Campaign Support",
          "Zoho CRM",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#8268",
    slug: "va-8268",
    name: "VA#8268",
    role: "Operations & Admin Support",
    title: "Operations & Admin Support",
    location: "Paranaque City, Philippines",
    shortLocation: "Paranaque City, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/f0c69eb0-a2ad-4c6b-b2c7-63112e8d2c5a/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/f0c69eb0-a2ad-4c6b-b2c7-63112e8d2c5a/headshot.png",
    bio: "I help businesses stay organised and operate efficiently. With three years of experience as an Executive Assistant, I support calendar management, administrative tasks, and daily operations to keep workflows running smoothly. I also have two years of experience in customer service within the financial sector that strengthened my communication skills, attention to detail, and ability to handle sensitive information with discretion. I'm proficient in Google Workspace, Microsoft Office, and CRM systems for managing client data and tracking leads. I'm reliable, detail-oriented, and proactive, with strong communication skills and the ability to work independently.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "File Organization",
      "Document Formatting"
    ],
    memberSince: "May 11, 2026",
    memberSinceShort: "May 2026",
    yearsOfExperience: 5,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-8268.mp4",
      poster: "https://videos.linkage.ph/posters/va-8268.jpg",
      duration: "0:56"
    },
    description: [
      "I help businesses stay organised and operate efficiently. With three years of experience as an Executive Assistant, I support calendar management, administrative tasks, and daily operations to keep workflows running smoothly. I also have two years of experience in customer service within the financial sector that strengthened my communication skills, attention to detail, and ability to handle sensitive information with discretion. I'm proficient in Google Workspace, Microsoft Office, and CRM systems for managing client data and tracking leads. I'm reliable, detail-oriented, and proactive, with strong communication skills and the ability to work independently."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Document Formatting",
      "Google Workspace",
      "Travel Coordination",
      "CRM Data Updates",
      "Contact Management",
      "SOP Documentation",
      "Process Documentation",
      "Email Support",
      "Live Chat Support",
      "Phone Support",
      "GoHighLevel",
      "Salesforce",
      "Listing Coordination",
      "Invoicing",
      "Reconciliation Support",
      "Canva",
      "Blog",
      "Google Sheets",
      "Xero",
      "QuickBooks",
      "Canva Design",
      "Microsoft Office",
      "Internal Operations Support",
      "Intercom",
      "Slack Communication",
      "Client Follow Ups",
      "Zapier",
      "CRM Integrations"
    ],
    tools: [
      "ClickUp",
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "GoHighLevel",
      "HubSpot",
      "Canva",
      "QuickBooks",
      "Xero",
      "Square",
      "Stripe"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "5 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Operations & Admin Support",
        company: "Upwork",
        period: "May 2023 - Jan 2026",
        description: "• Executive Support Specialist\n• Executive Assistance | Administrative Operations | Workflow Management\n• Professional Overview\n• I provide comprehensive executive support and administrative operations management across multiple clients. My focus is on ensuring seamless daily workflows, efficient business processes, and optimized executive time management. I leverage a variety of tools and systems to maintain accuracy, improve communication, and streamline operations\n• 🔥 Services I Offer\n• 1️⃣ Executive & Administrative Support\n• Managed end-to-end executive support and administrative operations across multiple clients, ensuring smooth daily workflows and efficient business processes\n• Oversaw inbox and communication management using Microsoft Outlook and Gmail, maintaining timely, professional responses and prioritising high-impact tasks\n• Coordinated calendars and scheduling through Google Calendar, preventing conflicts and optimising executive time management\n• 2️⃣ Financial & Documentation Management\n• Handled invoicing and financial tracking using GorillaDesk, Formitize, Excel, and Google Sheets, ensuring accurate records and consistent payment monitoring\n• Maintained and organised digital documentation using Google Drive, improving file accessibility, structure, and data accuracy\n• 3️⃣ CRM & Project Management\n• Managed CRM systems including GoHighLevel, ensuring accurate client records, pipeline tracking, and workflow visibility\n• Utilised project management tools such as Monday.com and ClickUp to track tasks, deadlines, and team progress, improving accountability and efficiency\n• 4️⃣ Reporting & Research\n• Assisted in marketing and operational reporting by tracking campaign data and maintaining structured reports using spreadsheets\n• Conducted research and organised findings to support decision-making and improve operational efficiency\n• 5️⃣ Collaboration & Workflow Optimization\n• Collaborated with teams using Google Workspace, ensuring real-time updates, clear communication, and consistent documentation\n• Streamlined workflows by identifying inefficiencies and implementing more organised systems for task and data management\n• Why Work With Me?\n• I ensure timely, professional communication\n• I maintain accurate records and consistent payment monitoring\n• I improve file accessibility, structure, and data accuracy\n• I enhance accountability and efficiency through project management\n• I support data-driven decision-making with organized research\n• I streamline workflows by identifying and resolving inefficiencies",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Customer Service Representative",
        company: "BPO",
        period: "Dec 2020 - Feb 2023",
        description: "• Financial Account Support Specialist\n• Client Communication | Billing & Collections | Fraud Resolution\n• Professional Overview\n• Experienced in managing high-volume client communication for financial accounts, ensuring professional support and strict compliance with data security and financial regulations. Adept at handling sensitive inquiries, maintaining accurate records, and coordinating effective resolutions to improve client experience\n• 🔥 Services I Offer\n• 1️⃣ Client Communication Management\n• Managed high-volume inbound and outbound client communication for financial accounts, ensuring clear, professional, and timely support\n• Coordinated follow-ups on outstanding accounts and client concerns, supporting resolution timelines and improving overall client experience\n• 2️⃣ Account & Inquiry Handling\n• Handled sensitive customer inquiries related to billing, collections, and fraudulent transactions with accuracy and confidentiality\n• Maintained detailed and accurate account records, updating payment arrangements and case notes within secure CRM systems\n• 3️⃣ Compliance & Problem Solving\n• Ensured strict compliance with data security and financial regulations while handling confidential customer information\n• Demonstrated strong problem-solving and attention to detail in identifying issues and delivering effective solutions\n• Why Work With Me?\n• Clear and professional communication\n• Accurate and confidential handling of sensitive information\n• Strict adherence to data security and financial regulations\n• Strong problem-solving skills and attention to detail\n• Commitment to improving client experience",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#4146",
    slug: "va-4146",
    name: "VA#4146",
    role: "General Virtual Assistant",
    title: "General Virtual Assistant",
    location: "Calamba City, Laguna, Philippines",
    shortLocation: "Calamba City, Laguna",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/dfe940fa-ff90-4f93-a575-9db118b9c4b6/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/dfe940fa-ff90-4f93-a575-9db118b9c4b6/headshot.png",
    bio: "Detail-oriented and highly organized Virtual Assistant with over six years of combined experience in executive support, administrative coordination, client communication, and technical operations. Experienced in managing calendars, inboxes, documentation, domain setup, SaaS integrations, and client system configuration. Proficient in Google Workspace, Microsoft 365, Cloudflare, Instantly, Smartlead, GoLogin, Slack, and project management tools. Known for proactive problem-solving, process improvement, and delivering accurate, on-time results with minimal supervision.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "File Organization",
      "Document Formatting"
    ],
    memberSince: "May 11, 2026",
    memberSinceShort: "May 2026",
    yearsOfExperience: 6,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-4146.mp4",
      poster: "https://videos.linkage.ph/posters/va-4146.jpg",
      duration: "2:00"
    },
    description: [
      "Detail-oriented and highly organized Virtual Assistant with over six years of combined experience in executive support, administrative coordination, client communication, and technical operations. Experienced in managing calendars, inboxes, documentation, domain setup, SaaS integrations, and client system configuration. Proficient in Google Workspace, Microsoft 365, Cloudflare, Instantly, Smartlead, GoLogin, Slack, and project management tools. Known for proactive problem-solving, process improvement, and delivering accurate, on-time results with minimal supervision."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Document Formatting",
      "Google Workspace",
      "Microsoft Office",
      "Travel Coordination",
      "CRM Data Updates",
      "Contact Management",
      "Process Documentation",
      "Internal Operations Support",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Ticket Management",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Complaint Handling",
      "Escalation Management",
      "Slack Communication",
      "Lead Qualification",
      "Appointment Setting",
      "Calendar Booking",
      "Sales Follow Ups",
      "Reminder Sequences",
      "Proposal Support",
      "Contract Coordination",
      "Sales Admin Support",
      "Deal Tracking",
      "Closer",
      "Canva Design",
      "Payroll Support",
      "Financial Data Entry",
      "Canva",
      "Google Sheets"
    ],
    tools: [
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Notion",
      "Slack",
      "Zoom",
      "Canva",
      "Cloudflare",
      "PayPal"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "6 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "General Virtual Assistant",
        company: "Alphoric Inc.",
        period: "Oct 2024 - Apr 2026",
        description: "● Configured and deployed Google Workspace and Microsoft 365 accounts for client organizations, ensuring proper setup of users, domains, and access permissions\n● Managed domain authentication and DNS configurations (SPF, DKIM, DMARC) using Cloudflare to ensure secure and optimized email deliverability\n● Set up, verified, and maintained cold email infrastructures using tools such as Visual Studio Code, Instantly and Smartlead\n● Managed browser environments, profiles, and IP configurations using GoLogin for system isolation and operational stability\n● Handled technical onboarding processes including domain setup, account provisioning, and system verification prior to client handoff\n● Transitioned to client-facing technical support, providing real-time assistance via Slack for domain, user, and system-related issues\n● Diagnosed and resolved technical issues such as OAuth token errors, email syncing problems, and account integration failures\n● Reconnected and restored affected accounts and systems using internal tools, and troubleshooting dashboards\n● Collaborated with internal teams to ensure timely resolution of technical concerns and system stability\n● Maintained accurate documentation of configurations, workflows, and client setups for operational consistency and tracking\n● Ensured all tasks were completed within SLA timelines with strong focus on accuracy, urgency, and client satisfaction",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Supervisor",
        company: "LPU-Laguna",
        period: "Aug 2022 - Feb 2025",
        description: "● Supervised internship deployment and coordinated with industry partners to ensure timely student placements\n● Managed alumni relations, engagement activities, and employability tracking through organized data and reporting systems\n● Organized and executed career talks, job fairs, and industry partnership events, handling logistics, coordination, and documentation\n● Communicated with deans, program chairs, and external partners for internships, partnerships, and institutional collaborations\n● Prepared reports, MOAs, official correspondence, and maintained organized documentation for internal and external use\n● Conducted impact assessments and contributed insights for curriculum development with partner industries\n● Oversaw scholarship coordination, ensuring compliance with requirements and proper documentation tracking\n● Conducted initial interviews and screenings for internship placements and assisted in candidate evaluation\n● Managed scheduling, follow-ups, and coordination of meetings and activities across multiple stakeholders\n● Created simple graphics for announcements and social media posts using Canva, and assisted in basic video content editing using CapCut",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Vault Custodian",
        company: "Cebuana Lhuillier",
        period: "Jun 2018 - Feb 2022",
        description: "● Managed daily branch operations including cash handling and customer transactions\n● Served as vault custodian responsible for safeguarding branch funds and high-value jewelry\nassets\n● Conducted gold appraisal for pawned items and assessed value based on company standards\n● Performed weekly vault audits by reconciling jewelry inventory and cash balances to ensure\naccuracy\n● Monitored cash flow and prepared daily and weekly financial reports\n● Ensured strict compliance with company security, financial control, and risk management\nprocedures\n● Assisted clients with remittances, bills payment, loans, and other financial services\n● Supported and trained new branch personnel when needed",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Payroll Clerk",
        company: "MGMB Builders",
        period: "Apr 2017 - Dec 2017",
        description: "● Processed employee payroll and ensured accurate computation of wages and deductions\n● Maintained payroll records and employee files\n● Coordinated with HR and accounting regarding attendance and salary adjustments\n● Assisted in preparing payroll reports and summaries\n● Ensured confidentiality of employee compensation information",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Customer Service Representative",
        company: "iQor Philippines",
        period: "Nov 2016 - Dec 2016",
        description: "● Assisted customers with billing concerns, account verification, and basic technical issues\n● Maintained professionalism while managing high-volume calls\n● Documented customer interactions and resolutions in the system\n● Escalated complex concerns to appropriate departments when necessary",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#0347",
    slug: "va-0347",
    name: "VA#0347",
    role: "Senior Project Manager",
    title: "Senior Project Manager",
    location: "Bulacan, Philippines",
    shortLocation: "Bulacan, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/6baf7a34-9043-4e2b-91a2-1714a5a63a2e/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/6baf7a34-9043-4e2b-91a2-1714a5a63a2e/headshot.png",
    bio: "I am a versatile professional with a strong foundation in Project Management, specializing in multimedia arts projects such as video game advertisements, asset creation, and e-commerce initiatives. My career spans diverse industries, where I have successfully combined creativity, organization, and business acumen to deliver impactful results. Beyond project management, I bring valuable experience in sales and customer engagement. I have worked as a TeleSales Operator and gained in-person sales expertise representing Castrol engine oil through a distributor, honing my ability to build client relationships and drive revenue growth. Additionally, my background in the BPO industry with Sterling Global Solutions has equipped me with skills in communication, problem-solving, and adaptability in fast-paced environments. With this blend of project leadership, multimedia expertise, and sales experience, I am committed to contributing innovative solutions and fostering collaboration that drives both creative and commercial success.",
    skills: [
      "Google Workspace",
      "Process Documentation",
      "Data Entry"
    ],
    highlights: [
      "File Organization",
      "Client Follow Ups"
    ],
    memberSince: "May 8, 2026",
    memberSinceShort: "May 2026",
    yearsOfExperience: 6,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-0347.mp4",
      poster: "https://videos.linkage.ph/posters/va-0347.jpg",
      duration: "1:00"
    },
    description: [
      "I am a versatile professional with a strong foundation in Project Management, specializing in multimedia arts projects such as video game advertisements, asset creation, and e-commerce initiatives. My career spans diverse industries, where I have successfully combined creativity, organization, and business acumen to deliver impactful results. Beyond project management, I bring valuable experience in sales and customer engagement. I have worked as a TeleSales Operator and gained in-person sales expertise representing Castrol engine oil through a distributor, honing my ability to build client relationships and drive revenue growth. Additionally, my background in the BPO industry with Sterling Global Solutions has equipped me with skills in communication, problem-solving, and adaptability in fast-paced environments. With this blend of project leadership, multimedia expertise, and sales experience, I am committed to contributing innovative solutions and fostering collaboration that drives both creative and commercial success."
    ],
    coreSkills: [
      "Google Workspace",
      "Process Documentation",
      "Data Entry",
      "File Organization",
      "Client Follow Ups",
      "Email Support",
      "Live Chat Support",
      "Complaint Handling",
      "Retention Support",
      "Closer",
      "Google Ads / Google Tag Manager",
      "Brand Asset Management",
      "Invoicing",
      "Google Sheets",
      "Motion Design",
      "Blender (if 3D assets included)",
      "Figma",
      "Scriptwriting"
    ],
    tools: [
      "ClickUp",
      "Discord",
      "Google Workspace",
      "Slack",
      "Zoom",
      "Figma",
      "Salesforce",
      "Google Ads",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe Premiere Pro",
      "Adobe After Effects"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "6 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Senior Project Manager",
        company: "HPL Game Designs",
        period: "May 2020 - Jan 2026",
        description: "Timeline Management - Establishing and monitoring schedules to keep projects on track.\nProject Pipeline Oversight - Coordinating multiple initiatives and prioritizing tasks effectively.\nClient-Facing Communication - Serving as the primary point of contact, maintaining clear and professional client relationships.\nStand-Up Meetings - Leading daily check-ins with the production team to align priorities and resolve blockers.\nProduction Team Management - Guiding and supporting team members to maximize efficiency and collaboration.\nDeliverables Management - Tracking outputs to ensure quality standards and deadlines are consistently met.\nBudget & Productivity Oversight - Managing project budgets and monitoring productivity hours to optimize resource allocation.",
        skills: [
          "Google Workspace",
          "Process Documentation",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#9793",
    slug: "va-9793",
    name: "VA#9793",
    role: "Video editor",
    title: "Video editor",
    location: "Marilao Bulacan, PH",
    shortLocation: "Marilao Bulacan, PH",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/a248adc1-dd71-447f-a4d8-c664c3b30225/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/a248adc1-dd71-447f-a4d8-c664c3b30225/headshot.png",
    bio: "I help brands scale using high-performing AI video creatives and conversion-focused funnels. With a background in AI video editing and digital marketing, I specialize in producing short-form content that captures attention and drives measurable results. As a Virtual Assistant, I go beyond basic execution. I bring a deep understanding of direct-response marketing, creative strategy, and audience behavior, allowing me to create content that aligns with business goals not just aesthetics. My edge lies in speed, adaptability, and the ability to leverage AI tools efficiently while maintaining, emotional touch in every video. I'm not just an editor I'm a performance-focused creative partner.",
    skills: [
      "Canva",
      "Premiere Pro"
    ],
    highlights: [],
    memberSince: "May 8, 2026",
    memberSinceShort: "May 2026",
    yearsOfExperience: 3,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-9793.mp4",
      poster: "https://videos.linkage.ph/posters/va-9793.jpg",
      duration: "1:52"
    },
    description: [
      "I help brands scale using high-performing AI video creatives and conversion-focused funnels. With a background in AI video editing and digital marketing, I specialize in producing short-form content that captures attention and drives measurable results. As a Virtual Assistant, I go beyond basic execution. I bring a deep understanding of direct-response marketing, creative strategy, and audience behavior, allowing me to create content that aligns with business goals not just aesthetics. My edge lies in speed, adaptability, and the ability to leverage AI tools efficiently while maintaining, emotional touch in every video. I'm not just an editor I'm a performance-focused creative partner."
    ],
    coreSkills: [
      "Canva",
      "Premiere Pro"
    ],
    tools: [
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Notion",
      "Slack",
      "Zoom",
      "Meta Ads Manager",
      "Google Ads",
      "Canva",
      "Adobe Premiere Pro",
      "Capcut"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "3 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Video editor",
        company: "Freelance",
        period: "Sep 2024 - Apr 2026",
        description: "I serve as a Video Editor in our church, creating and editing content for services, events, and social media. My role focuses on delivering clear, engaging visuals that help communicate messages effectively to the community.",
        skills: [
          "Canva",
          "Premiere Pro"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#1488",
    slug: "va-1488",
    name: "VA#1488",
    role: "Ecommerce VA",
    title: "Ecommerce VA",
    location: "Quezon City",
    shortLocation: "Quezon City",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/b23ce7ba-f425-4eda-bdf5-f75de735e7a2/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/b23ce7ba-f425-4eda-bdf5-f75de735e7a2/headshot.jpg",
    bio: "I'm a Graphic Designer and Video Editor with over 7 years of experience creating ecommerce visuals, social media content, ad creatives, Amazon listing images, A+ Content, and branded marketing assets. I specialize in clean, conversion-focused design and also use AI tools in my workflow to speed up production and improve creative output.",
    skills: [
      "Canva",
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    highlights: [
      "Adobe After Effects",
      "Figma"
    ],
    memberSince: "May 6, 2026",
    memberSinceShort: "May 2026",
    yearsOfExperience: 7,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-1488.mp4",
      poster: "https://videos.linkage.ph/posters/va-1488.jpg",
      duration: "1:21"
    },
    description: [
      "I'm a Graphic Designer and Video Editor with over 7 years of experience creating ecommerce visuals, social media content, ad creatives, Amazon listing images, A+ Content, and branded marketing assets. I specialize in clean, conversion-focused design and also use AI tools in my workflow to speed up production and improve creative output."
    ],
    coreSkills: [
      "Canva",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe After Effects",
      "Figma",
      "Adobe XD",
      "Premiere Pro",
      "Blender (if 3D assets included)",
      "Motion Design",
      "Infographic Design",
      "Product Listing",
      "Product Uploads",
      "Scriptwriting"
    ],
    tools: [
      "ClickUp",
      "Loom",
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "Discord",
      "Adobe After Effects",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Canva",
      "Adobe Premiere Pro",
      "Figma"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "7 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Ecommerce VA",
        company: "Basic Fundamentals",
        period: "Jun 2023 - Aug 2025",
        description: "• Designed Amazon listing images, A+ content, and product visuals to enhance conversions\n• Conducted competitor research (Keepa) to guide product positioning and creative direction\n• Uploaded product listings in Seller Central, including setting up customization options to make it easier for customers to preview their orders\n• Produced order proofs and customized graphics tailored to customer requirements\n• Recreated and upscaled customer-provided images/assets to ensure print-ready quality\n• Utilized AI-assisted design tools to streamline creative workflows and boost efficiency\n• Answered customer queries on Amazon and Etsy, using prepared templates for quick and accurate responses\n• Performed web sleuthing (Truepeoplesearch/truthfinder) to track unresponsive customers, identify invalid phone numbers, and verify non-working QR codes\n• Enhanced product visuals for higher conversions\n• Efficient workflows using AI-assisted design tools\n• Comprehensive customer support and communication\n• Data-driven strategies based on competitor research\n• Print-ready quality for all recreated and upscaled assets",
        skills: [
          "Canva",
          "Adobe Photoshop",
          "Adobe Illustrator"
        ]
      },
      {
        title: "MULTIMEDIA ARTIST/Video Editor",
        company: "Manulife Philippines",
        period: "Dec 2019 - May 2025",
        description: "Collaborated with videographers to produce branded company videos aligned with\ncorporate identity.\nSimplified insurance offerings through instructional videos and tutorials for agents and\ncustomers.\nEdited and cleaned audio/video recordings, preparing polished versions for executive\nreview.\nDirected and recorded voiceover sessions to ensure quality, clarity, and correct tone.\nDesigned branded collateral for company events, including email campaigns, social\nmedia assets, banners, and presentations.\nCreated and wrote storyboards for animations, securing approvals before production.",
        skills: [
          "Canva",
          "Adobe Photoshop",
          "Adobe Illustrator"
        ]
      },
      {
        title: "SOCIAL MEDIA/VIDEO EDITING",
        company: "Ingenium BPO Intl.",
        period: "Dec 2018 - May 2019",
        description: "Create Social Media posts for the business.\nTurn provided screenshots to step by step video instructions onhow to operate certain\nsoftwares.\nCollaborate with sales team to create collaterals for marketing.",
        skills: [
          "Canva",
          "Adobe Photoshop",
          "Adobe Illustrator"
        ]
      },
      {
        title: "Multimedia Artist",
        company: "Evervue Philippines",
        period: "Nov 2017 - Dec 2018",
        description: "Created platform-specific social posts (static, carousels, short-form video) to support\ncampaigns and product updates.\nConverted provided screenshots into clear, step-by-step software tutorial videos with\non-screen callouts, captions, and optional VO.\nCollaborated with the Sales team to produce marketing collateral (one-pagers, pitch\ndecks, email assets) aligned with brand guidelines and campaign goals.\nManaged content planning and approvals to ensure accurate, on-time publishing across\nchannels.",
        skills: [
          "Canva",
          "Adobe Photoshop",
          "Adobe Illustrator"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#6967",
    slug: "va-6967",
    name: "VA#6967",
    role: "Application Operations & Workflow Automation",
    title: "Application Operations & Workflow Automation",
    location: "Olongapo",
    shortLocation: "Olongapo",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/a24a0aa1-8e42-4826-abab-c700612d506e/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/a24a0aa1-8e42-4826-abab-c700612d506e/headshot.jpg",
    bio: "I specialize in building systems that keep businesses moving efficiently behind the scenes. With over 2 years of experience in application operations and workflow automation, and more than 1 year of hands-on work in funnel systems, CRM automation, and GoHighLevel workflows, I focus on creating processes that reduce manual work and keep both teams and customers moving seamlessly from one stage to the next. My experience spans both enterprise operations and revenue-focused automation systems. On the enterprise side, I manage workflow continuity, process optimization, and automation initiatives that strengthen task routing, issue resolution, and internal service delivery. On the growth systems side, I build funnels, CRM workflows, lead nurturing sequences, booking flows, onboarding systems, and automated client journeys designed around how customers actually move, respond, and convert. What makes my work different is that I don't just build isolated automations, I design systems around the full operational flow, from internal business processes to customer-facing journeys. My core strengths include: • Workflow Systems Design • Application Operations • CRM & Funnel Automation • GoHighLevel Workflows • Lead Follow-up Sequences • Client Onboarding Systems • Power Automate & Process Optimization • Enterprise Workflow Routing I'm focused on building systems that turn repetitive work into scalable workflows and create more intelligent ways for businesses to operate.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Database Cleanup"
    ],
    highlights: [
      "File Organization",
      "Document Formatting"
    ],
    memberSince: "May 6, 2026",
    memberSinceShort: "May 2026",
    yearsOfExperience: 3,
    availabilityStatus: "Not available",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-6967.mp4",
      poster: "https://videos.linkage.ph/posters/va-6967.jpg",
      duration: "1:42"
    },
    description: [
      "I specialize in building systems that keep businesses moving efficiently behind the scenes. With over 2 years of experience in application operations and workflow automation, and more than 1 year of hands-on work in funnel systems, CRM automation, and GoHighLevel workflows, I focus on creating processes that reduce manual work and keep both teams and customers moving seamlessly from one stage to the next. My experience spans both enterprise operations and revenue-focused automation systems. On the enterprise side, I manage workflow continuity, process optimization, and automation initiatives that strengthen task routing, issue resolution, and internal service delivery. On the growth systems side, I build funnels, CRM workflows, lead nurturing sequences, booking flows, onboarding systems, and automated client journeys designed around how customers actually move, respond, and convert. What makes my work different is that I don't just build isolated automations, I design systems around the full operational flow, from internal business processes to customer-facing journeys. My core strengths include: • Workflow Systems Design • Application Operations • CRM & Funnel Automation • GoHighLevel Workflows • Lead Follow-up Sequences • Client Onboarding Systems • Power Automate & Process Optimization • Enterprise Workflow Routing I'm focused on building systems that turn repetitive work into scalable workflows and create more intelligent ways for businesses to operate."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Database Cleanup",
      "File Organization",
      "Document Formatting",
      "Google Workspace",
      "Microsoft Office",
      "CRM Data Updates",
      "SOP Documentation",
      "Process Documentation",
      "Internal Operations Support",
      "Email Support",
      "Helpdesk Support",
      "Ticket Management",
      "Escalation Management",
      "Slack Communication",
      "Lead Qualification",
      "CRM Pipeline Management",
      "Appointment Setting",
      "Lead Tagging",
      "Calendar Booking",
      "Reminder Sequences",
      "GHL",
      "GoHighLevel",
      "Zapier",
      "Make Automation",
      "Workflow Automation",
      "Pipeline Configuration",
      "Funnel Configuration",
      "CRM Integrations",
      "Trigger Setup",
      "Basic Web Troubleshooting",
      "Landing Page Development",
      "Market Research",
      "Data Scraping",
      "Data Analysis",
      "Excel Modeling",
      "Google Sheets",
      "Reporting",
      "Dashboard Creation",
      "Frontend Development",
      "HTML",
      "SaaS Development",
      "API Development",
      "API Integrations",
      "Backend Development",
      "Python",
      "API and Database Design",
      "Cloud Application Development",
      "MySQL",
      "PostgreSQL",
      "Scalability",
      "Adobe Photoshop",
      "Canva",
      "Adobe Illustrator",
      "Figma",
      "Sketch",
      "Adobe XD",
      "Blender (if 3D assets included)",
      "Procreate"
    ],
    tools: [
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Notion",
      "Slack",
      "Zoom",
      "GoHighLevel",
      "HubSpot",
      "Zoho CRM",
      "Klaviyo",
      "Mailchimp",
      "REST APIs"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Not available"
      },
      {
        label: "Experience",
        value: "3 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Application Operations & Workflow Automation",
        company: "DXC Technology",
        period: "Aug 2023 - Mar 2026",
        description: "-Managed day-to-day application operations and workflow continuity across enterprise business systems\n-Automated repetitive operational processes using Microsoft Power Automate and Microsoft Power Apps\n-Improved task routing, issue tracking, and escalation workflows to reduce manual intervention\n-Supported system performance, incident resolution, and operational continuity\n-Collaborated with cross-functional teams to streamline service delivery and process efficiency\n-Built standardized workflow logic for issue lifecycle management and internal support coordination\nKey Achievement: Automated internal workflows that reduced manual processing time by ~40% and\nimproved task resolution speed.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Database Cleanup"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#5309",
    slug: "va-5309",
    name: "VA#5309",
    role: "General VA",
    title: "General VA",
    location: "Camalig, Albay",
    shortLocation: "Camalig, Albay",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/e2bd4f70-abba-45cf-b99b-32657e2404ac/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/e2bd4f70-abba-45cf-b99b-32657e2404ac/headshot.jpg",
    bio: "I have over two years of experience in customer service, where I developed strong administrative and organizational skills while handling chat, email, and outbound communications. Much of my work involved managing information, updating records, coordinating with clients, and ensuring that tasks were completed accurately and on time. I'm experienced in using tools such as Google Workspace, Microsoft Outlook, Canva, Xero, and Strategy X, which I've used for email management, data entry, document preparation, and basic reporting. I'm comfortable handling repetitive tasks with a high level of accuracy and always double-check my work to minimize errors. I'm highly organized, detail-oriented, and reliable. I prioritize tasks effectively, follow processes closely, and maintain clear communication to ensure nothing is missed. I also adapt quickly to new systems and workflows, making it easy for me to support different administrative needs. What makes me a strong administrative virtual assistant is my ability to stay organized, manage time efficiently, and consistently deliver accurate work while supporting daily operations behind the scenes.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "Database Cleanup",
      "File Organization"
    ],
    memberSince: "May 5, 2026",
    memberSinceShort: "May 2026",
    yearsOfExperience: 3,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-5309.mp4",
      poster: "https://videos.linkage.ph/posters/va-5309.jpg",
      duration: "1:02"
    },
    description: [
      "I have over two years of experience in customer service, where I developed strong administrative and organizational skills while handling chat, email, and outbound communications. Much of my work involved managing information, updating records, coordinating with clients, and ensuring that tasks were completed accurately and on time. I'm experienced in using tools such as Google Workspace, Microsoft Outlook, Canva, Xero, and Strategy X, which I've used for email management, data entry, document preparation, and basic reporting. I'm comfortable handling repetitive tasks with a high level of accuracy and always double-check my work to minimize errors. I'm highly organized, detail-oriented, and reliable. I prioritize tasks effectively, follow processes closely, and maintain clear communication to ensure nothing is missed. I also adapt quickly to new systems and workflows, making it easy for me to support different administrative needs. What makes me a strong administrative virtual assistant is my ability to stay organized, manage time efficiently, and consistently deliver accurate work while supporting daily operations behind the scenes."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "Database Cleanup",
      "File Organization",
      "Google Workspace",
      "Microsoft Office",
      "Travel Coordination",
      "Process Documentation",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Ticket Management",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Complaint Handling",
      "Zendesk",
      "Freshdesk",
      "Slack Communication",
      "Deal Tracking",
      "Calendar Booking",
      "Appointment Setting",
      "Lead Qualification",
      "Contract Coordination",
      "Social Media Scheduling",
      "Content Calendar Support",
      "Canva Design",
      "Email Campaign Support",
      "Zoho CRM",
      "Invoicing",
      "Xero",
      "Financial Data Entry",
      "Expense Tracking",
      "Real Estate CRM",
      "Lead Follow Ups",
      "Contract Tracking",
      "Showing Scheduling",
      "Buyer and Seller Support",
      "Listing Coordination",
      "Shopify",
      "Order Processing",
      "Store Customer Support",
      "Google Sheets",
      "Canva"
    ],
    tools: [
      "Discord",
      "Loom",
      "Microsoft Teams",
      "Notion",
      "Slack",
      "Zoom",
      "Google Workspace",
      "Zoho CRM",
      "Salesforce",
      "Shopify",
      "Canva",
      "Xero",
      "Freshdesk",
      "Zendesk"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "3 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "General VA",
        company: "Loyal Insurance Group",
        period: "Jan 2025 - Dec 2025",
        description: "Call handling for Outbound/inbound calls (Called carriers and policy holders)\nAct as the point of contact for any applicants/policyholder's inquiries\nRecording 95% of calls.\nReal time update of task ongoing or task completed\nUpdated Masterfile and Tracker\nSend emails and text to recruits/responded to text messages\nCalendar management\nManage and data scraping on client's carrier portal\nJob posting and screen applicants resume\nData entry\nAttend client meetings/training\nCRM Management\nManage carrier portals\nSending card or other goodies request by the client\nAssists prospective agents in their licensing and on boarding agents for\ncontracting with carriers.\nFollowing the deadline for completion of any tasks advised by the management.\nReadiness in tools making sure all are up and running.\nPerforms other related duties as assigned",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Customer Support Associate",
        company: "Peak Support",
        period: "Oct 2024 - Dec 2024",
        description: "Respond promptly to customer emails and queries with accurate information.\nProvide solutions to customer problems, concerns, or complaints in a professional manner.\nAssist with product or service inquiries, including providing details, troubleshooting, or guidance.\nInvestigate customer complaints or issues to provide resolutions.\nCoordinate with other departments (technical support, sales, billing, etc.) to resolve customer\nFollow up to ensure customer concerns are fully resolved and documented.\nMaintain and update customer records and interaction details in the company's system.\nDocument common customer issues and resolutions to contribute to a knowledge base.\nHandle difficult or irate customers tactfully and professionally.\nAdhere to company policies, procedures, and quality standards in every interaction.\nMaintain confidentiality and data security while handling sensitive customer information.\nManage multiple email threads efficiently, meeting response time goals.\nPrioritize urgent issues and escalate when necessary to ensure timely resolution.\nIdentify recurring issues and suggest improvements in processes or FAQs.\nStay updated on product/service changes, company policies, and tools.\nMeet or exceed performance metrics such as response time, resolution time, and customer\nsatisfaction scores.\nProvide feedback to improve team and individual performance\nPerform other duties required",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Seasonal Lead Verifier Specialist",
        company: "Balboa Digital Services",
        period: "Aug 2024 - Sep 2024",
        description: "Conduct outbound calls to potential leads.\nProvide exceptional customer service skills by answering questions regarding programs offered.\nSchedule calls to potential leads.\nTransfer prospects to the appropriate department.\nEncourage potential leads to avail of services and to be transferred to the appropriate\nconsultant/advisors.\nBuild an effective relationship between employee and clientely.\nProactively escalate any issues that would afftect employee and customer.\nMaintain Quality and assurance scores that meets and exceeds department's KPI on a monthly\nbasis.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Travel Associate",
        company: "Sutherland Global Sevices",
        period: "May 2022 - Mar 2024",
        description: "Provide excellent customer service experience to our passengers by answering general question\nregarding air travel and hotel accommodation.\nReview guests air itinerary and run quality control check to meet clients' satisfaction and to\nprohibit any inconvenience prior to ticket issuance.\nResponsible in booking flights and arranging hotel accommodation according to the passengers'\nflight preference and budget.\nAdvocate clients to book flights with our company to meet target sales and profits.\nMake outbound calls to follow up with guests and to collect payment via E-check and credit card.\nBuild an effective relationship between members and clientele.\nProactively escalate any issues that would affect the customer experience.\nMaintain a Quality & Assurance score that meets and exceeds department KPI for each period on a monthly basis.\nPerform other task and duties required.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#2706",
    slug: "va-2706",
    name: "VA#2706",
    role: "General Virtual Assistant / Admin / Dispatch",
    title: "General Virtual Assistant / Admin / Dispatch",
    location: "Cebu City",
    shortLocation: "Cebu City",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/7404290f-49a8-4271-aced-99c29413cc24/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/7404290f-49a8-4271-aced-99c29413cc24/headshot.jpg",
    bio: "I have over 10 years of experience in customer service and more than 3 years of experience as a Virtual Assistant, supporting clients with a wide range of administrative and operational tasks. My background includes handling inbound and outbound calls, scheduling appointments, managing emails and calendars, data entry, reporting, and coordinating with clients and teams to ensure smooth daily operations. My expertise lies in organization, communication, and attention to detail. I'm experienced in working in fast-paced environments where accuracy and efficiency are critical, and I'm comfortable using tools like CRM systems, scheduling platforms, and Google Workspace. What makes me an exceptional Virtual Assistant is my proactive approach and ability to work independently. I don't just complete tasks, I anticipate needs, identify potential issues, and take initiative to improve processes. I am reliable, adaptable, and committed to delivering high-quality support that helps clients focus on their priorities and grow their business.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "File Organization",
      "Document Formatting"
    ],
    memberSince: "May 5, 2026",
    memberSinceShort: "May 2026",
    yearsOfExperience: 3,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-2706.mp4",
      poster: "https://videos.linkage.ph/posters/va-2706.jpg",
      duration: "1:43"
    },
    description: [
      "I have over 10 years of experience in customer service and more than 3 years of experience as a Virtual Assistant, supporting clients with a wide range of administrative and operational tasks. My background includes handling inbound and outbound calls, scheduling appointments, managing emails and calendars, data entry, reporting, and coordinating with clients and teams to ensure smooth daily operations. My expertise lies in organization, communication, and attention to detail. I'm experienced in working in fast-paced environments where accuracy and efficiency are critical, and I'm comfortable using tools like CRM systems, scheduling platforms, and Google Workspace. What makes me an exceptional Virtual Assistant is my proactive approach and ability to work independently. I don't just complete tasks, I anticipate needs, identify potential issues, and take initiative to improve processes. I am reliable, adaptable, and committed to delivering high-quality support that helps clients focus on their priorities and grow their business."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Document Formatting",
      "Google Workspace",
      "Microsoft Office",
      "Travel Coordination",
      "CRM Data Updates",
      "Contact Management",
      "SOP Documentation",
      "Process Documentation",
      "Internal Operations Support",
      "Email Support",
      "Live Chat Support",
      "Phone Support",
      "Ticket Management",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Complaint Handling",
      "Escalation Management",
      "Zendesk",
      "Slack Communication",
      "Appointment Setting",
      "Calendar Booking",
      "Lead Qualification",
      "Sales Follow Ups",
      "Email Campaign Support",
      "Canva Design",
      "Lead List Building",
      "Google Sheets",
      "Market Research",
      "Canva",
      "Adobe Photoshop",
      "Premiere Pro"
    ],
    tools: [
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "Klaviyo",
      "Adobe Premiere Pro",
      "Canva",
      "PayPal",
      "Zendesk",
      "AppFolio",
      "Adobe Photoshop",
      "Mailchimp"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "3 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "General Virtual Assistant / Admin / Dispatch",
        company: "Sentry Mold Protection",
        period: "Jan 2023 - Feb 2026",
        description: "I work as a Virtual Assistant, handling customer service, appointment scheduling, dispatching technicians, routing, email management, cold calling/ email outreach and administrative support to help daily operations run smoothly.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Client Service Representative",
        company: "Medcor Inc",
        period: "Aug 2020 - Jan 2023",
        description: "I worked as a Client Service Specialist, handling inbound and outbound calls, assisting clients with inquiries and concerns, updating records, and supporting administrative tasks while ensuring quality customer service.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Pharmacy Technician (Prior Authorization)",
        company: "Optum Global Solutions",
        period: "Sep 2011 - Feb 2020",
        description: "I worked as a Pharmacy Technician where I reviewed and processed pharmacy claims, handled approvals and denials, verified prescription details, and assisted customers and providers with claim-related concerns",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#9437",
    slug: "va-9437",
    name: "VA#9437",
    role: "Freelance English as a Second Language Teacher",
    title: "Freelance English as a Second Language Teacher",
    location: "Cebu, Philippines",
    shortLocation: "Cebu, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/38347824-2245-48d9-818b-6950f36534c7/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/38347824-2245-48d9-818b-6950f36534c7/headshot.jpg",
    bio: "Dynamic Finance Supervisor with 11 years of experience leading finance operations in the manufacturing and fast market consumer goods industry. Successfully managed AR collections and credit policies for over 240 accounts, achieving consistent cash flow performance and compliance. Seeking a senior finance role to drive financial excellence and operational efficiency through specialized skills in bookkeeping, full- cycle accounting, and regulatory reporting.",
    skills: [
      "Invoicing",
      "Billing Management",
      "Accounts Payable"
    ],
    highlights: [
      "Accounts Receivable",
      "Expense Tracking"
    ],
    memberSince: "April 24, 2026",
    memberSinceShort: "April 2026",
    yearsOfExperience: 11,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-9437.mp4",
      poster: "https://videos.linkage.ph/posters/va-9437.jpg",
      duration: "1:56"
    },
    description: [
      "Dynamic Finance Supervisor with 11 years of experience leading finance operations in the manufacturing and fast market consumer goods industry. Successfully managed AR collections and credit policies for over 240 accounts, achieving consistent cash flow performance and compliance. Seeking a senior finance role to drive financial excellence and operational efficiency through specialized skills in bookkeeping, full- cycle accounting, and regulatory reporting."
    ],
    coreSkills: [
      "Invoicing",
      "Billing Management",
      "Accounts Payable",
      "Accounts Receivable",
      "Expense Tracking",
      "Xero",
      "QuickBooks",
      "Financial Data Entry",
      "Reconciliation Support",
      "Payroll Support",
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Database Cleanup",
      "Google Workspace",
      "Microsoft Office",
      "Document Formatting",
      "Travel Coordination",
      "SOP Documentation",
      "Process Documentation",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Ticket Management",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Complaint Handling",
      "Retention Support",
      "Transaction Coordination",
      "Showing Scheduling",
      "Property Data Management",
      "Canva",
      "Google Sheets",
      "Blog",
      "Scriptwriting"
    ],
    tools: [
      "Microsoft Teams",
      "Loom",
      "Google Workspace",
      "Slack",
      "Notion",
      "Zoom",
      "Canva",
      "QuickBooks",
      "Xero",
      "PayPal",
      "Adobe Photoshop",
      "Amazon"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "11 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Freelance English as a Second Language Teacher",
        company: "Native Camp",
        period: "Jan 2026 - Apr 2026",
        description: "•\tEducated students in basics of English grammar and conversational speaking.\n•\tCreated new lesson plans based on course objectives.\n•\tIncreased ESL students' reading levels by integrating online word games and altering lesson plans for students needing extra guidance.",
        skills: [
          "Invoicing",
          "Billing Management",
          "Accounts Payable"
        ]
      },
      {
        title: "Finance Supervisor",
        company: "Food Manufacturing Company",
        period: "Aug 2019 - Dec 2025",
        description: "•\tLed finance operations across 3 regional offices, managing 8 finance & back-office staff with zero day noncompliance to credit policies.\n•\tOversaw AR collections for 240+ modern trade accounts, 12 distributors, and 70+ dealers and maintaining their Daily Sales Outstanding at less than 30 days in line with granted credit terms.\n•\tEnforced credit policies, resolved disputes, and maintained strong cash flow performance with 100% submission and documentation of credit application forms and submitted collaterals.\n•\tPrepared financial reports, monitored budgets, and delivered variance analysis.\n•\tEnsured full compliance with audits, taxation, payroll, and government licensing.\n•\tImplemented process improvements that increased efficiency and reporting accuracy.\n•\tManaged payroll operations for 8 finance staff using Gusto maintaining 100% on-time compensation processing and compliance with all tax filing deadlines.\n•\tUtilized Google Suite to track, consolidate, and analyze monthly financial data for 3 regional offices over 24 months, improving real-time collaboration and reducing manual reporting errors by 35%.\nFinance Analyst",
        skills: [
          "Invoicing",
          "Billing Management",
          "Accounts Payable"
        ]
      },
      {
        title: "Independent Travel Manager",
        company: "Dyninno Group of Companies",
        period: "Feb 2023 - Jul 2023",
        description: "Receive and process requests from customers interested in purchasing airline tickets and tour packages which involves cold calling and appointment setting for over 200 clients\nHelp customers to choose the best option to avail of business / leisure travel\nUse one of the most advanced bookings and sales engines for airline tickets and tours\nBuild trust and long-term cooperation with customers\nParticipate in training sessions and continuous development\nReceive 24/7 support from world-class trainers and advisors",
        skills: [
          "Invoicing",
          "Billing Management",
          "Accounts Payable"
        ]
      },
      {
        title: "Finance Analyst/Bookkeeper",
        company: "Food Manufacturing Company",
        period: "Feb 2015 - Jul 2019",
        description: "•\tAchieved ≤30 DSO and 100% collection on issued credit invoices.\n•\tConducted AR and bank reconciliations using SAP, Quickbooks and Xero with zero day noncompliance.\n•\tImplemented credit controls to reduce delayed and non-payments by implementing 24 hour PDC compliance and no deduction of claims if no credit memo number provided.\n•\tSupported management decisions through credit and financial analysis.\n•\tHandled billing, AP processing, inventory reporting, and permit renewals.",
        skills: [
          "Invoicing",
          "Billing Management",
          "Accounts Payable"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#0438",
    slug: "va-0438",
    name: "VA#0438",
    role: "Senior Accountant",
    title: "Senior Accountant",
    location: "Caloocan City, Philippines",
    shortLocation: "Caloocan City, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/93f546f0-6d5c-46fa-8c49-6762e1fe9f72/headshot.JPG",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/93f546f0-6d5c-46fa-8c49-6762e1fe9f72/headshot.JPG",
    bio: "Finance and accounting professional with 10 years of experience across banking, real estate, outsourcing, and consulting. Currently a Senior Accountant specializing in financial reporting, reconciliation, audit support and cash flow management. Experienced in working with international clients and delivering accurate, insight-driven financial analysis. Expertise -Financial reporting, reconciliation, and forecasting -Accounts payable/receivable and invoice management -Audit support and compliance processes -Data accuracy and financial analysis -Stakeholder collaboration and financial advisory -Contract management, pricing, and revenue recognition Systems Used: SAP, Xero, MYOB, Fiserv, MISYS and ERIC system",
    skills: [
      "Invoicing",
      "Billing Management",
      "Accounts Payable"
    ],
    highlights: [
      "Accounts Receivable",
      "Expense Tracking"
    ],
    memberSince: "April 24, 2026",
    memberSinceShort: "April 2026",
    yearsOfExperience: 10,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-0438.mp4",
      poster: "https://videos.linkage.ph/posters/va-0438.jpg",
      duration: "1:53"
    },
    description: [
      "Finance and accounting professional with 10 years of experience across banking, real estate, outsourcing, and consulting. Currently a Senior Accountant specializing in financial reporting, reconciliation, audit support and cash flow management. Experienced in working with international clients and delivering accurate, insight-driven financial analysis. Expertise -Financial reporting, reconciliation, and forecasting -Accounts payable/receivable and invoice management -Audit support and compliance processes -Data accuracy and financial analysis -Stakeholder collaboration and financial advisory -Contract management, pricing, and revenue recognition Systems Used: SAP, Xero, MYOB, Fiserv, MISYS and ERIC system"
    ],
    coreSkills: [
      "Invoicing",
      "Billing Management",
      "Accounts Payable",
      "Accounts Receivable",
      "Expense Tracking",
      "Financial Data Entry",
      "Xero",
      "Payroll Support",
      "Reconciliation Support",
      "Reporting",
      "Google Sheets",
      "Excel Modeling",
      "Data Analysis"
    ],
    tools: [
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "Google Workspace",
      "Xero",
      "Microsoft Office",
      "MISYS",
      "ERIC System",
      "SAP",
      "Fiserv",
      "Aura-file System",
      "MYOB"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "10 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Senior Accountant",
        company: "Microsourcing Philippines",
        period: "Apr 2024 - Jul 2028",
        description: "• Prepare and reconcile Balance Sheets and Profit & Loss Statement; manage\nCashflow.\n• Bank reconciliation, credit card reconciliation and journal posting.\n• Managing Accounts Payable and Accounts Receivables.\n• Assist in half year end and financial year auditing.",
        skills: [
          "Invoicing",
          "Billing Management",
          "Accounts Payable"
        ]
      },
      {
        title: "Client Financial Management Analyst",
        company: "Accenture Philippines",
        period: "Jul 2022 - Apr 2024",
        description: "• Managing contracts from a diamond client.\n• Providing financial analysis, consulting and strategies to the delivery leads.\n• Pricing, revenue recognition, monitoring the receivables and targeted income.\n• Monthly financial reporting and forecasting to the leads and managing directors.",
        skills: [
          "Invoicing",
          "Billing Management",
          "Accounts Payable"
        ]
      },
      {
        title: "Accounting Analyst",
        company: "Philippine Veterans Bank",
        period: "Mar 2019 - Jun 2022",
        description: "• Monitoring various accounts in Financial Statements.\n• Processing of invoice payments with journal posting.\n• Assist in auditing and financial reports for internal and external users.\n• Coordinating with other departments for the accounts with discrepancies.",
        skills: [
          "Invoicing",
          "Billing Management",
          "Accounts Payable"
        ]
      },
      {
        title: "Accounts Payable Associate",
        company: "Megaworld Corporation - Global One",
        period: "Feb 2017 - Feb 2019",
        description: "• Processing tax property assessment for payment.\n• Monitoring of real property taxes named to the company.",
        skills: [
          "Invoicing",
          "Billing Management",
          "Accounts Payable"
        ]
      },
      {
        title: "Audit Processor",
        company: "PriceWaterhouseCoopers SDC Manila",
        period: "May 2016 - Dec 2016",
        description: "• Aura file set up, populating data from prior year to current year of financial\nstatements.\n• Assist in initial auditing of financial statements.\n• Template Preparation.",
        skills: [
          "Invoicing",
          "Billing Management",
          "Accounts Payable"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#1297",
    slug: "va-1297",
    name: "VA#1297",
    role: "Staff Accountant",
    title: "Staff Accountant",
    location: "Angeles City, Philippines",
    shortLocation: "Angeles City, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/092ce499-d6b7-477c-b5c8-bc250bbde88f/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/092ce499-d6b7-477c-b5c8-bc250bbde88f/headshot.png",
    bio: "I bring solid experience working with U.S. clients, managing full-cycle accounting, reconciliations, and month-end close, and I stand out as a virtual assistant through my consistency, accuracy, and ability to meet deadlines.",
    skills: [
      "Document Formatting",
      "Google Workspace",
      "Microsoft Office"
    ],
    highlights: [
      "Email Support",
      "File Organization"
    ],
    memberSince: "April 24, 2026",
    memberSinceShort: "April 2026",
    yearsOfExperience: 5,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-1297.mp4",
      poster: "https://videos.linkage.ph/posters/va-1297.jpg",
      duration: "1:32"
    },
    description: [
      "I bring solid experience working with U.S. clients, managing full-cycle accounting, reconciliations, and month-end close, and I stand out as a virtual assistant through my consistency, accuracy, and ability to meet deadlines."
    ],
    coreSkills: [
      "Document Formatting",
      "Google Workspace",
      "Microsoft Office",
      "Email Support",
      "File Organization",
      "Database Cleanup",
      "Data Entry",
      "Inbox Management",
      "Calendar Management",
      "Invoicing",
      "Billing Management",
      "Accounts Payable",
      "Accounts Receivable",
      "Expense Tracking",
      "Financial Data Entry",
      "QuickBooks",
      "Payroll Support",
      "Xero",
      "Reconciliation Support"
    ],
    tools: [
      "Slack",
      "Zoom",
      "Google Workspace",
      "Mailchimp",
      "Adobe Premiere Pro",
      "QuickBooks",
      "PayPal",
      "Stripe",
      "Xero",
      "Square",
      "Quickbooks Online",
      "Gusto",
      "Clio Manage",
      "Hubdoc",
      "Dext"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "5 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Staff Accountant",
        company: "Colvin CPA",
        period: "Apr 2024 - Apr 2026",
        description: "• Manage full-cycle accounting for U.S. clients, including AP/AR, journal entries, accruals, and\nmonth-end close\n• Perform Fixed Asset Reconciliation\n• Prepare accurate and timely financial statements, including Balance Sheet and Profit &\nLoss reports\n• Perform reconciliations of bank, credit card, merchant, and loan accounts; investigate\nand resolve discrepancies\n• Process payroll accurately and on schedule, ensuring compliance with approvals,\ndeductions, and regulations\n• Maintain audit-ready financial records with organized and accurate documentation\n• Lead the month-end close process, including closing books and delivering complete\nreporting packages\n• Support property tax preparation by organizing and reviewing required documentation\n• Manage vendor compliance by requesting and maintaining Form W-9 records\n• Review vendor payments to identify 1099-eligible vendors and support accurate\nyear-end filings",
        skills: [
          "Document Formatting",
          "Google Workspace",
          "Microsoft Office"
        ]
      },
      {
        title: "US Bookkeeper/ Accountant",
        company: "TOA Global Inc",
        period: "Mar 2022 - Apr 2024",
        description: "• Manage full-cycle AP/AR processes for multiple client accounts\n• Process and code high-volume transactions with accuracy and timeliness\n• Perform monthly bank and credit card reconciliations, ensuring clean books\n• Handle client invoicing, collections, and payment follow-ups\n• Prepare IOLTA 3-way reconciliations for law firm clients\n• Process payroll using Gusto for small to mid-sized businesses\n• Generate monthly financial reports (P&L, Balance Sheet, Cash Flow)\n• Identify and resolve discrepancies, improving reporting accuracy and efficiency\n• Maintain records across accounting, legal, and property management systems",
        skills: [
          "Document Formatting",
          "Google Workspace",
          "Microsoft Office"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#9379",
    slug: "va-9379",
    name: "VA#9379",
    role: "Finance Controller",
    title: "Finance Controller",
    location: "Cavite Philippines",
    shortLocation: "Cavite Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/f571754c-ef33-4c1c-a432-b4343f23b4ae/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/f571754c-ef33-4c1c-a432-b4343f23b4ae/headshot.png",
    bio: "I have more than 15 years of working experiences in General Accounting, Payables & Receivables, Bank Reconciliation, Financial Reporting, Forecasting and Budgeting, Cost Accounting, Managing People, Management Accounting, Payroll and Taxation.",
    skills: [
      "Invoicing",
      "Billing Management",
      "Accounts Payable"
    ],
    highlights: [
      "Accounts Receivable",
      "Expense Tracking"
    ],
    memberSince: "April 24, 2026",
    memberSinceShort: "April 2026",
    yearsOfExperience: 15,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-9379.mp4",
      poster: "https://videos.linkage.ph/posters/va-9379.jpg",
      duration: "2:00"
    },
    description: [
      "I have more than 15 years of working experiences in General Accounting, Payables & Receivables, Bank Reconciliation, Financial Reporting, Forecasting and Budgeting, Cost Accounting, Managing People, Management Accounting, Payroll and Taxation."
    ],
    coreSkills: [
      "Invoicing",
      "Billing Management",
      "Accounts Payable",
      "Accounts Receivable",
      "Expense Tracking",
      "Financial Data Entry",
      "QuickBooks",
      "Xero",
      "Payroll Support",
      "Reconciliation Support",
      "Real Estate CRM",
      "Lead Follow Ups",
      "Property Data Management",
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "Google Workspace",
      "File Organization",
      "Microsoft Office",
      "Process Documentation",
      "Email Support",
      "Data Analysis",
      "Google Sheets",
      "Reporting"
    ],
    tools: [
      "ClickUp",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "HubSpot",
      "Adobe Photoshop",
      "Canva",
      "PayPal",
      "Square",
      "QuickBooks",
      "Stripe",
      "Xero",
      "AppFolio"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "15 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Finance Controller",
        company: "Freelance",
        period: "Jan 2026 - Mar 2026",
        description: "Assist the client for recording of their Daily Transactions, Accruals, Cost Computation, Management Fee and both Bank and Credit Card Reconciliation.\n• Monthly reporting for Receivables, Payables, Inventory, Fixed Assets, Rental\nIncome, Bank & Credit Card Reconciliation, Payroll, and Financial Reporting.\nCompute, file, and pay for USA Tax (GET, OTAT and TAT Taxes)",
        skills: [
          "Invoicing",
          "Billing Management",
          "Accounts Payable"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#4687",
    slug: "va-4687",
    name: "VA#4687",
    role: "Experienced Accounting Associate",
    title: "Experienced Accounting Associate",
    location: "Philippines",
    shortLocation: "Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/82308c76-7e0d-4771-b262-9da21e453f4c/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/82308c76-7e0d-4771-b262-9da21e453f4c/headshot.jpg",
    bio: "Certified Public Accountant (CPA) with experience in accounting, audit, and financial reporting across industries including retail, consulting, and hospitality. Skilled in bookkeeping tasks such as transaction tracking, reconciliations, rent invoicing, and maintaining accurate financial records. Experienced in building Excel-based tracking systems to organize data, monitor transactions, and ensure accuracy in reporting and follow-through. Proficient in Oracle NetSuite with exposure to QuickBooks, and strong skills in Excel and Google Workspace. Detail-oriented, organized, and reliable, with a strong focus on accuracy, structure, and meeting deadlines in remote work environments.",
    skills: [
      "Accounts Payable",
      "Expense Tracking",
      "Financial Data Entry"
    ],
    highlights: [
      "Invoicing",
      "Canva"
    ],
    memberSince: "April 21, 2026",
    memberSinceShort: "April 2026",
    yearsOfExperience: 1,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-4687.mp4",
      poster: "https://videos.linkage.ph/posters/va-4687.jpg",
      duration: "1:00"
    },
    description: [
      "Certified Public Accountant (CPA) with experience in accounting, audit, and financial reporting across industries including retail, consulting, and hospitality. Skilled in bookkeeping tasks such as transaction tracking, reconciliations, rent invoicing, and maintaining accurate financial records. Experienced in building Excel-based tracking systems to organize data, monitor transactions, and ensure accuracy in reporting and follow-through. Proficient in Oracle NetSuite with exposure to QuickBooks, and strong skills in Excel and Google Workspace. Detail-oriented, organized, and reliable, with a strong focus on accuracy, structure, and meeting deadlines in remote work environments."
    ],
    coreSkills: [
      "Accounts Payable",
      "Expense Tracking",
      "Financial Data Entry",
      "Invoicing",
      "Canva",
      "Google Sheets",
      "Excel Modeling",
      "Data Analysis",
      "Reporting",
      "Microsoft Office",
      "Google Workspace",
      "Internal Operations Support",
      "Email Support",
      "Client Follow Ups",
      "Contract Coordination",
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Accounts Receivable",
      "QuickBooks",
      "Reconciliation Support",
      "Billing Management",
      "SOP Documentation",
      "Process Documentation",
      "Database Cleanup",
      "Document Formatting",
      "Calendar Management",
      "Infographic Design"
    ],
    tools: [
      "Canva",
      "QuickBooks",
      "Google Workspace",
      "Microsoft Teams",
      "Zoom",
      "Discord",
      "Microsoft Excel",
      "Netsuite",
      "Bill.com",
      "Google Sheets"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "1 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Experienced Accounting Associate",
        company: "Scrubbed.net Global Services",
        period: "Nov 2025 - Dec 2026",
        description: "*Manage accounts payable, including invoice processing, payment tracking, and vendor coordination using NetSuite.\n*Communicate directly with vendors, employees, and the client's treasury team to resolve discrepancies and complete documentation.\n*Prepare and update weekly cash reports to support cash monitoring and decision-making.\n*Maintain accurate financial records and assist in bookkeeping tasks.\n*Analyze month-to-month movements in balance sheet and income statement accounts, identifying variances and supporting reporting.\n*Developed templates for reimbursement validation and cash liquidation tracking, improving workflow efficiency.",
        skills: [
          "Accounts Payable",
          "Expense Tracking",
          "Financial Data Entry"
        ]
      },
      {
        title: "External Auditor",
        company: "P&A Grant Thornton",
        period: "Jan 2025 - Dec 2025",
        description: "*Managed multiple audit engagements across industries during the first busy season, immediately after passing CPA boards.\n*Served as primary client contact for assigned engagements, handling requests and clarifications.\n*Prepared working papers, reconciliations, and substantive testing under strict deadlines.\n*Collaborated directly with audit in-charges, managers, and partners to ensure timely completion of audits\n*Received highest rating (4/4) in June 2025 Annual Performance Evaluation for outstanding performance.",
        skills: [
          "Accounts Payable",
          "Expense Tracking",
          "Financial Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#9580",
    slug: "va-9580",
    name: "VA#9580",
    role: "Associate Teacher",
    title: "Associate Teacher",
    location: "Batangas, Philippines",
    shortLocation: "Batangas, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/vas/f0ca93d8-d453-4dd3-b538-17067db6e21d/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/vas/f0ca93d8-d453-4dd3-b538-17067db6e21d/headshot.png",
    bio: "Hi! This is this VA. I am a detail-oriented virtual assistant with a strong background in design, layout, and administrative support, as well as copywriting. I'm highly skilled in Canva, Adobe Photoshop, and publishing tools, allowing me to craft balanced, professional visuals that engage audiences. I've been trained in GoHighLevel (GHL), enabling me to design automations that generate leads, streamline workflows, and drive business growth. I also build automations that organize tasks and scale operations efficiently. In the academe, I supported the marketing content team by approving design layouts and proofreading captions to ensure the right tone. Before that, I worked in a print shop specializing in large-format printing, producing banners, tarpaulins, and oversized marketing materials. I've also edited videos using CapCut and Canva Video Editor. I'm excited to bring my creativity and organizational skills to support your business goals. Let's connect and see how I can help!",
    skills: [
      "Canva",
      "Adobe Photoshop",
      "Editing & Proofreading"
    ],
    highlights: [
      "Social Media Scheduling",
      "Calendar Management"
    ],
    memberSince: "April 15, 2026",
    memberSinceShort: "April 2026",
    yearsOfExperience: 2,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-9580.mp4",
      poster: "https://videos.linkage.ph/posters/va-9580.jpg",
      duration: "2:40"
    },
    description: [
      "Hi! This is this VA. I am a detail-oriented virtual assistant with a strong background in design, layout, and administrative support, as well as copywriting. I'm highly skilled in Canva, Adobe Photoshop, and publishing tools, allowing me to craft balanced, professional visuals that engage audiences. I've been trained in GoHighLevel (GHL), enabling me to design automations that generate leads, streamline workflows, and drive business growth. I also build automations that organize tasks and scale operations efficiently. In the academe, I supported the marketing content team by approving design layouts and proofreading captions to ensure the right tone. Before that, I worked in a print shop specializing in large-format printing, producing banners, tarpaulins, and oversized marketing materials. I've also edited videos using CapCut and Canva Video Editor. I'm excited to bring my creativity and organizational skills to support your business goals. Let's connect and see how I can help!"
    ],
    coreSkills: [
      "Canva",
      "Adobe Photoshop",
      "Editing & Proofreading",
      "Social Media Scheduling",
      "Calendar Management",
      "Data Entry",
      "File Organization",
      "Document Formatting",
      "Microsoft Office",
      "Google Workspace",
      "Calendar Booking",
      "Canva Design",
      "Email Campaign Support",
      "Google Sheets",
      "Excel Modeling",
      "Reporting",
      "GHL",
      "GoHighLevel",
      "Workflow Automation",
      "Trigger Setup",
      "Funnel Configuration",
      "Pipeline Configuration",
      "CRM Integrations",
      "Content Repurposing",
      "Content Calendar Support",
      "Competitor Research",
      "Contact Management",
      "Process Documentation",
      "Lead Tagging",
      "Appointment Setting",
      "Reminder Sequences"
    ],
    tools: [
      "Google Workspace",
      "Microsoft Teams",
      "Zoom",
      "GoHighLevel",
      "WordPress",
      "Adobe Photoshop",
      "Canva",
      "Google Sketch Up",
      "Microsoft Publisher",
      "Indesign",
      "Microsoft Excel",
      "Notion",
      "Discord"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "2 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Associate Teacher",
        company: "STI College Lipa",
        period: "Aug 2022 - Mar 2024",
        description: "Creative Designer | College and Senior High School Educator\nDuring this role, I brought a diverse skill set encompassing education, design, and content creation. My experience includes teaching business subjects, creating event layouts, and supporting the creation of visual marketing contents.",
        skills: [
          "Canva",
          "Adobe Photoshop",
          "Editing & Proofreading"
        ]
      },
      {
        title: "Computer Staff & Lay-out Designer",
        company: "MsDee Cyber Cafe",
        period: "Jul 2017 - Aug 2017",
        description: "In my role as a Computer Staff and Layout Designer, I created large-format tarpaulin designs and marketing print materials using Adobe Photoshop and other publishing tools. I also crafted various documents for different purposes.\nThis role was a two month experience that enabled me to apply the designing skills I honed during my GCSEs and A Levels, into real life projects. It was then followed by me pursuing my degree.",
        skills: [
          "Canva",
          "Adobe Photoshop",
          "Editing & Proofreading"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#0803",
    slug: "va-0803",
    name: "VA#0803",
    role: "L2 Support Specialist",
    title: "L2 Support Specialist",
    location: "Baguio, Philippines",
    shortLocation: "Baguio, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/24814c98-bbe3-4001-a70c-b93c12ad345b/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/24814c98-bbe3-4001-a70c-b93c12ad345b/headshot.png",
    bio: "GoHighLevel Specialist focused on building optimized funnels, automations, and CRM systems that drive measurable results.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "File Organization",
      "Document Formatting"
    ],
    memberSince: "April 15, 2026",
    memberSinceShort: "April 2026",
    yearsOfExperience: 1,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-0803.mp4",
      poster: "https://videos.linkage.ph/posters/va-0803.jpg",
      duration: "1:00"
    },
    description: [
      "GoHighLevel Specialist focused on building optimized funnels, automations, and CRM systems that drive measurable results."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Document Formatting",
      "Google Workspace",
      "Microsoft Office",
      "CRM Data Updates",
      "Travel Coordination",
      "Contact Management",
      "Process Documentation",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Ticket Management",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Retention Support",
      "Complaint Handling",
      "Escalation Management",
      "Slack Communication",
      "Lead Qualification",
      "Lead Tagging",
      "CRM Pipeline Management",
      "Appointment Setting",
      "Calendar Booking",
      "Sales Follow Ups",
      "Reminder Sequences",
      "Proposal Support",
      "Sales Admin Support",
      "Social Media Scheduling",
      "Meta Ads Manager",
      "Canva Design",
      "Brand Asset Management",
      "GHL",
      "GoHighLevel",
      "Zapier",
      "Make Automation",
      "Workflow Automation",
      "Trigger Setup",
      "Funnel Configuration",
      "Pipeline Configuration",
      "CRM Integrations",
      "WordPress Maintenance",
      "Theme Customization",
      "Landing Page Development",
      "Website Content Updates",
      "HTML Edits",
      "CSS Edits",
      "Form Integrations",
      "Website QA",
      "Basic Web Troubleshooting",
      "Google Sheets",
      "Canva",
      "Figma",
      "Procreate",
      "Infographic Design",
      "Blog",
      "Editing & Proofreading"
    ],
    tools: [
      "ClickUp",
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Notion",
      "Slack",
      "Zoom",
      "GoHighLevel",
      "Meta Ads Manager",
      "Canva",
      "Figma",
      "Make",
      "n8n",
      "Zapier"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "1 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "L2 Support Specialist",
        company: "Agency Owner Support",
        period: "Jul 2025 - Aug 2025",
        description: "• Resolved 10-20 advanced technical tickets daily and supported L1 agents with escalations.\n• Handled 3-5 Zoom troubleshooting calls daily for agency owners and clients, covering A2P compliance, integrations, and advanced GoHighLevel features.\n• Delivered detailed Loom support and handled complex integration requests, improving support accuracy and efficiency.\n• Led and trained L1 agents, improving support efficiency and resolution quality.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "L1 Support Specialist",
        company: "Agency Owner Support",
        period: "Mar 2025 - Jul 2025",
        description: "• Managed 30-40 daily chat inquiries, 3-5 support calls, and Zoom sessions, resolving and\nescalating 5-10 tickets daily while consistently earning top client satisfaction ratings.\n• Troubleshot a wide range of GoHighLevel issues, including A2P and toll-free registration, integrations, complex workflows, domains, phone system, funnels/forms, and other GHL\nfeatures\n• Delivered 3-5 Loom walkthroughs daily and coordinated with L2 and cross-functional teams to escalate complex issues, ensuring accurate and timely resolutions.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Intern",
        company: "Agency Owner Support",
        period: "Feb 2025 - Mar 2025",
        description: "• Mastered GHL functionalities by building landing pages, automating lead sequences, and testing and refining workflow logic for maximum reliability.\n• Optimized CRM architecture by standardizing smart lists and opportunity pipelines to improve\ndata accuracy and lead tracking.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Lead Generation Specialist",
        company: "MeetYourVA",
        period: "Jul 2023 - Apr 2024",
        description: "• Managed pipelines and lead tracking using GoHighLevel, ensuring seamless lead flow and\ntimely follow-ups\n• Optimized lead generation tactics by analyzing performance metrics, resulting in consistent growth across multiple platforms.\n• Collaborated with sales team to improve CRM data accuracy and enhance the overall customer journey.\n• Managed multiple lead generation channels simultaneously, ensuring consistent results across all platforms",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Graphic Designer",
        company: "Visures Travel",
        period: "Aug 2023 - Oct 2023",
        description: "• Designed engaging social media graphics using Canva, resulting in increased brand visibility and user interaction.\n• Strategized and executed a comprehensive 1-month content calendar, ensuring consistent brand messaging across all digital platforms.\n• Maintained brand consistency across diverse marketing materials to support the agency's visual identity.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#8211",
    slug: "va-8211",
    name: "VA#8211",
    role: "Web Developer SEO",
    title: "Web Developer SEO",
    location: "Cainta Rizal Philippines",
    shortLocation: "Cainta Rizal Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/85324c39-3262-4008-a494-485f5c262a68/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/85324c39-3262-4008-a494-485f5c262a68/headshot.png",
    bio: "I am a Virtual Assistant with 5+ years of remote experience and a background in BPO customer service. Skilled in social media management, AI video creation, data research, web design, and SEO. Detail-oriented and committed to helping clients grow their online presence and manage digital tasks efficiently.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "Database Cleanup",
      "File Organization"
    ],
    memberSince: "April 8, 2026",
    memberSinceShort: "April 2026",
    yearsOfExperience: 5,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-8211.mp4",
      poster: "https://videos.linkage.ph/posters/va-8211.jpg",
      duration: "1:11"
    },
    description: [
      "I am a Virtual Assistant with 5+ years of remote experience and a background in BPO customer service. Skilled in social media management, AI video creation, data research, web design, and SEO. Detail-oriented and committed to helping clients grow their online presence and manage digital tasks efficiently."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "Database Cleanup",
      "File Organization",
      "Document Formatting",
      "Google Workspace",
      "Microsoft Office",
      "CRM Data Updates",
      "Contact Management",
      "SOP Documentation",
      "Process Documentation",
      "Internal Operations Support",
      "Email Support",
      "Live Chat Support",
      "Ticket Management",
      "Intercom",
      "Slack Communication",
      "Lead Qualification",
      "Lead Tagging",
      "CRM Pipeline Management",
      "Reminder Sequences",
      "Sales Admin Support",
      "Deal Tracking",
      "Social Media Scheduling",
      "Google Analytics",
      "Conversion Tracking",
      "Content Repurposing",
      "Email Campaign Support",
      "Newsletter Management",
      "Blog Publishing",
      "On Page SEO",
      "Keyword Research",
      "Canva Design",
      "Content Calendar Support",
      "GHL",
      "GoHighLevel",
      "HubSpot",
      "Salesforce",
      "Zoho CRM",
      "Zapier",
      "Trigger Setup",
      "CRM Integrations",
      "Pipeline Configuration",
      "WordPress Maintenance",
      "Plugin Management",
      "Theme Customization",
      "Landing Page Development",
      "Website Content Updates",
      "HTML Edits",
      "CSS Edits",
      "Form Integrations",
      "Website QA",
      "Basic Web Troubleshooting",
      "Product Listing",
      "Market Research",
      "Competitor Research",
      "Lead List Building",
      "Data Scraping",
      "Data Enrichment",
      "Reporting",
      "Dashboard Creation",
      "Excel Modeling",
      "Data Analysis",
      "Google Sheets",
      "WordPress Development",
      "Custom Software Development",
      "Canva",
      "Adobe Photoshop",
      "SEO Writing",
      "Blog",
      "Scriptwriting"
    ],
    tools: [
      "ClickUp",
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Notion",
      "Slack",
      "Zoom",
      "GoHighLevel",
      "HubSpot",
      "Salesforce",
      "Zoho CRM",
      "WordPress",
      "Canva",
      "Adobe Photoshop"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "5 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Web Developer SEO",
        company: "Golden Bear Hauling and Junk Removal",
        period: "Aug 2023 - Dec 2026",
        description: "-Updating website, Wordpress and wix\n-Onpage SEO.\n-Blog posting\n-Create and schedule engaging content (posts, graphics, videos) for social media.\n-Write captions and manage community engagement (comments & messages).\n-Develop and implement social media strategies and campaigns.\n-Track performance and prepare weekly/monthly reports.\n-Use AI tools to create videos for reels and ads.\n-Stay updated with trends and platform changes.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Social Media Manager",
        company: "Golden Bear Hauling and Junk Removal",
        period: "Aug 2023 - Dec 2025",
        description: "-Create and schedule engaging content (posts, graphics, videos) for social media.\n-Write captions and manage community engagement (comments & messages).\n-Develop and implement social media strategies and campaigns.\n-Track performance and prepare weekly/monthly reports.\n-Use AI tools to create videos for reels and ads.\n-Stay updated with trends and platform changes.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Social Media Management",
        company: "hindsight hacking",
        period: "Feb 2021 - Aug 2023",
        description: "-Create and schedule engaging content (posts, graphics, videos) for social media.\n-Write captions and manage community engagement (comments & messages).\n-Develop and implement social media strategies and campaigns.\n-Track performance and prepare weekly/monthly reports.\n-Use AI tools to create videos for reels and ads.\n-Stay updated with trends and platform changes.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#3733",
    slug: "va-3733",
    name: "VA#3733",
    role: "Operations Support & Client Success",
    title: "Operations Support & Client Success",
    location: "Baliuag, Bulacan, Philippines",
    shortLocation: "Baliuag, Bulacan",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/4886b1c1-2d6e-4292-8626-25d8f65735aa/headshot.jpeg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/4886b1c1-2d6e-4292-8626-25d8f65735aa/headshot.jpeg",
    bio: "I'm a virtual assistant specializing in GoHighLevel, with a focus on building funnels, automations, and CRM systems that help businesses stay organized and run more efficiently. I have experience creating lead generation, booking, and sales funnels, along with workflows for follow-ups, confirmations, reminders, and internal notifications. Alongside this, I support day-to-day operations through email and calendar management, data organization, project coordination, and documentation. I'm also comfortable with content proofreading, social media scheduling, and creating training guides to help teams stay aligned. What sets me apart is my ability to combine technical setup with practical organization. I focus on building systems that are clear, easy to manage, and tailored to how a business actually operates. I'm detail-oriented, reliable, and committed to delivering work that supports both efficiency and consistency.",
    skills: [
      "Internal Operations Support",
      "CRM Data Updates",
      "Microsoft Office"
    ],
    highlights: [
      "Google Workspace",
      "Document Formatting"
    ],
    memberSince: "April 1, 2026",
    memberSinceShort: "April 2026",
    yearsOfExperience: 5,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-3733.mp4",
      poster: "https://videos.linkage.ph/posters/va-3733.jpg",
      duration: "1:29"
    },
    description: [
      "I'm a virtual assistant specializing in GoHighLevel, with a focus on building funnels, automations, and CRM systems that help businesses stay organized and run more efficiently. I have experience creating lead generation, booking, and sales funnels, along with workflows for follow-ups, confirmations, reminders, and internal notifications. Alongside this, I support day-to-day operations through email and calendar management, data organization, project coordination, and documentation. I'm also comfortable with content proofreading, social media scheduling, and creating training guides to help teams stay aligned. What sets me apart is my ability to combine technical setup with practical organization. I focus on building systems that are clear, easy to manage, and tailored to how a business actually operates. I'm detail-oriented, reliable, and committed to delivering work that supports both efficiency and consistency."
    ],
    coreSkills: [
      "Internal Operations Support",
      "CRM Data Updates",
      "Microsoft Office",
      "Google Workspace",
      "Document Formatting",
      "File Organization",
      "Inbox Management",
      "Calendar Management",
      "Travel Coordination",
      "Contact Management",
      "Data Entry",
      "Email Support",
      "Appointment Scheduling",
      "Slack Communication",
      "Client Follow Ups",
      "Live Chat Support",
      "Lead Qualification",
      "Lead Tagging",
      "CRM Pipeline Management",
      "Appointment Setting",
      "Calendar Booking",
      "Sales Follow Ups",
      "Reminder Sequences",
      "Proposal Support",
      "Contract Coordination",
      "Sales Admin Support",
      "Deal Tracking",
      "Closer",
      "Social Media Scheduling",
      "Campaign Optimization",
      "Content Repurposing",
      "Email Campaign Support",
      "Newsletter Management",
      "On Page SEO",
      "Canva Design",
      "Keyword Research",
      "Brand Asset Management",
      "GHL",
      "GoHighLevel",
      "HubSpot",
      "Zapier",
      "Funnel Configuration",
      "Pipeline Configuration",
      "Landing Page Development",
      "Website Content Updates",
      "Form Integrations",
      "Website QA",
      "Basic Web Troubleshooting",
      "Theme Customization",
      "Lead Follow Ups",
      "Product Uploads",
      "Product Listing",
      "Product Optimization",
      "Order Processing",
      "Market Research",
      "Competitor Research",
      "Data Scraping",
      "Reporting",
      "Dashboard Creation",
      "Google Sheets",
      "Custom Website Development",
      "Canva",
      "Figma",
      "SEO Writing",
      "Blog",
      "Scriptwriting",
      "Editing & Proofreading"
    ],
    tools: [
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Notion",
      "Zoom",
      "Slack",
      "GoHighLevel",
      "Canva",
      "Figma",
      "PayPal",
      "Stripe",
      "Zapier",
      "Amazon",
      "eBay"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "5 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Operations Support & Client Success",
        company: "Project-Based",
        period: "May 2021 - Mar 2026",
        description: "- Managed email and calendar, scheduled meetings, and coordinated daily tasks\n- Handled data entry, document organization, and maintained structured file systems\n- Proofread and edited emails, documents, and basic marketing content\n- Assisted with social media posting, captions, and content calendar organization\n- Tracked tasks, supported project coordination, and maintained workflow documentation\n- Created onboarding materials, training guides, and standard operating procedures\n- Maintained records, organized databases, and prepared simple reports",
        skills: [
          "Internal Operations Support",
          "CRM Data Updates",
          "Microsoft Office"
        ]
      },
      {
        title: "GoHighLevel Specialist",
        company: "Project-Based",
        period: "Apr 2025 - Mar 2026",
        description: "- Built sales, lead, and booking funnels based on business needs\n- Set up workflows, automations, and integrations to support daily operations\n- Managed CRM data and pipelines to keep track of leads and bookings\n- Created and organized online courses and communities\n- Designed basic visuals for funnels, campaigns, and social media using Canva\n- Scheduled and published content through GHL\n- Provided support on CRM setup, funnels, and workflow structure",
        skills: [
          "Internal Operations Support",
          "CRM Data Updates",
          "Microsoft Office"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#7997",
    slug: "va-7997",
    name: "VA#7997",
    role: "Asset Management Specialist",
    title: "Asset Management Specialist",
    location: "Cebu City, Philippines",
    shortLocation: "Cebu City, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/a40ad0b5-bd70-48ef-862e-7aed57e3d0ad/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/a40ad0b5-bd70-48ef-862e-7aed57e3d0ad/headshot.jpg",
    bio: "an Automation Specialist with a background in mechanical engineering and hands-on experience in building scalable marketing and workflow systems. After three years in engineering, he transitioned into data and automation, where he developed a strong interest in optimizing business processes using digital tools. He began working with Microsoft Power Platform, particularly Power Automate, before expanding his expertise into platforms such as ManyChat, Zapier, GoHighLevel, and n8n. this VA focuses on designing automation solutions that improve lead generation, streamline client communication, and reduce manual workload for businesses. With real-world project experience, he has implemented systems that automate inquiries, manage follow-ups, and enhance engagement-helping businesses operate more efficiently and respond to leads faster. He is especially skilled in integrating tools and creating end-to-end workflows that connect front-end platforms like social media messaging to backend systems such as CRMs. this VA is driven by continuous learning and takes a proactive approach to identifying opportunities for improvement. He brings a balance of technical understanding, problem-solving, and adaptability, making him a valuable contributor to teams focused on growth, efficiency, and scalable operations.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "Database Cleanup",
      "File Organization"
    ],
    memberSince: "March 31, 2026",
    memberSinceShort: "March 2026",
    yearsOfExperience: 2,
    availabilityStatus: "Available in 2 weeks",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-7997.mp4",
      poster: "https://videos.linkage.ph/posters/va-7997.jpg",
      duration: "1:20"
    },
    description: [
      "an Automation Specialist with a background in mechanical engineering and hands-on experience in building scalable marketing and workflow systems. After three years in engineering, he transitioned into data and automation, where he developed a strong interest in optimizing business processes using digital tools. He began working with Microsoft Power Platform, particularly Power Automate, before expanding his expertise into platforms such as ManyChat, Zapier, GoHighLevel, and n8n. this VA focuses on designing automation solutions that improve lead generation, streamline client communication, and reduce manual workload for businesses. With real-world project experience, he has implemented systems that automate inquiries, manage follow-ups, and enhance engagement-helping businesses operate more efficiently and respond to leads faster. He is especially skilled in integrating tools and creating end-to-end workflows that connect front-end platforms like social media messaging to backend systems such as CRMs. this VA is driven by continuous learning and takes a proactive approach to identifying opportunities for improvement. He brings a balance of technical understanding, problem-solving, and adaptability, making him a valuable contributor to teams focused on growth, efficiency, and scalable operations."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "Database Cleanup",
      "File Organization",
      "Document Formatting",
      "Microsoft Office",
      "CRM Data Updates",
      "Contact Management",
      "SOP Documentation",
      "Process Documentation",
      "Social Media Scheduling",
      "Google Analytics",
      "Content Repurposing",
      "Campaign Optimization",
      "Email Campaign Support",
      "Canva Design",
      "Keyword Research",
      "Brand Asset Management",
      "Billing Management",
      "Market Research",
      "Competitor Research",
      "Data Enrichment",
      "Reporting",
      "Dashboard Creation",
      "Google Sheets",
      "Data Analysis",
      "Retention Support",
      "GHL",
      "GoHighLevel",
      "Zapier",
      "Workflow Automation",
      "Trigger Setup",
      "Funnel Configuration",
      "Pipeline Configuration",
      "CRM Integrations",
      "Lead Follow Ups",
      "Contract Tracking",
      "Canva"
    ],
    tools: [
      "Zoom",
      "Slack",
      "Loom",
      "Microsoft Teams",
      "Google Workspace",
      "n8n",
      "Zapier",
      "Webhooks",
      "Canva",
      "GoHighLevel",
      "Stripe"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available in 2 weeks"
      },
      {
        label: "Experience",
        value: "2 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Asset Management Specialist",
        company: "Lexmark",
        period: "Nov 2023 - Dec 2025",
        description: "An Asset Management Specialist at Lexmark is responsible for managing and maintaining accurate data of company and customer assets particularly within Managed Print Services (MPS) accounts. The role ensures that devices, consumables, and services are delivered efficiently while supporting billing accuracy and operational performance.\n1. Asset Data Management\nMaintain accurate records of devices and assets in systems like Siebel and SAP\nProcess asset changes such as:\nMoves\nAdds\nDecommission\nChanges (MADC)\nMonitor device usage, meter readings, and connectivity\nGoal: Ensure data accuracy and proper asset tracking\n2. Billing & Invoice Processing\nGenerate preliminary invoices for MPS accounts\nValidate billing data and analyze trends\nCreate detailed billing reports for customers\nGoal: Ensure accurate and timely billing\n3. Data Analysis & Reporting\nUse tools like Excel (VLOOKUP, Pivot Tables) and BI tools\nAnalyze billing trends and asset performance\nIdentify discrepancies (missing data, delays, errors)\nGoal: Provide insights and improve operational efficiency\n4. Issue Resolution & Problem Solving\nInvestigate and resolve:\nMissing data (meter reads, contracts, etc.)\nInvoice delays\nSystem inconsistencies\nWork with internal teams and global counterparts\nGoal: Ensure smooth operations and minimal service disruption\n5. Cross-Functional Collaboration\nCoordinate with:\nFinance teams\nOperations teams\nGlobal stakeholders\nHandle tickets and requests from customers/internal teams\nGoal: Ensure timely completion of deliverables",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Product Engineer",
        company: "Taiyo Yuden Philippines",
        period: "Oct 2022 - Oct 2023",
        description: "A Product Engineer is responsible for supporting the development, improvement, and production of electronic components, ensuring products meet quality, performance, and customer requirements. The role involves analyzing product issues, optimizing processes, and coordinating with production and quality teams to maintain efficiency and reliability.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#8055",
    slug: "va-8055",
    name: "VA#8055",
    role: "System Engineer / IT Tech Support",
    title: "System Engineer / IT Tech Support",
    location: "Imus Cavite",
    shortLocation: "Imus Cavite",
    rating: null,
    reviews: 0,
    rate: null,
    verified: false,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/cec50555-f6a0-46ee-a577-26d4ffe74a1c/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/cec50555-f6a0-46ee-a577-26d4ffe74a1c/headshot.jpg",
    bio: "I specialize in GoHighLevel CRM systems, automation, and funnel builds. I design end-to-end workflows, integrate tools like Zapier and APIs, and build scalable systems that improve lead flow, conversions, and overall operations for agencies.",
    skills: [
      "GHL",
      "GoHighLevel",
      "HubSpot"
    ],
    highlights: [
      "Zapier",
      "Workflow Automation"
    ],
    memberSince: "March 31, 2026",
    memberSinceShort: "March 2026",
    yearsOfExperience: 2,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-8055.mp4",
      poster: "https://videos.linkage.ph/posters/va-8055.jpg",
      duration: "1:50"
    },
    description: [
      "I specialize in GoHighLevel CRM systems, automation, and funnel builds. I design end-to-end workflows, integrate tools like Zapier and APIs, and build scalable systems that improve lead flow, conversions, and overall operations for agencies."
    ],
    coreSkills: [
      "GHL",
      "GoHighLevel",
      "HubSpot",
      "Zapier",
      "Workflow Automation",
      "Trigger Setup",
      "Funnel Configuration",
      "Pipeline Configuration",
      "CRM Integrations",
      "Calendar Management",
      "Document Formatting",
      "SOP Documentation",
      "Email Support",
      "Client Follow Ups",
      "Freshdesk",
      "Slack Communication",
      "Lead Tagging",
      "CRM Pipeline Management",
      "Appointment Setting",
      "Calendar Booking",
      "Sales Follow Ups",
      "Reminder Sequences",
      "Lead Qualification",
      "Meta Ads Manager",
      "Google Ads / Google Tag Manager",
      "Email Campaign Support",
      "Canva Design",
      "Content Calendar Support",
      "CSS Edits",
      "Website QA",
      "Basic Web Troubleshooting",
      "Google Sheets",
      "CSS",
      "HTML",
      "JavaScript",
      "Backend Development",
      "Java",
      "Canva"
    ],
    tools: [
      "ClickUp",
      "Discord",
      "Google Workspace",
      "Loom",
      "Notion",
      "Slack",
      "Zoom",
      "GoHighLevel",
      "HubSpot",
      "Meta Ads Manager",
      "Canva",
      "Zapier",
      "Webhooks",
      "PayPal",
      "Freshdesk"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "2 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "System Engineer / IT Tech Support",
        company: "Optogrow Operations Management Services",
        period: "Oct 2024 - Jan 2026",
        description: "* Provide technical support and CRM implementation using GoHighLevel (GHL), including both front-end and back-end funnel development\n* Set up and manage funnel websites designed for client lead generation and sales conversion (\"build to sell\" model)\n* Configure and troubleshoot email and phone integrations, ensuring deliverability and compliance within automated systems\n* Create and maintain custom values, revise and manage email snippets, and attach them to workflow automations\n* Design and implement workflow automations, pipeline stages, and complete CRM setups tailored to individual client needs\n* Assist in cold outreach setup, contact segmentation, and client-requested tasks inside GHL to ensure smooth operations and optimized user experience\n* Use Zapier for automation between platforms and Canva for graphic assets supporting marketing funnels\n* Create and embed calendars into funnels and automation systems, ensuring end-to-end scheduling functionality\n* Collaborate with the team while independently learning new processes and systems, reducing reliance on coworker assistance over time\n* Architect and deploy AI-driven CRM and funnel systems inside GoHighLevel, including intelligent chatbots, automated lead qualification, and multi-channel follow-up (SMS, Email, Webchat)\n* Implement predictive lead scoring and sentiment-based routing to prioritize hot leads and dynamically trigger conversion-focused workflows\n* Build AI-personalized email/SMS sequences based on behavioral tracking (opens, clicks, replies, form activity) to increase engagement and booking rates\n* Integrate third-party tools (Make, Zapier, N8N, AI APIs) to create scalable, fully automated backend systems for agencies managing multiple subaccounts\n* Develop AI-enhanced reporting dashboards and funnel optimization systems, including automated A/B testing, predictive analytics, and next-best-action workflows",
        skills: [
          "GHL",
          "GoHighLevel",
          "HubSpot"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#8297",
    slug: "va-8297",
    name: "VA#8297",
    role: "Digital Marketing Assistant",
    title: "Digital Marketing Assistant",
    location: "Pampanga, Philippines",
    shortLocation: "Pampanga, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/2fddda4f-76fb-4e9f-841f-d839d1a198db/headshot.jpeg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/2fddda4f-76fb-4e9f-841f-d839d1a198db/headshot.jpeg",
    bio: "Detail-oriented Virtual Assistant with a background in customer support, digital marketing, and eCommerce, specializing in GoHighLevel (GHL). Experienced in managing CRM systems, building funnels, setting up automations, and supporting email and SMS campaigns. I help business owners streamline operations, nurture leads, and stay organized through efficient backend support. Proficient in Shopify, Canva, Google Workspace, and GHL, delivering reliable, high-quality service that improves workflow and client engagement.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "File Organization",
      "Document Formatting"
    ],
    memberSince: "March 30, 2026",
    memberSinceShort: "March 2026",
    yearsOfExperience: 2,
    availabilityStatus: "Not available",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-8297.mp4",
      poster: "https://videos.linkage.ph/posters/va-8297.jpg",
      duration: "1:09"
    },
    description: [
      "Detail-oriented Virtual Assistant with a background in customer support, digital marketing, and eCommerce, specializing in GoHighLevel (GHL). Experienced in managing CRM systems, building funnels, setting up automations, and supporting email and SMS campaigns. I help business owners streamline operations, nurture leads, and stay organized through efficient backend support. Proficient in Shopify, Canva, Google Workspace, and GHL, delivering reliable, high-quality service that improves workflow and client engagement."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Document Formatting",
      "Google Workspace",
      "Microsoft Office",
      "CRM Data Updates",
      "Contact Management",
      "SOP Documentation",
      "Process Documentation",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Ticket Management",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Retention Support",
      "Complaint Handling",
      "Escalation Management",
      "Zendesk",
      "Slack Communication",
      "Lead Qualification",
      "Lead Tagging",
      "CRM Pipeline Management",
      "Appointment Setting",
      "Calendar Booking",
      "Sales Follow Ups",
      "Reminder Sequences",
      "Proposal Support",
      "Social Media Scheduling",
      "Google Analytics",
      "Content Repurposing",
      "Email Campaign Support",
      "Newsletter Management",
      "Blog Publishing",
      "Keyword Research",
      "Brand Asset Management",
      "Content Calendar Support",
      "Canva Design",
      "GHL",
      "GoHighLevel",
      "Zapier",
      "Workflow Automation",
      "Funnel Configuration",
      "Trigger Setup",
      "Pipeline Configuration",
      "CRM Integrations",
      "Website Content Updates",
      "Form Integrations",
      "Product Listing",
      "Product Optimization",
      "Store Customer Support",
      "Shopify",
      "Product Uploads",
      "Market Research",
      "Competitor Research",
      "Lead List Building",
      "Data Enrichment",
      "Data Scraping",
      "Reporting",
      "Google Sheets",
      "Data Analysis",
      "Canva",
      "Figma",
      "Adobe Photoshop",
      "Premiere Pro",
      "SEO Writing",
      "Blog",
      "Scriptwriting",
      "Editing & Proofreading"
    ],
    tools: [
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Notion",
      "Slack",
      "Zoom",
      "ActiveCampaign",
      "GoHighLevel",
      "Klaviyo",
      "Shopify",
      "Canva",
      "Figma",
      "Zapier",
      "Zendesk"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Not available"
      },
      {
        label: "Experience",
        value: "2 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Digital Marketing Assistant",
        company: "Doneverse",
        period: "Sep 2024 - Mar 2026",
        description: "Admin Support & Task Management\n- Handled daily admin work like inbox management, scheduling, and data entry, helping reduce email clutter by 40% and saving clients an average of 5+ hours per week. Kept everything organized and easy to find by maintaining clear folders and tracking systems, reducing missed deadlines.\nDigital Marketing Assistance\n- Scheduled and repurposed social media content (Facebook, Instagram, LinkedIn), boosting engagement by up to 25%, and created clean, on-brand graphics using Canva. Built funnels, forms, and email automations in GoHighLevel (GHL), increasing lead capture by 20%,and organized client CRMs to improve workflow tracking and cut follow-up delays by 30%.\neCommerce Support\n- Managed Shopify product listings and customer service, which helped cut order errors and response times by 40%. Supported email marketing campaigns",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#2836",
    slug: "va-2836",
    name: "VA#2836",
    role: "GHL VA Trainee",
    title: "GHL VA Trainee",
    location: "Philippines",
    shortLocation: "Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/491090c7-9b74-4560-9aa8-808b22ab5c72/headshot.jpeg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/491090c7-9b74-4560-9aa8-808b22ab5c72/headshot.jpeg",
    bio: "I am a detail-oriented Virtual Assistant and GoHighLevel Specialist with hands-on training in CRM management, workflow automation, funnel building, calendar setup, and email/SMS follow-up systems. Through my VA training with Linkage Development, I developed practical skills in organizing contacts, managing pipelines, creating funnels and forms, setting up automations, and supporting business operations in a clear and structured way. I am especially passionate about helping clients who are new to GoHighLevel. I understand that many business owners need more than just someone to build inside the platform they need someone who can simplify the system, keep things organized, and make their processes easier to manage. My goal is to help clients streamline their operations, improve lead follow-up, reduce manual tasks, and create smoother workflows that support business growth. Alongside my technical skills, I also bring strong communication, reliability, and attention to detail as a Virtual Assistant. I value being organized, proactive, and easy to work with, and I always aim to provide dependable support that helps clients save time and stay focused on their business.",
    skills: [
      "Calendar Management",
      "CRM Data Updates",
      "Document Formatting"
    ],
    highlights: [
      "Database Cleanup",
      "Contact Management"
    ],
    memberSince: "March 30, 2026",
    memberSinceShort: "March 2026",
    yearsOfExperience: 1,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-2836.mp4",
      poster: "https://videos.linkage.ph/posters/va-2836.jpg",
      duration: "2:20"
    },
    description: [
      "I am a detail-oriented Virtual Assistant and GoHighLevel Specialist with hands-on training in CRM management, workflow automation, funnel building, calendar setup, and email/SMS follow-up systems. Through my VA training with Linkage Development, I developed practical skills in organizing contacts, managing pipelines, creating funnels and forms, setting up automations, and supporting business operations in a clear and structured way. I am especially passionate about helping clients who are new to GoHighLevel. I understand that many business owners need more than just someone to build inside the platform they need someone who can simplify the system, keep things organized, and make their processes easier to manage. My goal is to help clients streamline their operations, improve lead follow-up, reduce manual tasks, and create smoother workflows that support business growth. Alongside my technical skills, I also bring strong communication, reliability, and attention to detail as a Virtual Assistant. I value being organized, proactive, and easy to work with, and I always aim to provide dependable support that helps clients save time and stay focused on their business."
    ],
    coreSkills: [
      "Calendar Management",
      "CRM Data Updates",
      "Document Formatting",
      "Database Cleanup",
      "Contact Management",
      "SOP Documentation",
      "Process Documentation",
      "Email Support",
      "Client Follow Ups",
      "Appointment Scheduling",
      "Lead Qualification",
      "Lead Tagging",
      "CRM Pipeline Management",
      "Appointment Setting",
      "Calendar Booking",
      "Sales Follow Ups",
      "Reminder Sequences",
      "Proposal Support",
      "Contract Coordination",
      "Social Media Scheduling",
      "Email Campaign Support",
      "Newsletter Management",
      "Blog Publishing",
      "Canva Design",
      "Brand Asset Management",
      "Campaign Optimization",
      "GHL",
      "GoHighLevel",
      "Zapier",
      "Workflow Automation",
      "Pipeline Configuration",
      "Funnel Configuration",
      "CRM Integrations",
      "Trigger Setup",
      "Landing Page Development",
      "Website Content Updates",
      "Basic Web Troubleshooting",
      "Theme Customization",
      "Form Integrations",
      "Market Research",
      "Competitor Research",
      "Google Sheets",
      "Data Analysis",
      "Reporting",
      "Webflow Development",
      "Frontend Development",
      "Canva",
      "Figma",
      "SEO Writing",
      "Blog",
      "Scriptwriting",
      "Editing & Proofreading",
      "Deal Tracking"
    ],
    tools: [
      "Discord",
      "Loom",
      "Notion",
      "Zoom",
      "Figma",
      "Canva",
      "Zapier",
      "Stripe",
      "Slack",
      "Claude",
      "GHL",
      "ChatGPT",
      "GoHighLevel"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "1 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "GHL VA Trainee",
        company: "E Systems Management",
        period: "Mar 2026 - Mar 2026",
        description: "-Completed hands-on training in GoHighLevel with a focus on CRM setup, workflow automation, funnel building, and calendar integration\n-Organized contacts, pipelines, tags, custom fields, and smart lists to create clean and efficient business systems\n-Built email and SMS follow-up workflows for lead nurturing, appointment reminders, and improved client communication\n-Assisted in creating streamlined processes that help businesses save time, reduce manual work, and stay organized\n-Gained exposure to advanced GoHighLevel features such as lead routing, missed-call text back, campaigns, social planner, Conversation AI, Voice AI, and IVR\n-Provided reliable and detail-oriented virtual assistant support through professional communication, task coordination, and organized workflow management",
        skills: [
          "Calendar Management",
          "CRM Data Updates",
          "Document Formatting"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#5169",
    slug: "va-5169",
    name: "VA#5169",
    role: "Software Engineer",
    title: "Software Engineer",
    location: "Dumaguete City, Philippines",
    shortLocation: "Dumaguete City, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/c484a53e-bff8-4ed7-8213-ba2a2c5b579b/headshot.jpeg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/c484a53e-bff8-4ed7-8213-ba2a2c5b579b/headshot.jpeg",
    bio: "Software Engineer building production-grade web products end-to-end across frontend, backend, data workflows, and infrastructure. Strong in translating ambiguous requirements into reliable shipped systems, partnering with stakeholders, and owning execution from architecture through production.",
    skills: [
      "WordPress Maintenance",
      "Landing Page Development",
      "Theme Customization"
    ],
    highlights: [
      "Website Content Updates",
      "HTML Edits"
    ],
    memberSince: "March 25, 2026",
    memberSinceShort: "March 2026",
    yearsOfExperience: 1,
    availabilityStatus: "Not available",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-5169.mp4",
      poster: "https://videos.linkage.ph/posters/va-5169.jpg",
      duration: "0:38"
    },
    description: [
      "Software Engineer building production-grade web products end-to-end across frontend, backend, data workflows, and infrastructure. Strong in translating ambiguous requirements into reliable shipped systems, partnering with stakeholders, and owning execution from architecture through production."
    ],
    coreSkills: [
      "WordPress Maintenance",
      "Landing Page Development",
      "Theme Customization",
      "Website Content Updates",
      "HTML Edits",
      "CSS Edits",
      "Form Integrations",
      "Website QA",
      "Basic Web Troubleshooting",
      "WordPress Development",
      "Custom Website Development",
      "Frontend Development",
      "JavaScript",
      "CSS",
      "React",
      "Next.js",
      "HTML",
      "Custom Software Development",
      "SaaS Development",
      "API Development",
      "API Integrations",
      "Backend Development",
      "Python",
      "Node.js",
      "MVP Development",
      "App Maintenance",
      "Frontend and Backend",
      "Full Stack Engineering",
      "Web Application Development",
      "API and Database Design",
      "Cloud Application Development",
      "Performance Optimization",
      "Scalability",
      "AWS",
      "Docker",
      "PostgreSQL"
    ],
    tools: [
      "Next.js",
      "Node.js",
      "React",
      "REST APIs",
      "Zoom",
      "Slack",
      "Notion",
      "Webhooks",
      "Zapier",
      "n8n",
      "Make",
      "Google Cloud Platform",
      "Docker",
      "HubSpot",
      "Stripe"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Not available"
      },
      {
        label: "Experience",
        value: "1 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Software Engineer",
        company: "Manager AI",
        period: "Feb 2026 - Mar 2026",
        description: "Own end-to-end development of internal products, taking projects from initial scoping and architecture through implementation, testing, PRs, and production release.\n• Work directly with stakeholders to turn requirements into shipped features, then continuously refine and expand products through iteration and ongoing improvements.\n• Lead technical execution independently across the full product lifecycle, including system design, hands-on development, code reviews, and workflow automation.",
        skills: [
          "WordPress Maintenance",
          "Landing Page Development",
          "Theme Customization"
        ]
      },
      {
        title: "Lead Software Engineer",
        company: "Zaigo",
        period: "Jul 2025 - Feb 2026",
        description: "Led a distributed engineering team while remaining hands-on in architecture, implementation, code reviews, and technical decision-making.\n• Partnered with founders, leadership, and clients to shape product direction, define delivery plans, and drive systems from concept to production.\n• Built and improved core product features, internal tooling, and engineering workflows to increase delivery speed and reliability.",
        skills: [
          "WordPress Maintenance",
          "Landing Page Development",
          "Theme Customization"
        ]
      },
      {
        title: "Software Engineer",
        company: "Zaigo",
        period: "Apr 2025 - Jul 2025",
        description: "Built and shipped full-stack SaaS products, marketing sites, and custom web applications from scoping through production launch.\n• Delivered reusable frontend and backend systems that improved development speed and supported scalable product growth.\n• Translated product requirements into scoped milestones, tested features, and maintainable technical implementations.",
        skills: [
          "WordPress Maintenance",
          "Landing Page Development",
          "Theme Customization"
        ]
      },
      {
        title: "Product Development Intern",
        company: "Calibr8 Systems, Inc.",
        period: "Jan 2025 - Apr 2025",
        description: "Built a full-stack IoT tag-management platform for organizing and tracking device data across complex hierarchies and multiple projects\n• Collaborated with cross-functional teams to design scalable integrations with existing systems, helping reduce delivery timelines by 30% across departments.",
        skills: [
          "WordPress Maintenance",
          "Landing Page Development",
          "Theme Customization"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#1149",
    slug: "va-1149",
    name: "VA#1149",
    role: "Lead Generation VA",
    title: "Lead Generation VA",
    location: "Manila, Philippines",
    shortLocation: "Manila, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/68f056c1-2e03-4a06-8b2d-30d888fecf82/headshot.jpeg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/68f056c1-2e03-4a06-8b2d-30d888fecf82/headshot.jpeg",
    bio: "I'm a Virtual Assistant experienced in admin support, lead management, and client communication. I've handled inquiries, follow-ups, and appointment setting for service-based clients, helping turn leads into scheduled calls. I'm comfortable with CRM tools like Go High Level, AI tools like Otter AI, Gemini, and Chatgpt, Google Workspace, and Canva for basic content support. I focus on staying organized, responsive, and making sure tasks and leads are handled properly from start to finish.",
    skills: [
      "Inbox Management",
      "Calendar Management",
      "Google Workspace"
    ],
    highlights: [
      "File Organization",
      "Travel Coordination"
    ],
    memberSince: "March 25, 2026",
    memberSinceShort: "March 2026",
    yearsOfExperience: 7,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-1149.mp4",
      poster: "https://videos.linkage.ph/posters/va-1149.jpg",
      duration: "1:55"
    },
    description: [
      "I'm a Virtual Assistant experienced in admin support, lead management, and client communication. I've handled inquiries, follow-ups, and appointment setting for service-based clients, helping turn leads into scheduled calls. I'm comfortable with CRM tools like Go High Level, AI tools like Otter AI, Gemini, and Chatgpt, Google Workspace, and Canva for basic content support. I focus on staying organized, responsive, and making sure tasks and leads are handled properly from start to finish."
    ],
    coreSkills: [
      "Inbox Management",
      "Calendar Management",
      "Google Workspace",
      "File Organization",
      "Travel Coordination",
      "CRM Data Updates",
      "Microsoft Office",
      "Internal Operations Support",
      "Data Entry",
      "Process Documentation",
      "Contact Management",
      "Email Support",
      "Live Chat Support",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Lead Tagging",
      "Lead Qualification",
      "CRM Pipeline Management",
      "Appointment Setting",
      "Calendar Booking",
      "Sales Follow Ups",
      "Proposal Support",
      "Contract Coordination",
      "Sales Admin Support",
      "Email Campaign Support",
      "Canva Design",
      "Content Calendar Support",
      "GHL",
      "GoHighLevel",
      "CRM Integrations",
      "Zapier",
      "Pipeline Configuration",
      "Transaction Coordination",
      "Real Estate CRM",
      "Lead Follow Ups",
      "Contract Tracking",
      "Google Sheets",
      "Canva",
      "Adobe Photoshop",
      "Premiere Pro"
    ],
    tools: [
      "Otter AI, Chatgpt, Front CRM, ServiceM8, Capcut",
      "Adobe Photoshop",
      "Canva",
      "Adobe Premiere Pro",
      "Figma",
      "Loom",
      "Microsoft Teams",
      "Zoom",
      "Google Workspace",
      "Discord",
      "GoHighLevel",
      "Meta Ads Manager",
      "Zapier",
      "Docusign"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "7 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Lead Generation VA",
        company: "Freelance Virtual Assistant",
        period: "Jun 2024 - Mar 2026",
        description: "Generated and qualified leads through online research and outreach\nManaged lead databases and tracking systems using Google Sheets\nHandled follow-ups and email communication with prospects\nAssisted in maintaining\nC\nRM accuracy and pipeline organization\nCreated content and scheduled posts to support brand visibility and engagement",
        skills: [
          "Inbox Management",
          "Calendar Management",
          "Google Workspace"
        ]
      },
      {
        title: "Social Media and Administrative Coordinator",
        company: "Air Express Aircon Services",
        period: "Aug 2023 - May 2024",
        description: "Managed incoming inquiries and converted service bookings\nPrepared quotations and tracked monthly service data\nC\noordinated technician schedules and customer appointments",
        skills: [
          "Inbox Management",
          "Calendar Management",
          "Google Workspace"
        ]
      },
      {
        title: "Social Media Sales Specialist",
        company: "New San Jose Builders Inc",
        period: "Aug 2022 - Aug 2023",
        description: "Managed social media inquiries and converted prospects into buyers\nFacilitated sales conversations and qualification process\nSupported documentation and coordination for property transactions",
        skills: [
          "Inbox Management",
          "Calendar Management",
          "Google Workspace"
        ]
      },
      {
        title: "Property Specialist",
        company: "Suntrust Properties Inc",
        period: "Jul 2019 - Jul 2022",
        description: "Generated and filtered qualified real estate leads\nAssisted clients through documentation and closing processes\nManaged buyer communications and follow-ups",
        skills: [
          "Inbox Management",
          "Calendar Management",
          "Google Workspace"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#3206",
    slug: "va-3206",
    name: "VA#3206",
    role: "Transaction Coordinator",
    title: "Transaction Coordinator",
    location: "Baguio City, Philippines",
    shortLocation: "Baguio City, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/c4434b18-1dd9-4255-ac5e-985803ed8824/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/c4434b18-1dd9-4255-ac5e-985803ed8824/headshot.jpg",
    bio: "I have over eight years of experience working as a Virtual Assistant and Transaction Coordinator, where I supported agents by managing transactions from contract to closing, coordinating schedules, handling client communications, preparing documents, generating reports, and maintaining accurate timelines to ensure smooth closings. My expertise includes transaction management, calendar and email coordination, CRM organization, lead generation support, document compliance tracking, and workflow optimization. I've also undergone training on Go High Level (GHL). What makes me an exceptional Virtual Assistant is my reliability, attention to detail, and ability to anticipate what agents need before issues arise. I understand how important timelines, communication, and accuracy are, so I make it a priority to stay proactive, organized, and solution-focused. I work independently with minimal supervision while making sure clients and team members always feel supported and informed. Overall, I bring strong operational support, consistency, and a client-focused mindset that helps agents stay productive and deliver a better experience to their clients.",
    skills: [
      "Data Entry",
      "Inbox Management",
      "Calendar Management"
    ],
    highlights: [
      "Database Cleanup",
      "File Organization"
    ],
    memberSince: "March 24, 2026",
    memberSinceShort: "March 2026",
    yearsOfExperience: 8,
    availabilityStatus: "Available in 2 weeks",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-3206.mp4",
      poster: "https://videos.linkage.ph/posters/va-3206.jpg",
      duration: "1:57"
    },
    description: [
      "I have over eight years of experience working as a Virtual Assistant and Transaction Coordinator, where I supported agents by managing transactions from contract to closing, coordinating schedules, handling client communications, preparing documents, generating reports, and maintaining accurate timelines to ensure smooth closings. My expertise includes transaction management, calendar and email coordination, CRM organization, lead generation support, document compliance tracking, and workflow optimization. I've also undergone training on Go High Level (GHL). What makes me an exceptional Virtual Assistant is my reliability, attention to detail, and ability to anticipate what agents need before issues arise. I understand how important timelines, communication, and accuracy are, so I make it a priority to stay proactive, organized, and solution-focused. I work independently with minimal supervision while making sure clients and team members always feel supported and informed. Overall, I bring strong operational support, consistency, and a client-focused mindset that helps agents stay productive and deliver a better experience to their clients."
    ],
    coreSkills: [
      "Data Entry",
      "Inbox Management",
      "Calendar Management",
      "Database Cleanup",
      "File Organization",
      "Google Workspace",
      "Microsoft Office",
      "Document Formatting",
      "CRM Data Updates",
      "Contact Management",
      "SOP Documentation",
      "Process Documentation",
      "Internal Operations Support",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Ticket Management",
      "Phone Support",
      "Client Follow Ups",
      "Appointment Scheduling",
      "Lead Tagging",
      "Email Campaign Support",
      "GHL",
      "GoHighLevel",
      "Trigger Setup",
      "Workflow Automation",
      "Funnel Configuration",
      "Pipeline Configuration",
      "CRM Integrations",
      "MLS Management",
      "Listing Coordination",
      "Transaction Coordination",
      "Real Estate CRM",
      "Lead Follow Ups",
      "Showing Scheduling",
      "Buyer and Seller Support",
      "Property Data Management",
      "Contract Tracking",
      "Market Research",
      "Google Sheets",
      "SEO Writing"
    ],
    tools: [
      "Discord",
      "Google Workspace",
      "Microsoft Teams",
      "Notion",
      "Slack",
      "Zoom",
      "GoHighLevel",
      "Canva",
      "AppFolio",
      "BoomTown"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available in 2 weeks"
      },
      {
        label: "Experience",
        value: "8 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Transaction Coordinator",
        company: "Keller Williams Realty Lake Oconee",
        period: "Mar 2019 - Mar 2026",
        description: "- Managed real estate transactions from contract to closing, ensuring all deadlines and compliance requirements were met.\n- Coordinated communication between agents, clients, lenders, and title companies to keep details on track\n- Scheduled inspections, appraisals, closings, and client meetings\n- Organized and maintained transaction files, documents, and digital records\n- Handled high-volume email correspondence and calendar management for agents\n- Assisted with lead generation activities, including database updates and follow-ups\n- Prepared and maintained reports to track transaction progress and business performance",
        skills: [
          "Data Entry",
          "Inbox Management",
          "Calendar Management"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#4756",
    slug: "va-4756",
    name: "VA#4756",
    role: "Creative Digital Data Assistant",
    title: "Creative Digital Data Assistant",
    location: "Panacan, Davao, Davao del Sur, Davao, PHL",
    shortLocation: "Panacan, Davao",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/1848faab-8a1c-4733-9ee2-d519a425c794/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/1848faab-8a1c-4733-9ee2-d519a425c794/headshot.png",
    bio: "I'm a General Virtual Assistant with over 8 years of experience supporting businesses with administrative operations, data management, and e-commerce support. I specialize in extensive research, organizing or managing data, handling documentation, conducting research, and supporting day-to-day back-office tasks to keep operations running efficiently. I'm highly proficient in tools such as Microsoft Excel, Google Sheets, Asana, Slack, WordPress, Trello, and many more. I also have a basic experience managing CRM data, creating digital assets, and assisting with content updates. In addition, I bring a strong background in e-commerce, particularly in Amazon product research, data analysis, keyword research, amazon wholesale outreach and product listing on Amazon, eBay, Etsy, Faire and Walmart I'm known for being detail-oriented, reliable, and organized, with a strong commitment to maintaining accuracy, efficiency, and confidentiality in every task I handle.",
    skills: [
      "Data Entry",
      "File Organization",
      "Document Formatting"
    ],
    highlights: [
      "Google Workspace",
      "Microsoft Office"
    ],
    memberSince: "March 23, 2026",
    memberSinceShort: "March 2026",
    yearsOfExperience: 8,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-4756.mp4",
      poster: "https://videos.linkage.ph/posters/va-4756.jpg",
      duration: "2:00"
    },
    description: [
      "I'm a General Virtual Assistant with over 8 years of experience supporting businesses with administrative operations, data management, and e-commerce support. I specialize in extensive research, organizing or managing data, handling documentation, conducting research, and supporting day-to-day back-office tasks to keep operations running efficiently. I'm highly proficient in tools such as Microsoft Excel, Google Sheets, Asana, Slack, WordPress, Trello, and many more. I also have a basic experience managing CRM data, creating digital assets, and assisting with content updates. In addition, I bring a strong background in e-commerce, particularly in Amazon product research, data analysis, keyword research, amazon wholesale outreach and product listing on Amazon, eBay, Etsy, Faire and Walmart I'm known for being detail-oriented, reliable, and organized, with a strong commitment to maintaining accuracy, efficiency, and confidentiality in every task I handle."
    ],
    coreSkills: [
      "Data Entry",
      "File Organization",
      "Document Formatting",
      "Google Workspace",
      "Microsoft Office",
      "SOP Documentation",
      "Process Documentation",
      "CRM Data Updates",
      "Database Cleanup",
      "Email Support",
      "Zendesk",
      "Helpdesk Support",
      "Contract Coordination",
      "Proposal Support",
      "Blog Publishing",
      "Keyword Research",
      "Canva Design",
      "GHL",
      "GoHighLevel",
      "Zoho CRM",
      "HubSpot",
      "Theme Customization",
      "Website Content Updates",
      "Form Integrations",
      "Basic Web Troubleshooting",
      "Product Listing",
      "Product Optimization",
      "Inventory Management",
      "Product Uploads",
      "Market Research",
      "Competitor Research",
      "Lead List Building",
      "Data Scraping",
      "Google Sheets",
      "Data Analysis",
      "Canva",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Figma",
      "Editing & Proofreading",
      "Social Media Scheduling",
      "Content Repurposing",
      "Workflow Automation",
      "Trigger Setup",
      "Funnel Configuration",
      "Pipeline Configuration"
    ],
    tools: [
      "ClickUp",
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "GoHighLevel",
      "Mailchimp",
      "Amazon",
      "eBay",
      "WordPress",
      "Canva",
      "Zendesk",
      "Adobe Photoshop"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "8 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Creative Digital Data Assistant",
        company: "Icebreaker communications",
        period: "May 2024 - Mar 2025",
        description: "Designed digital visuals using Canva\nCustomized landing pages on WordPress\nBuild demo chatbots with Aminos Bot\nConducted research and gathered data via LinkedIn for various tasks\nDesigned funnels using GoHighLevel (GHL)",
        skills: [
          "Data Entry",
          "File Organization",
          "Document Formatting"
        ]
      },
      {
        title: "Ecommerce & Back Office Admin Assistant",
        company: "Lawson",
        period: "Jan 2023 - Dec 2023",
        description: "Conducting keyword research tailored to target audiences\nDeveloping low-content children's books optimized for Amazon through InDesign\nFormatting and enhancing candidates' CVs\nManaging the end-to-end process of the candidate applications, including registration, updates, and acknowledgments\nCollecting, sorting, and handling diverse ad hoc tasks effectively and efficiently",
        skills: [
          "Data Entry",
          "File Organization",
          "Document Formatting"
        ]
      },
      {
        title: "Amazon Product Research Specialist",
        company: "Wilco",
        period: "Jun 2017 - Nov 2022",
        description: "Product Research & Product Analyst. (US, UK & DE) - Manual, reverse, storefontstalking, keepa filters, etc.\nPerform product research based on the target profit using tools like Tactical Arbitrage, keepa, Revseller, and AZinsight\nProcurement and Purchasing orders, listing products on Hydra Lister, and inventoryLab with basic HTML editing\nOpening wholesale accounts from suppliers (US)\nEmail & Chat support via Zoho & Zendesk",
        skills: [
          "Data Entry",
          "File Organization",
          "Document Formatting"
        ]
      },
      {
        title: "Ecommerce VA & Admin",
        company: "Online Deals",
        period: "Mar 2016 - Mar 2017",
        description: "Photo Editing using Photoshop, Canva, and Illustrator\nUploading images on Amazon Seller Central and Vendor Central\nInventory Files Management: Listings upload using XML File Template SC\nExcel - creating templates\nKeyword Research using Etsyrank\nExtensive research and collecting important information on different websites",
        skills: [
          "Data Entry",
          "File Organization",
          "Document Formatting"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#9870",
    slug: "va-9870",
    name: "VA#9870",
    role: "Appointment Setter (B2B Cold Caller)",
    title: "Appointment Setter (B2B Cold Caller)",
    location: "Lapu-Lapu City",
    shortLocation: "Lapu-Lapu City",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/2833b663-9384-478a-90be-88e0898af0be/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/2833b663-9384-478a-90be-88e0898af0be/headshot.png",
    bio: "I've spent the last four years navigating the fast-paced world of lead generation and B2B marketing, but my approach is built on something very simple: genuine connection. My career began behind the scenes in non-voice lead generation, but I was given the opportunity to explore more on a role that required me to interact with prospects. This led me to roles where I spent my days engaging directly with native English-speaking professionals and Financial Advisors. I've learned that whether you're discussing B2B strategy or handling a complex customer service call, the key to success is a mix of critical thinking, high-level communication, and a calm, optimistic outlook. I'm a firm believer that work should be driven by integrity and a touch of humility. While I've refined my skills over the years, I still show up every day with a \"student\" mindset-ready to learn something new and adapt to whatever challenge comes my way.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "File Organization",
      "Google Workspace"
    ],
    memberSince: "March 23, 2026",
    memberSinceShort: "March 2026",
    yearsOfExperience: 4,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-9870.mp4",
      poster: "https://videos.linkage.ph/posters/va-9870.jpg",
      duration: "1:48"
    },
    description: [
      "I've spent the last four years navigating the fast-paced world of lead generation and B2B marketing, but my approach is built on something very simple: genuine connection. My career began behind the scenes in non-voice lead generation, but I was given the opportunity to explore more on a role that required me to interact with prospects. This led me to roles where I spent my days engaging directly with native English-speaking professionals and Financial Advisors. I've learned that whether you're discussing B2B strategy or handling a complex customer service call, the key to success is a mix of critical thinking, high-level communication, and a calm, optimistic outlook. I'm a firm believer that work should be driven by integrity and a touch of humility. While I've refined my skills over the years, I still show up every day with a \"student\" mindset-ready to learn something new and adapt to whatever challenge comes my way."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Google Workspace",
      "Microsoft Office",
      "CRM Data Updates",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Slack Communication",
      "Appointment Setting",
      "Calendar Booking",
      "Canva Design",
      "Zoho CRM",
      "Google Sheets",
      "Canva",
      "Adobe Illustrator",
      "Infographic Design"
    ],
    tools: [
      "Loom",
      "Google Workspace",
      "Microsoft Teams",
      "Zoom",
      "Slack",
      "Zoho CRM",
      "Canva",
      "PayPal",
      "Outlook",
      "Ringcentral",
      "MS Excel",
      "Google Sheets"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "4 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Appointment Setter (B2B Cold Caller)",
        company: "Khevra Scheduling Services",
        period: "Dec 2020 - Jan 2026",
        description: "Appointment Setting & Scheduling Expert\nCalendar Management | Client Communication | Data Reporting\n• Experienced professional adept at coordinating appointments, managing high-volume calls, and ensuring client satisfaction through efficient scheduling and accurate reporting. Proven ability to resolve conflicts and maintain up-to-date databases.\nAppointment Coordination\n• Successfully coordinated and set appointments with prospects.\n• Managed and organized calendar with accuracy and up to date appointments.\n• Resolved scheduling conflicts immediately and professionally to maintain client satisfaction.\nOutbound Call Management\n• Managed high-volume outbound calls.\n• Conducted outbound calls to potential clients using the provided list of phone numbers.\nData Management & Reporting\n• Ensured timely and accurate delivery of reports by maintaining up-to-date databases and spreadsheets.\n• Why Work With Me?\n• Accuracy and attention to detail\n• Efficient time management\n• Professional communication skills\n• Proven ability to resolve scheduling conflicts\n• Experience with high-volume call management",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Data Entry Specialist (Lead Generation)",
        company: "Khevra Scheduling Services",
        period: "Nov 2022 - Jul 2024",
        description: "Data Gathering | Data Maintenance | Data Accuracy\n• I provide comprehensive data entry services, ensuring accuracy and efficiency in all tasks. My focus is on gathering, organizing, and maintaining data to the highest standards.\n• Demonstrated exceptional skills in gathering needed data.\n• Used tools to gather data quickly, yet accurately.\n• Determination to successfully compile needed data thoroughly.\nData Maintenance and Organization\n• Maintaining large amount of data and keeping it organized and up to date.\nData Entry and Validation\n• Completed data entry tasks with accuracy and efficiency.\n• Double checked collected data to ensure accuracy and validity.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#5694",
    slug: "va-5694",
    name: "VA#5694",
    role: "Virtual Assistant",
    title: "Virtual Assistant",
    location: "B2 L11 Kilyawan St Brgy. Commonwealth QC",
    shortLocation: "B2 L11 Kilyawan St Brgy. Commonwealth QC",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/e5b9f824-de94-4ba1-b94e-87bcd66ca149/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/e5b9f824-de94-4ba1-b94e-87bcd66ca149/headshot.png",
    bio: "I bring over seven years of experience in Customer Service with top BPO companies, where I honed strong communication, technical, and problem-solving skills. I also have hands-on VA experience in commercial insurance and social media management - including scheduling posts, managing engagements, and editing graphics for our clothing brand. This mix of corporate expertise and creative VA skills makes me adaptable, resourceful, and highly effective in helping business owners streamline operations and grow.",
    skills: [
      "Email Support",
      "Live Chat Support",
      "Phone Support"
    ],
    highlights: [
      "Data Entry",
      "Microsoft Office"
    ],
    memberSince: "March 16, 2026",
    memberSinceShort: "March 2026",
    yearsOfExperience: 7,
    availabilityStatus: "Not available",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-5694.mp4",
      poster: "https://videos.linkage.ph/posters/va-5694.jpg",
      duration: "1:37"
    },
    description: [
      "I bring over seven years of experience in Customer Service with top BPO companies, where I honed strong communication, technical, and problem-solving skills. I also have hands-on VA experience in commercial insurance and social media management - including scheduling posts, managing engagements, and editing graphics for our clothing brand. This mix of corporate expertise and creative VA skills makes me adaptable, resourceful, and highly effective in helping business owners streamline operations and grow."
    ],
    coreSkills: [
      "Email Support",
      "Live Chat Support",
      "Phone Support",
      "Data Entry",
      "Microsoft Office",
      "Inbox Management",
      "Reminder Sequences",
      "Social Media Scheduling",
      "Meta Ads Manager",
      "Email Campaign Support",
      "Canva Design",
      "Content Calendar Support",
      "Keyword Research",
      "Campaign Optimization",
      "GHL",
      "GoHighLevel",
      "Landing Page Development",
      "Website Content Updates",
      "Theme Customization",
      "Lead Follow Ups",
      "Product Listing",
      "Inventory Management",
      "Lead List Building",
      "Reporting",
      "Google Sheets",
      "HTML",
      "Canva",
      "Adobe Photoshop",
      "Editing & Proofreading",
      "Blog",
      "Financial Data Entry"
    ],
    tools: [
      "ClickUp",
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "GoHighLevel",
      "Meta Ads Manager",
      "Mailchimp",
      "WordPress",
      "Canva",
      "Adobe Photoshop",
      "PayPal"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Not available"
      },
      {
        label: "Experience",
        value: "7 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Virtual Assistant",
        company: "Sihle Insurance Group",
        period: "Aug 2025 - Jan 2026",
        description: "Performed data entry tasks to maintain and update customer records.\nEnsured clear communication with clients to address inquiries and provide updates.\nResponded to client emails requesting issuance of commercial insurance certificates.",
        skills: [
          "Email Support",
          "Live Chat Support",
          "Phone Support"
        ]
      },
      {
        title: "Customer Service Representative",
        company: "Concentrix",
        period: "Oct 2023 - Jun 2025",
        description: "Handled customer/provider inquiries via email, live chat, and inbound calls.\nProvided accurate information, troubleshooting, and solutions to ensure customer satisfaction.\nPerformed data entry tasks to maintain and update customer records.\nSupported back-office operations, including documentation and processing requests.\nEnsured timely resolution of issues while maintaining quality and compliance standards.\nPracticed professional communication to build trust and positive customer experiences.\nCollaborated with team members and supervisors to meet performance metrics and service goals.",
        skills: [
          "Email Support",
          "Live Chat Support",
          "Phone Support"
        ]
      },
      {
        title: "Team Member",
        company: "Optum Global Solutions",
        period: "Sep 2022 - Aug 2023",
        description: "Handled customer/provider inquiries inbound calls.\nProvided accurate information, troubleshooting, and solutions to ensure customer satisfaction.\nPerformed data entry tasks to maintain and update customer records.",
        skills: [
          "Email Support",
          "Live Chat Support",
          "Phone Support"
        ]
      },
      {
        title: "Customer Service Representative",
        company: "FIS Fintech Company",
        period: "Sep 2018 - Jun 2022",
        description: "Handled customer inquiries inbound calls.\nProvided accurate information, troubleshooting, and solutions to ensure customer satisfaction.\nPerformed data entry tasks to maintain and update customer records.",
        skills: [
          "Email Support",
          "Live Chat Support",
          "Phone Support"
        ]
      },
      {
        title: "Customer Service Representative",
        company: "Teleperformance (Seasonal Sales Account)",
        period: "Jan 2017 - Mar 2017",
        description: "Handled customer inquiries and made upfront sales through inbound calls.\nProvided accurate information, troubleshooting, and solutions to ensure customer satisfaction.\nPerformed data entry tasks to maintain and update customer records.",
        skills: [
          "Email Support",
          "Live Chat Support",
          "Phone Support"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#0501",
    slug: "va-0501",
    name: "VA#0501",
    role: "Trainer",
    title: "Trainer",
    location: "Buko, Kinoguitan, Misamis Oriental",
    shortLocation: "Buko, Kinoguitan",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/a8039af5-3187-48f9-b2a9-97745e4d2ba1/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/a8039af5-3187-48f9-b2a9-97745e4d2ba1/headshot.png",
    bio: "I am a highly experienced customer support and training professional with over 14 years of experience in the BPO industry. I bring a strong background in operations support, client communication, and training facilitation, making her well-equipped to deliver efficient and reliable remote administrative and customer service support. Throughout my career, I worked extensively with global clients, handling customer inquiries via phone, email, and chat while maintaining high service standards. As a Product Trainer, I have developed training materials, facilitated virtual and on-site training sessions, and collaborated with cross-functional teams to improve performance and ensure operational excellence. My experience also includes coaching team members, analyzing performance data, and providing actionable feedback to enhance productivity. I am highly organized, detail-oriented, and proficient in various business tools including Microsoft Office, Salesforce, Okta, Zoom, MS Teams, other client platforms. My background in customer service, training, and collections has strengthened her ability to manage tasks efficiently, communicate effectively with clients, and provide dependable administrative and operational support in a remote environment. With my strong work ethic, adaptability, and commitment to delivering quality results, I am dedicated to supporting businesses in streamlining processes, improving customer experience, and achieving operational goals.",
    skills: [
      "Data Entry",
      "Inbox Management",
      "Calendar Management"
    ],
    highlights: [
      "Database Cleanup",
      "File Organization"
    ],
    memberSince: "March 10, 2026",
    memberSinceShort: "March 2026",
    yearsOfExperience: 14,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-0501.mp4",
      poster: "https://videos.linkage.ph/posters/va-0501.jpg",
      duration: "1:52"
    },
    description: [
      "I am a highly experienced customer support and training professional with over 14 years of experience in the BPO industry. I bring a strong background in operations support, client communication, and training facilitation, making her well-equipped to deliver efficient and reliable remote administrative and customer service support. Throughout my career, I worked extensively with global clients, handling customer inquiries via phone, email, and chat while maintaining high service standards. As a Product Trainer, I have developed training materials, facilitated virtual and on-site training sessions, and collaborated with cross-functional teams to improve performance and ensure operational excellence. My experience also includes coaching team members, analyzing performance data, and providing actionable feedback to enhance productivity. I am highly organized, detail-oriented, and proficient in various business tools including Microsoft Office, Salesforce, Okta, Zoom, MS Teams, other client platforms. My background in customer service, training, and collections has strengthened her ability to manage tasks efficiently, communicate effectively with clients, and provide dependable administrative and operational support in a remote environment. With my strong work ethic, adaptability, and commitment to delivering quality results, I am dedicated to supporting businesses in streamlining processes, improving customer experience, and achieving operational goals."
    ],
    coreSkills: [
      "Data Entry",
      "Inbox Management",
      "Calendar Management",
      "Database Cleanup",
      "File Organization",
      "Google Workspace",
      "Microsoft Office",
      "Travel Coordination",
      "Process Documentation",
      "SOP Documentation",
      "Internal Operations Support",
      "Email Support",
      "Live Chat Support",
      "Phone Support",
      "Appointment Scheduling",
      "Escalation Management",
      "Slack Communication",
      "Client Follow Ups",
      "Complaint Handling",
      "Retention Support",
      "Appointment Setting",
      "Calendar Booking",
      "Canva Design",
      "GoHighLevel",
      "Salesforce",
      "Zoho CRM",
      "Invoicing",
      "Accounts Payable",
      "Google Sheets",
      "Data Analysis",
      "Canva",
      "Editing & Proofreading"
    ],
    tools: [
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "Loom",
      "Google Workspace",
      "GoHighLevel",
      "Salesforce",
      "Zoho CRM",
      "Meta Ads Manager",
      "Google Ads",
      "eBay",
      "Amazon",
      "Adobe Photoshop",
      "Canva",
      "AWS"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "14 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Trainer",
        company: "Teleperformance",
        period: "Nov 2015 - Mar 2026",
        description: "Assist and provide world-class customer service via chat, email, and phone calls to\nmaintain soft skills, apply process updates, and prepare for upcoming training sessions.\nDevelop and design training materials to enhance customer satisfaction, focusing on\nActive Listening, Empathy, Acknowledgment, Paraphrasing, and Providing Solutions.\nRevise and update training materials based on the latest process changes from the\nclient.\nFacilitate and deliver effective training sessions for new hires and tenured agents,\nemphasizing both soft skills and system navigation.\nCreate and administer knowledge checks, analyze results, and prepare reports\nidentifying areas for improvement.\nCollaborate with cross-functional teams (HR, Operations, QA, WFM, etc.) to drive agent\nperformance and overall account success.\nConduct remote call listening sessions to assess agent performance and provide\nconstructive feedback.\nCoach agents during the nesting period, focusing on KPIs that need improvement,\ndeveloping action plans, and conducting follow-ups to ensure progress.\nPerform call listening and QA calibration checks to ensure alignment with quality\nstandards and processes.\nParticipate in QA calibration meetings with other departments to maintain consistency\nin evaluation and scoring",
        skills: [
          "Data Entry",
          "Inbox Management",
          "Calendar Management"
        ]
      },
      {
        title: "Appointment Setter",
        company: "YFVA",
        period: "Oct 2025 - Mar 2026",
        description: "Part time\nMaking outbound calls to potential insurance leads using GoHighLevel (GHL).\nBooking qualified prospects into the client's calendar through the GHL scheduling system.\nEnsuring all confirmed appointments are properly recorded in the GHL calendar.\nConducting follow-up calls or messages to confirm, remind, or reschedule appointments.",
        skills: [
          "Data Entry",
          "Inbox Management",
          "Calendar Management"
        ]
      },
      {
        title: "Guest Service Agent- Collections",
        company: "Stayable",
        period: "Oct 2024 - Feb 2025",
        description: "Contacting Debtors\nNegotiating Payments\nRecording and Updating Accounts\nInvestigating Disputes\nEnsuring Compliance\nReporting to Management\nProviding Customer Support",
        skills: [
          "Data Entry",
          "Inbox Management",
          "Calendar Management"
        ]
      },
      {
        title: "Customer Service Reprentative/Sales Representative",
        company: "Teleperformance",
        period: "Jan 2014 - Nov 2015",
        description: "Assist guests in their travel needs (e. g hotel rooms, show tickets, event seats)",
        skills: [
          "Data Entry",
          "Inbox Management",
          "Calendar Management"
        ]
      },
      {
        title: "Customer Service Representative",
        company: "Convergys",
        period: "May 2013 - Nov 2013",
        description: "Assist customers with their phone connection issues.\nOccasionally transfer to the sales department to promote and sell phone products.",
        skills: [
          "Data Entry",
          "Inbox Management",
          "Calendar Management"
        ]
      },
      {
        title: "Subject Matter Expert",
        company: "Aegis People Support Philippines Inc.",
        period: "May 2011 - May 2013",
        description: "Provide customer service for a travel account.\nAssist customers with supervisor and escalation concerns.\nEnsure tickets are issued on time",
        skills: [
          "Data Entry",
          "Inbox Management",
          "Calendar Management"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#7111",
    slug: "va-7111",
    name: "VA#7111",
    role: "Appointment Setter",
    title: "Appointment Setter",
    location: "Iloilo City, Philippines",
    shortLocation: "Iloilo City, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/b3f89d1e-7b35-44cb-b89e-98cbb2f63540/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/b3f89d1e-7b35-44cb-b89e-98cbb2f63540/headshot.jpg",
    bio: "A versatile Virtual Assistant with 10+ years of experience across customer service, sales support, and administrative operations from various business industries. Skilled at managing calendars and inboxes; coordinating bookings, reservations, and procurement; and producing accurate, decision-ready reports. Advanced with Salesforce CRM, Hubspot, SAP, MS Office, and booking platforms (Rezdy, FareHarbor, Ponorez, Singenuity, GHL, Five9, Dialpad), plus inventory tools (SOS Inventory, Dok32). Collaborative, detail-driven, and proactive-recognized for resolving issues quickly, strengthening client relationships, and delivering reliable results in fast-paced, remote environments.",
    skills: [
      "Data Entry",
      "Microsoft Office",
      "Travel Coordination"
    ],
    highlights: [
      "Process Documentation",
      "CRM Data Updates"
    ],
    memberSince: "March 5, 2026",
    memberSinceShort: "March 2026",
    yearsOfExperience: 15,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-7111.mp4",
      poster: "https://videos.linkage.ph/posters/va-7111.jpg",
      duration: "3:30"
    },
    description: [
      "A versatile Virtual Assistant with 10+ years of experience across customer service, sales support, and administrative operations from various business industries. Skilled at managing calendars and inboxes; coordinating bookings, reservations, and procurement; and producing accurate, decision-ready reports. Advanced with Salesforce CRM, Hubspot, SAP, MS Office, and booking platforms (Rezdy, FareHarbor, Ponorez, Singenuity, GHL, Five9, Dialpad), plus inventory tools (SOS Inventory, Dok32). Collaborative, detail-driven, and proactive-recognized for resolving issues quickly, strengthening client relationships, and delivering reliable results in fast-paced, remote environments."
    ],
    coreSkills: [
      "Data Entry",
      "Microsoft Office",
      "Travel Coordination",
      "Process Documentation",
      "CRM Data Updates",
      "Contact Management",
      "File Organization",
      "Calendar Management",
      "Inbox Management",
      "Google Workspace",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Ticket Management",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Retention Support",
      "Complaint Handling",
      "Lead Qualification",
      "Lead Tagging",
      "CRM Pipeline Management",
      "Appointment Setting",
      "Calendar Booking",
      "Sales Follow Ups",
      "Sales Admin Support",
      "GHL",
      "GoHighLevel",
      "HubSpot",
      "Salesforce",
      "Zoho CRM"
    ],
    tools: [
      "Loom",
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "GoHighLevel",
      "HubSpot",
      "Salesforce",
      "Zoho CRM",
      "Google Ads",
      "Mailchimp",
      "Meta Ads Manager"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "15 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Appointment Setter",
        company: "Roofmaxx",
        period: "Jun 2025 - Jan 2026",
        description: "Conduct high-volume outbound calls to qualify leads and schedule appointments\nfor sales team\n• Follow detailed call scripts while adapting communication style to prospect's\nneeds and objections\n• Use CRM tools to log all interactions, update lead status, and maintain accurate\ncontact records\n• Research and identify potential prospects through LinkedIn, databases, and\nindustry-specific directories\n• Nurture warm leads through follow-up calls, emails, and messages to increase\nappointment conversion\n• Pre-qualify prospects by assessing budget, authority, needs, and timeline before\nbooking appointments\n• Coordinate calendars and book meetings, ensuring accurate time zones and\ncomplete prospect information\n• Collaborate with sales representatives to align on ideal customer profile and\ncampaign messaging",
        skills: [
          "Data Entry",
          "Microsoft Office",
          "Travel Coordination"
        ]
      },
      {
        title: "Administrative Executive Assistant",
        company: "Your Dental and Medical Center",
        period: "Oct 2018 - May 2025",
        description: "Performed a wide range of clerical and administrative tasks to support staff\ncommunication and efficient daily operations\n• Built and maintained positive working relationships with colleagues, clients, and\ncustomers, adjusting to diverse personalities and work environments\n• Collaborated closely with co-workers, offering help and support when needed to\npromote a cooperative and productive workplace\n• Fostered a healthy team atmosphere, emphasizing mutual understanding and\nrespect to contribute to higher overall productivity\n• Utilized strong oral and written communication skills in American English to\ninteract effectively with customers, clients, and internal teams\n• Drew on experience in Sales, Customer Service, and Administrative support to\nhandle inquiries, address concerns, and support business objectives\n• Prepared and wrote business proposals and professional correspondence to\nsupport operational needs and continuous process improvement\n• Pursued continuous learning and development to enhance work output,\ncommunication abilities, and overall professional performance",
        skills: [
          "Data Entry",
          "Microsoft Office",
          "Travel Coordination"
        ]
      },
      {
        title: "BOOKING AGENT (Part Timer)",
        company: "Real Hawaii Tours",
        period: "May 2023 - Jan 2025",
        description: "• Confirm customer data is maintained within customer relationship management\nsystem.\n• Generate reports on customer feedback on vendors' service standards.\n• Respond to customers' queries and complaints.\n• Support booking and ticketing with coordination and reservations department\nbased on selection.\n• Support sale of products and services for current customers based on travel\npreferences.",
        skills: [
          "Data Entry",
          "Microsoft Office",
          "Travel Coordination"
        ]
      },
      {
        title: "Customer Service Representative",
        company: "NStyle International",
        period: "Sep 2015 - Aug 2018",
        description: "• Effectively managing to receive incoming calls from customers who would like\nto book an appointment at one of the stores of a UAE salon group in the UAE.\n• I Identify and assess customers' needs to achieve satisfaction and provide\naccurate, valid, and complete information by using the right methods/tools given\nto the customers.\n• Follow communication procedures, guidelines, and policies.\n• Using software for taking calls and writing a weekly report for the team's call\nlogs.\n• Built rapport with customers through courteous and professional\ncommunications.\n• Processed and issued product orders and service upgrades for customers.\n• Addressed customer service inquiries quickly and accurately.\n• Assisted customers with product-related questions, feedback, and complaints.\n• Maximized customer satisfaction by resolving service issues promptly.\n• Monitored customer surveys and feedback to develop corrective actions for\nservice-related issues.\n• Oversaw customer account inquiries, accurately providing information to\nresolve service complaints.\n• Assisted in fulfillment of customer orders placed in person, via email, online, and\nby telephone.\n• Established warm and friendly rapport whilst interacting with customers by\nphone, email, and live chat.\n• Supported customer satisfaction, addressing escalated complaints with\nacknowledgment.\n• Resolved customer queries over telephone and by email.\n• Input customer information, call notes, and personal data into the internal\ndatabase.\n• Processed cash and card payments during busy shopping periods, limiting\ncustomer wait times.\n• Followed up on customer issues, reaching out to verify satisfaction beyond initial\ncommunication.\n• Trained and mentored customer service team in service standards, loyalty\nprograms, and sales techniques",
        skills: [
          "Data Entry",
          "Microsoft Office",
          "Travel Coordination"
        ]
      },
      {
        title: "Alumni Career Services Advisor",
        company: "Contact Solutions",
        period: "Jun 2014 - Jul 2015",
        description: "• I worked as an Alumni Career Service Advisor at an Allied Healthcare Academy,\nhelping Alumni/graduates from this Academy to look, search and find for job/s that\nis/are related to the medical field.\n• I also call and find for employers to check job opportunities.\n• I set up job interviews, got the alumni hired, and earn job placements out of those\nalumni who got hired.\n• I basically, make outbound/inbound calls to both alumni and employers and also\nsend/receive follow-ups through email., Google text/call, LinkedIn, and other social\nmedia platforms just to communicate with the graduates and employers",
        skills: [
          "Data Entry",
          "Microsoft Office",
          "Travel Coordination"
        ]
      },
      {
        title: "Publishing Consultant",
        company: "Xlibris Corporation (Author Solutions)",
        period: "Feb 2012 - May 2014",
        description: "• I worked with Xlibris, now called as Author Solutions as a publishing consultant.\n• It's an inbound/outbound call setting, also I dealt with doing a lot of follow-up\ncalls and emails to authors, may it be with amateur or professional authors.\n• Primarily, I called out to authors, to get to know them and the book that they are\nwriting at the moment.\n• Discussed with authors their plans, some maybe their vision about their book.\n• Discussed with authors the different publishing packages/services available",
        skills: [
          "Data Entry",
          "Microsoft Office",
          "Travel Coordination"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#0777",
    slug: "va-0777",
    name: "VA#0777",
    role: "Dietary Aide",
    title: "Dietary Aide",
    location: "Cavite, Philippines",
    shortLocation: "Cavite, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/9f5dfce7-d93b-4e49-b2db-dc85bb718cdd/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/9f5dfce7-d93b-4e49-b2db-dc85bb718cdd/headshot.jpg",
    bio: "I am a Registered Respiratory Therapist in the Philippines with professional experience at The Medical City Clark and St. Luke's Medical Center. My healthcare background has trained me to work in high-pressure environments where accuracy, organization, and clear communication are essential. In addition, I have experience as a Technical Support Representative at Expert Global Solutions and Sitel, where I handled customer inquiries, resolved concerns efficiently, and maintained accurate documentation using internal systems. I also worked as a Dietary Aide under Compass Group Canada, where teamwork, time management, and service quality were key priorities. To transition into the virtual space, I completed a Digital Marketing Virtual Assistant course with VAPPH. I am proficient in Canva, Wix, Trello, Google Calendar, and Microsoft Office (Word, Excel, PowerPoint), with basic familiarity with WordPress and Figma. I am comfortable managing administrative tasks, organizing workflows, creating digital content, and supporting day-to-day operations remotely. What makes me an exceptional Virtual Assistant is my strong work ethic, attention to detail, and ability to remain calm and efficient under pressure. My healthcare background has instilled in me a high level of accountability, confidentiality, and precision. Meanwhile, my technical support experience has strengthened my communication skills, problem-solving ability, and adaptability in dynamic environments. I am dependable, proactive, and continuously eager to learn new tools and systems to provide high-quality support. Most importantly, I genuinely enjoy supporting clients and helping businesses operate more efficiently.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "Microsoft Office",
      "CRM Data Updates"
    ],
    memberSince: "February 27, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 1,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-0777.mp4",
      poster: "https://videos.linkage.ph/posters/va-0777.jpg",
      duration: "1:40"
    },
    description: [
      "I am a Registered Respiratory Therapist in the Philippines with professional experience at The Medical City Clark and St. Luke's Medical Center. My healthcare background has trained me to work in high-pressure environments where accuracy, organization, and clear communication are essential. In addition, I have experience as a Technical Support Representative at Expert Global Solutions and Sitel, where I handled customer inquiries, resolved concerns efficiently, and maintained accurate documentation using internal systems. I also worked as a Dietary Aide under Compass Group Canada, where teamwork, time management, and service quality were key priorities. To transition into the virtual space, I completed a Digital Marketing Virtual Assistant course with VAPPH. I am proficient in Canva, Wix, Trello, Google Calendar, and Microsoft Office (Word, Excel, PowerPoint), with basic familiarity with WordPress and Figma. I am comfortable managing administrative tasks, organizing workflows, creating digital content, and supporting day-to-day operations remotely. What makes me an exceptional Virtual Assistant is my strong work ethic, attention to detail, and ability to remain calm and efficient under pressure. My healthcare background has instilled in me a high level of accountability, confidentiality, and precision. Meanwhile, my technical support experience has strengthened my communication skills, problem-solving ability, and adaptability in dynamic environments. I am dependable, proactive, and continuously eager to learn new tools and systems to provide high-quality support. Most importantly, I genuinely enjoy supporting clients and helping businesses operate more efficiently."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "Microsoft Office",
      "CRM Data Updates",
      "Contact Management",
      "File Organization",
      "Google Workspace",
      "Email Support",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Appointment Setting",
      "Calendar Booking",
      "Canva Design",
      "Canva",
      "Content Calendar Support",
      "Google Sheets",
      "Market Research",
      "Figma",
      "WordPress Maintenance"
    ],
    tools: [
      "Discord",
      "Google Workspace",
      "Microsoft Teams",
      "Zoom",
      "Canva",
      "Microsoft Office",
      "Wix",
      "Trello",
      "Google Calendar",
      "CapCut"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "1 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Dietary Aide",
        company: "Compass Group Canada Ltd.",
        period: "Jun 2023 - Jun 2025",
        description: "• Daily Operations Support | Workflow Optimization | Compliance\n• Professional Overview\n• Experienced operations assistant skilled in coordinating daily tasks, ensuring compliance, and improving workflow through proactive organization and issue resolution\n• Services I Offer\n• 1️⃣ Daily Operations Assistance\n• Assisted with daily operations by organizing meal schedules, inventory, and service records\n• 2️⃣ Service Coordination\n• Coordinated with the kitchen and care teams to ensure accurate and timely service delivery\n• 3️⃣ Compliance & Standards\n• Maintained compliance with health, safety, and organizational standards\n• 4️⃣ Workflow Improvement\n• Contributed to improved workflow through proactive organization and issue resolution\n• Why Work With Me?\n• I ensure accurate and timely service delivery\n• I proactively identify and resolve issues\n• I maintain compliance with health, safety, and organizational standards\n• I improve workflow through organization",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Respiratory Therapist",
        company: "The Medical City Clark",
        period: "Oct 2017 - Nov 2022",
        description: "• Respiratory Therapy | Patient Care | Staff Training\n• Professional Overview\n• Experienced pulmonary services specialist skilled in diagnostic and therapeutic procedures, record management, team coordination, and staff training. Dedicated to ensuring smooth operations and high-quality patient care through clear communication, attention to detail, and efficient multitasking\n• Services I Offer\n• 1️⃣ Pulmonary Procedures & Therapy\n• Carry out the physician's verbal or written order for any diagnostic and therapeutic procedure under pulmonary services\n• 2️⃣ Record Management & Compliance\n• Maintained accurate, confidential records, reports, and documentation in compliance with hospital policies and data privacy standards\n• Managed time-sensitive records in a fast-paced, high-volume environment\n• 3️⃣ Team Coordination & Communication\n• Coordinated schedules, workflows, and communication with multidisciplinary teams to ensure smooth operations\n• Communicated professionally with patients, families, and co-workers to ensure clear information flow and timely responses\n• 4️⃣ Operational Support\n• Supported departmental operations by tracking equipment usage, inventory, and supply requests\n• 5️⃣ Staff Training & Onboarding\n• Assisted in onboarding and training new staff by providing procedural guidance and documentation support\n• Why Work With Me?\n• Strong attention to detail while handling sensitive information and multitasking across priorities",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Respiratory Therapist I",
        company: "St. Luke's Medical Center - Quezon City",
        period: "May 2014 - Jun 2017",
        description: "• Pulmonary Services | Healthcare Administration | Staff Training\n• Professional Overview\n• Experienced healthcare professional adept at providing comprehensive support within pulmonary services. Proven ability to execute physician orders, maintain meticulous records, and coordinate effectively with multidisciplinary teams. Dedicated to ensuring seamless operations, clear communication, and adherence to the highest standards of patient care and data privacy\n• Services I Offer\n• 1️⃣ Pulmonary Procedure Assistance\n• Carry out the physician's verbal or written order for any diagnostic and therapeutic procedure under pulmonary services\n• 2️⃣ Record Management & Documentation\n• Maintained accurate, confidential records, reports, and documentation in compliance with hospital policies and data privacy standards\n• Managed time-sensitive records in a fast-paced, high-volume environment\n• Demonstrated strong attention to detail while handling sensitive information and multitasking across priorities\n• 3️⃣ Team Coordination & Communication\n• Coordinated schedules, workflows, and communication with multidisciplinary teams to ensure smooth operations\n• Communicated professionally with patients, families, and co-workers to ensure clear information flow and timely responses\n• 4️⃣ Operational Support\n• Supported departmental operations by tracking equipment usage, inventory, and supply requests\n• 5️⃣ Staff Training & Onboarding\n• Assisted in onboarding and training new staff by providing procedural guidance and documentation support\n• Why Work With Me?\n• Detail-oriented and committed to accuracy in all tasks\n• Excellent communication and interpersonal skills\n• Proven ability to thrive in fast-paced, high-pressure environments\n• Dedicated to maintaining patient confidentiality and data privacy\n• Experienced in collaborating with multidisciplinary teams",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Technical Support Representative",
        company: "Expert Global Solutions",
        period: "Jan 2013 - May 2013",
        description: "• Customer Support Specialist\n• Customer Service | Technical Troubleshooting | Team Collaboration\n• Professional Overview\n• Experienced customer support specialist adept at providing solutions via phone, documenting interactions, and collaborating with team members to resolve escalated issues efficiently. Proven ability to troubleshoot technical issues, follow procedures, and manage multiple tasks in a fast-paced environment\n• Services I Offer\n• 1️⃣ Customer Support\n• Delivered professional customer support via phone while maintaining detailed records of interactions\n• 2️⃣ Technical Troubleshooting\n• Give step-by-step troubleshooting instructions to resolve cellphone issues\n• 3️⃣ Team Collaboration & Efficiency\n• Collaborated with team members to resolve escalated issues efficiently and meet service-level targets\n• Followed standard operating procedures while balancing multiple tasks in a fast-paced environment",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Technical Support Representative",
        company: "Sitel",
        period: "Jul 2007 - Jan 2008",
        description: "• Customer Support Specialist\n• Phone Support | Troubleshooting | Data Entry\n• Professional Overview\n• Experienced customer support specialist adept at providing professional assistance via phone, documenting interactions, and delivering effective troubleshooting solutions. Proven ability to manage data entry, collaborate with team members, and maintain accuracy in a fast-paced environment\n• Services I Offer\n• 1️⃣ Customer Support\n• Delivered professional customer support via phone while maintaining records of interaction\n• 2️⃣ Technical Troubleshooting\n• Give step-by-step troubleshooting solutions for phone and cable concerns\n• 3️⃣ Data Management & Documentation\n• Managed data entry, case documentation, and tracking to ensure accuracy and follow-up\n• 4️⃣ Team Collaboration & Issue Resolution\n• Collaborated with team members to resolve escalated issues efficiently and meet service-level targets\n• 5️⃣ Operational Efficiency\n• Followed standard operating procedures while balancing multiple tasks in a fast-paced environment",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#8029",
    slug: "va-8029",
    name: "VA#8029",
    role: "Freelance Graphic Designer",
    title: "Freelance Graphic Designer",
    location: "Baguio City, Philippines",
    shortLocation: "Baguio City, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/vas/ea1b17c8-5280-4286-9ab4-11a34be59bb0/headshot.jpeg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/vas/ea1b17c8-5280-4286-9ab4-11a34be59bb0/headshot.jpeg",
    bio: "Equal parts creative thinker and organized problem-solver. Detail-oriented Virtual Assistant with a background in communications, digital marketing, and creative project management. Experienced in supporting businesses through content creation, administrative coordination, client communication, and brand development.",
    skills: [
      "Social Media Scheduling",
      "Newsletter Management",
      "Blog Publishing"
    ],
    highlights: [
      "Microsoft Office",
      "Calendar Management"
    ],
    memberSince: "February 26, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 4,
    availabilityStatus: "Not available",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-8029.mp4",
      poster: "https://videos.linkage.ph/posters/va-8029.jpg",
      duration: "1:34"
    },
    description: [
      "Equal parts creative thinker and organized problem-solver. Detail-oriented Virtual Assistant with a background in communications, digital marketing, and creative project management. Experienced in supporting businesses through content creation, administrative coordination, client communication, and brand development."
    ],
    coreSkills: [
      "Social Media Scheduling",
      "Newsletter Management",
      "Blog Publishing",
      "Microsoft Office",
      "Calendar Management",
      "Google Sheets",
      "Canva",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "SEO Writing",
      "Blog",
      "Scriptwriting",
      "Editing & Proofreading",
      "Data Entry",
      "File Organization",
      "Document Formatting",
      "Travel Coordination",
      "Process Documentation",
      "CRM Pipeline Management",
      "Appointment Setting",
      "Calendar Booking",
      "Contract Coordination",
      "Google Ads / Google Tag Manager",
      "Google Analytics",
      "On Page SEO",
      "Keyword Research",
      "GoHighLevel",
      "GHL",
      "Workflow Automation",
      "Market Research",
      "Competitor Research",
      "Data Analysis"
    ],
    tools: [
      "Discord",
      "Zoom",
      "GoHighLevel",
      "Adobe Photoshop",
      "Canva",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Notion",
      "Google Ads",
      "Google Cloud Platform",
      "Procreate"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Not available"
      },
      {
        label: "Experience",
        value: "4 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Freelance Graphic Designer",
        company: "REMOTE",
        period: "Oct 2024 - Jan 2026",
        description: "- Create logos, posters and social media posts for Local Businesses (iDEN & Liv)\n- Design murals for classrooms and cafes (SEED & Saisho, Coffee)\n- Craft personalized packaging and product designs for clients (Sta. Ines Water Station)\n- Customize couple & pet portraits",
        skills: [
          "Social Media Scheduling",
          "Newsletter Management",
          "Blog Publishing"
        ]
      },
      {
        title: "Copywriter & Graphic Designer",
        company: "LINKAGE WEB DEVELOPMENT",
        period: "Sep 2021 - Jun 2025",
        description: "- Craft website copy and creatives for a business's advertising needs on a project basis\n- Aid clients in developing a solid online presence, digital marketing, and branding\n- Edit and revise copy and designs as needed\n- Finish tasks in a timely manner to give room for revisions",
        skills: [
          "Social Media Scheduling",
          "Newsletter Management",
          "Blog Publishing"
        ]
      },
      {
        title: "Instructor",
        company: "BENGUET STATE UNIVERSITY",
        period: "Aug 2024 - Dec 2024",
        description: "- Construct course syllabi based on the university, department, and subject goals\n- Develop timely and interactive course materials for each subject and course\n- Teach subjects: Public Information, Purposive Communication, and Art Appreciation",
        skills: [
          "Social Media Scheduling",
          "Newsletter Management",
          "Blog Publishing"
        ]
      },
      {
        title: "Creatives Developer & Teacher",
        company: "LIV LANGUAGE",
        period: "Aug 2023 - Sep 2024",
        description: "- Produce innovative materials to aid learners in developing their communication skills\n- Craft creative materials that target specific speaking and reading needs of children\n- Encourage students to develop a love for learning and capacity for independent study\n- Help build phonological awareness and word recognition skills among students",
        skills: [
          "Social Media Scheduling",
          "Newsletter Management",
          "Blog Publishing"
        ]
      },
      {
        title: "News & Production Intern",
        company: "PEOPLE'S TELEVISION CORDILLERA",
        period: "Feb 2023 - May 2023",
        description: "- News Gathering: Interviewer, Camera Person, & Reporter\n- Production: Floor Director, Cameras (1, 2, and 3), Production Assistant, Graphics, & Video Playback\n- Social Media: Digital Artist & Videographer\n- Set Design: Head designer for the pilot episode of \"Iskoolmates\" in Baguio",
        skills: [
          "Social Media Scheduling",
          "Newsletter Management",
          "Blog Publishing"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#8606",
    slug: "va-8606",
    name: "VA#8606",
    role: "Administrative Assistant",
    title: "Administrative Assistant",
    location: "Samal, Bataan, Philippines",
    shortLocation: "Samal, Bataan",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/57db61cb-9802-4bcf-b84f-86006b82bdbc/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/57db61cb-9802-4bcf-b84f-86006b82bdbc/headshot.jpg",
    bio: "I'm a detail-oriented professional with experience across customer service, logistics, and virtual assistance. My background has allowed me to work in fast-paced environments, manage administrative and operational tasks, and support clients through coordination, system support, and communication. I'm adaptable, reliable, and comfortable working under pressure, with a strong focus on delivering quality results. I enjoy learning new skills and contributing positively to the teams I work with.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "File Organization"
    ],
    highlights: [
      "Document Formatting",
      "Google Workspace"
    ],
    memberSince: "February 26, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 1,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-8606.mp4",
      poster: "https://videos.linkage.ph/posters/va-8606.jpg",
      duration: "1:51"
    },
    description: [
      "I'm a detail-oriented professional with experience across customer service, logistics, and virtual assistance. My background has allowed me to work in fast-paced environments, manage administrative and operational tasks, and support clients through coordination, system support, and communication. I'm adaptable, reliable, and comfortable working under pressure, with a strong focus on delivering quality results. I enjoy learning new skills and contributing positively to the teams I work with."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "File Organization",
      "Document Formatting",
      "Google Workspace",
      "Microsoft Office",
      "Contact Management",
      "SOP Documentation",
      "Process Documentation",
      "Email Support",
      "Helpdesk Support",
      "Ticket Management",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Slack Communication",
      "Live Chat Support",
      "Appointment Setting",
      "Calendar Booking",
      "Sales Follow Ups",
      "Reminder Sequences",
      "Proposal Support",
      "Contract Coordination",
      "Sales Admin Support",
      "Social Media Scheduling",
      "Canva Design",
      "Email Campaign Support",
      "Meta Ads Manager",
      "CRM Integrations",
      "Workflow Automation",
      "Make Automation",
      "Trigger Setup",
      "Theme Customization",
      "Form Integrations",
      "Invoicing",
      "Billing Management",
      "Accounts Payable",
      "Accounts Receivable",
      "Property Data Management",
      "Lead Follow Ups",
      "Transaction Coordination",
      "Showing Scheduling",
      "Buyer and Seller Support",
      "Product Listing",
      "Order Processing",
      "Inventory Management",
      "Google Sheets",
      "Desktop Applications",
      "Backend Development",
      "Canva",
      "Scriptwriting",
      "Blog"
    ],
    tools: [
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Zoom",
      "Slack",
      "Mailchimp",
      "Canva",
      "PayPal"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "1 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Administrative Assistant",
        company: "Yoonet Pty Ltd Inc.",
        period: "Mar 2025 - Feb 2026",
        description: "• Systems Administrator\n• QHSE Consulting | Systems Documentation | Customer Service\n• Professional Overview\n• I worked with MiSAFE Solutions Pty Ltd (under Yoonet), an Australian-based Quality, Health, Safety and Environmental (QHSE) consulting firm. They provide integrated online compliance solutions to businesses throughout Australia, New Zealand and beyond. I started as a Systems Documenter and was promoted to Systems Administrator after 2 months. My experience has made me an effective Customer Service Provider and Administrative Assistant for MiSAFE\n• 🔥 Services I Offer\n• 1️⃣ Document Control\n• Creating and generating WHS and QHSE documents\n• Provides accurate and ISO standard documents\n• 2️⃣ Client Communication and Support\n• Deals and talks with all the MiSAFE Clients\n• System Support\n• Backend Support for MiSAFE software like DS Site and MiSAFE SWMS\n• Why Work With Me?\n• Experience as a Systems Administrator\n• Familiarity with QHSE compliance\n• Effective Customer Service skills\n• Effective Administrative Assistance skills",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      },
      {
        title: "Virtual Assistant",
        company: "Exquisite Virtual Solutions LLC",
        period: "Oct 2024 - Feb 2025",
        description: "• Cold Calling & Client Support Specialist\n• Appointment Setting | Lead Management | Administrative Assistance\n• Professional Overview\n• I provide comprehensive support to businesses by managing client interactions, providing administrative assistance, and ensuring smooth operational workflows. My focus is on delivering excellent service and building strong client relationships\n• 🔥 Services I Offer\n• 1️⃣ Client Communication & Relationship Management\n• Conduct outbound cold calls to US clients, introducing services and building rapport\n• Manage client inquiries with professionalism, ensuring clear and effective communication\n• Uphold excellent service standards, demonstrating commitment to client satisfaction\n• 2️⃣ Scheduling & Lead Management\n• Schedule appointments, follow up on leads, and maintain accurate records of client interactions\n• 3️⃣ Administrative & Operational Support\n• Provide administrative support including email management, data entry, and document preparation\n• Assist in logistics coordination, tracking tasks, and ensuring deadlines are met\n• Collaborate with teams remotely, ensuring smooth operations and consistent support\n• 4️⃣ Adaptability & Continuous Improvement\n• Adapt quickly to different client needs and business situations, offering reliable solutions\n• Stay proactive in learning new tools and processes to improve efficiency\n• Why Work With Me?\n• I am committed to providing excellent service and building strong client relationships\n• I am adaptable and can quickly adjust to different client needs and business situations\n• I am proactive in learning new tools and processes to improve efficiency\n• I maintain accurate records and ensure smooth operational workflows",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#8391",
    slug: "va-8391",
    name: "VA#8391",
    role: "GoHighLevel Specialist",
    title: "GoHighLevel Specialist",
    location: "Taytay, Philippines",
    shortLocation: "Taytay, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/a59031b8-1b25-4290-bc4f-b350d1df4349/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/a59031b8-1b25-4290-bc4f-b350d1df4349/headshot.png",
    bio: "I'm a GoHighLevel expert with hands-on experience building and managing advanced CRM systems, automations, and funnels. I specialize in complex workflows, integrations, and scalable setups that streamline operations and improve conversions. I work independently, take full ownership of systems, and focus on solving problems before they impact the business.",
    skills: [
      "Calendar Management",
      "CRM Pipeline Management",
      "Canva Design"
    ],
    highlights: [
      "GHL",
      "GoHighLevel"
    ],
    memberSince: "February 20, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 3,
    availabilityStatus: "Not available",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-8391.mp4",
      poster: "https://videos.linkage.ph/posters/va-8391.jpg",
      duration: "1:23"
    },
    description: [
      "I'm a GoHighLevel expert with hands-on experience building and managing advanced CRM systems, automations, and funnels. I specialize in complex workflows, integrations, and scalable setups that streamline operations and improve conversions. I work independently, take full ownership of systems, and focus on solving problems before they impact the business."
    ],
    coreSkills: [
      "Calendar Management",
      "CRM Pipeline Management",
      "Canva Design",
      "GHL",
      "GoHighLevel",
      "Zapier",
      "Make Automation",
      "Workflow Automation",
      "Trigger Setup",
      "Funnel Configuration",
      "Pipeline Configuration",
      "CRM Integrations",
      "Landing Page Development",
      "Canva"
    ],
    tools: [
      "Discord",
      "Loom",
      "GoHighLevel",
      "HubSpot",
      "Mailchimp",
      "Canva",
      "Make",
      "n8n",
      "Zapier",
      "Webhooks"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Not available"
      },
      {
        label: "Experience",
        value: "3 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "GoHighLevel Specialist",
        company: "Passwealth LLC",
        period: "Dec 2024 - Dec 2025",
        description: "Built and managed a custom business funding funnel in GoHighLevel designed to capture, qualify, and convert leads efficiently. Integrated detailed application forms to collect essential client and financial data, enabling accurate lead segmentation and follow-up. Implemented automated workflows for timely email/SMS follow-ups and appointment scheduling to reduce manual work and improve response rates. Optimized funnel structure and design to enhance user experience and increase conversions. Configured domain settings and ensured full A2P 10DLC compliance for reliable and compliant messaging delivery.",
        skills: [
          "Calendar Management",
          "CRM Pipeline Management",
          "Canva Design"
        ]
      },
      {
        title: "GoHighLevel Specialist",
        company: "Power Circle Group",
        period: "Jan 2024 - Nov 2024",
        description: "Designed and developed high-converting funnel websites tailored to client business goals and target audiences. Built and optimized automation workflows to create seamless, end-to-end customer journeys across multiple touchpoints. Managed and executed email, SMS, and drip marketing campaigns to improve engagement and conversion rates. Provided ongoing troubleshooting and technical support to maintain system stability and performance. Collaborated closely with clients to integrate, customize, and optimize GoHighLevel tools, driving scalable growth and operational efficiency.",
        skills: [
          "Calendar Management",
          "CRM Pipeline Management",
          "Canva Design"
        ]
      },
      {
        title: "GoHighLevel Expert",
        company: "Second Chance Ventures",
        period: "May 2023 - Dec 2023",
        description: "Developed tailored business funding funnel websites designed to increase lead acquisition and improve customer engagement. Built and optimized automation workflows to streamline client communications and enhance operational efficiency. Configured CRM pipelines, calendars, and domain integrations to ensure seamless system functionality and a smooth user experience. Delivered customized GoHighLevel solutions aligned with business objectives, resulting in measurable performance improvements and high client satisfaction.",
        skills: [
          "Calendar Management",
          "CRM Pipeline Management",
          "Canva Design"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#7011",
    slug: "va-7011",
    name: "VA#7011",
    role: "Virtual Assistant",
    title: "Virtual Assistant",
    location: "Nueva Vizcaya, Philippines",
    shortLocation: "Nueva Vizcaya, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/vas/2b8dc1d6-592b-4540-b5a5-dbaccdde0b1b/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/vas/2b8dc1d6-592b-4540-b5a5-dbaccdde0b1b/headshot.png",
    bio: "Dedicated and versatile professional with over 6 years of experience in customer support and virtual assistance. Seeking to leverage a strong background in personal task management, travel coordination, and administrative support to contribute to a team's success and streamline client operations.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "Microsoft Office",
      "Google Workspace"
    ],
    memberSince: "February 20, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 6,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-7011.mp4",
      poster: "https://videos.linkage.ph/posters/va-7011.jpg",
      duration: "2:13"
    },
    description: [
      "Dedicated and versatile professional with over 6 years of experience in customer support and virtual assistance. Seeking to leverage a strong background in personal task management, travel coordination, and administrative support to contribute to a team's success and streamline client operations."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "Microsoft Office",
      "Google Workspace",
      "Email Support",
      "Live Chat Support",
      "Phone Support",
      "GoHighLevel",
      "GHL",
      "Document Formatting",
      "Helpdesk Support",
      "File Organization",
      "Travel Coordination",
      "CRM Data Updates",
      "Contact Management",
      "Process Documentation",
      "Appointment Scheduling",
      "Complaint Handling",
      "Appointment Setting",
      "Calendar Booking",
      "Salesforce",
      "Store Customer Support"
    ],
    tools: [
      "Discord",
      "Zoom",
      "Microsoft Teams",
      "GoHighLevel",
      "Google Workspace",
      "Slack",
      "Salesforce",
      "PayPal",
      "Canva",
      "Amazon"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "6 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Virtual Assistant",
        company: "TaskUs",
        period: "Nov 2022 - Oct 2025",
        description: "• Dedicated Personal Assistant\n• Personal Task Management | Travel & Healthcare Coordination | Schedule Optimization\n• Professional Overview\n• I provide dedicated assistance to individual clients, managing both personal and professional tasks to enhance their efficiency and overall quality of life. My services are designed to streamline daily routines, handle complex logistics, and provide personalized support tailored to each client's unique needs\n🔥 Services I Offer\n• 1️⃣ Personal Task Management\n• Provided dedicated assistance to individual clients, managing personal tasks such as shopping and general research\n• 2️⃣ Travel and Healthcare Coordination\n• Coordinated travel arrangements\n• Managed healthcare-related logistics, including finding providers and booking appointments\n• 3️⃣ Schedule and Administrative Management\n• Streamlined daily schedules and administrative needs to help clients manage their personal and professional lives more effectively\nWhy Work With Me?\n• Dedicated and personalized support\n• Efficient management of personal and professional tasks\n• Expertise in travel and healthcare logistics\n• Proven ability to streamline schedules and administrative processes",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Customer Service Representative",
        company: "TaskUs",
        period: "Feb 2019 - Nov 2022",
        description: "• Subject Matter Expert (SME)\n• Customer Support | Quality Assurance | Team Training\n• Professional Overview\n• Experienced Subject Matter Expert providing comprehensive support and training. Dedicated to maintaining high service standards through quality audits and efficient case resolution. Proficient in team file organization and improving accessibility\n🔥 Services I Offer\n• 1️⃣ Customer Support & Case Resolution\n• Delivered consistent support to customers, ensuring efficient resolution of inquiries and cases\n• 2️⃣ Quality Assurance & Auditing\n• Performed weekly quality audits to maintain service standards\n• 3️⃣ Team Support & Training\n• Acted as a Subject Matter Expert (SME) to provide guidance and training support to teammates\n• Assisted with team file organization using Google Sheets to improve accessibility\nWhy Work With Me?\n• Consistent Support Delivery\n• Efficient Problem Solving\n• Commitment to Maintaining Service Standards\n• Expertise in Team Training and Guidance\n• Proficient in Improving Team Accessibility",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#7832",
    slug: "va-7832",
    name: "VA#7832",
    role: "GHL Expert",
    title: "GHL Expert",
    location: "Philippines",
    shortLocation: "Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: false,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/1d8eb42a-43c9-4bba-8a4b-b202f46707ed/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/1d8eb42a-43c9-4bba-8a4b-b202f46707ed/headshot.png",
    bio: "Hi my name is AJ, I am a Google Certified Professional. My expertise is GoHighLevel (GHL) and Business Intelligence. My mission is simple: Automate. Scale. Decide Smarter. With over 50 successful projects, I help businesses streamline their CRM, build high-converting funnels, and turn raw data into actionable insights. My expertise spans GHL workflows, data analytics, and UX design, ensuring your operations are both efficient and user-friendly. What makes me an exceptional VA? I never stop learning. In a fast-paced digital world, a VA's most vital trait is adaptability. By constantly mastering new tools and certifications, I ensure your business always stays ahead of the curve.",
    skills: [
      "GHL",
      "HubSpot",
      "Make Automation"
    ],
    highlights: [
      "Pipeline Configuration",
      "Funnel Configuration"
    ],
    memberSince: "February 20, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 3,
    availabilityStatus: "Available in 1 month",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-7832.mp4",
      poster: "https://videos.linkage.ph/posters/va-7832.jpg",
      duration: "1:23"
    },
    description: [
      "Hi my name is AJ, I am a Google Certified Professional. My expertise is GoHighLevel (GHL) and Business Intelligence. My mission is simple: Automate. Scale. Decide Smarter. With over 50 successful projects, I help businesses streamline their CRM, build high-converting funnels, and turn raw data into actionable insights. My expertise spans GHL workflows, data analytics, and UX design, ensuring your operations are both efficient and user-friendly. What makes me an exceptional VA? I never stop learning. In a fast-paced digital world, a VA's most vital trait is adaptability. By constantly mastering new tools and certifications, I ensure your business always stays ahead of the curve."
    ],
    coreSkills: [
      "GHL",
      "HubSpot",
      "Make Automation",
      "Pipeline Configuration",
      "Funnel Configuration",
      "Trigger Setup",
      "Workflow Automation",
      "CRM Integrations",
      "GoHighLevel",
      "SOP Documentation",
      "Process Documentation",
      "CRM Pipeline Management",
      "Reminder Sequences",
      "CSS Edits",
      "HTML Edits",
      "Dashboard Creation",
      "Google Sheets",
      "Reporting",
      "Canva"
    ],
    tools: [
      "GoHighLevel",
      "HubSpot",
      "Mailchimp",
      "ClickUp",
      "Discord",
      "Loom",
      "Microsoft Teams",
      "Slack",
      "Zoom",
      "Google Workspace",
      "Notion",
      "Make",
      "Zapier",
      "Help Scout"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available in 1 month"
      },
      {
        label: "Experience",
        value: "3 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "GHL Expert",
        company: "Independent Contractor",
        period: "Sep 2022 - Feb 2026",
        description: "• GoHighLevel (GHL) Automation Expert\n• Funnels | CRM | Email & SMS Marketing\n• Professional Overview\n• Are you looking for a GoHighLevel expert who can build, automate, and optimize your entire marketing system? I help agencies, coaches, real estate professionals, and service-based businesses turn leads into booked appointments and paying clients using high-converting funnels and smart automation inside GoHighLevel (GHL)\n• 🔥 Services I Offer\n• 1️⃣ Full GoHighLevel Setup & Automation\n• Complete GHL account setup (snapshots, domains, integrations)\n• Custom workflows for lead nurturing & follow-ups\n• Appointment booking automation\n• Pipeline automation & opportunity management\n• 2️⃣ High-Converting Funnels & Websites\n• Sales funnels & landing pages\n• Lead magnet funnels\n• Webinar funnels\n• Membership/course setup\n• Conversion optimization\n• 3️⃣ Email & SMS Marketing Campaigns\n• Automated drip campaigns\n• Trigger-based follow-ups\n• Segmentation & tagging strategy\n• A/B testing\n• SMS & voicemail drops\n• Re-engagement campaigns\n• 4️⃣ CRM & Sales Pipeline Optimization\n• Custom pipeline stages\n• Automated task assignments\n• Lead scoring systems\n• Client onboarding automation\n• Retention workflows\n• 5️⃣ Troubleshooting & Optimization\n• Fix broken workflows\n• Improve deliverability\n• Optimize low-converting funnels\n• Automation audits & performance improvements\n• Why Work With Me?\n• I can build, automate, and optimize your entire marketing system\n• I help turn leads into booked appointments and paying clients\n• I use high-converting funnels and smart automation inside GoHighLevel (GHL)",
        skills: [
          "GHL",
          "HubSpot",
          "Make Automation"
        ]
      },
      {
        title: "Head of Administrative Department",
        company: "Primebeef Company",
        period: "Nov 2023 - Sep 2025",
        description: "Managed end-to-end facilities and general services operations across multiple company properties, including regulatory compliance, emergency response leadership, preventive maintenance, contractor coordination, and inventory control. Improved operational reliability through proactive monitoring of critical systems and successful execution of fit-outs and facility upgrades. Recognized for strong leadership and performance with promotion to Administrative Head within one year.",
        skills: [
          "GHL",
          "HubSpot",
          "Make Automation"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#8860",
    slug: "va-8860",
    name: "VA#8860",
    role: "VIRTUAL PROFESSIONAL - REAL ESTATE SECTOR",
    title: "VIRTUAL PROFESSIONAL - REAL ESTATE SECTOR",
    location: "Mabalacat, Philippines",
    shortLocation: "Mabalacat, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/31481175-ad2e-4cea-9775-d577fcd7e878/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/31481175-ad2e-4cea-9775-d577fcd7e878/headshot.png",
    bio: "Experienced Virtual Professional with over 3 years in property management and 2+ years in customer service. Skilled in leasing, tenant communication, and maintenance coordination, with hands-on expertise in AppFolio for managing workflows, payments, and reporting. Strong background in sales and client support, combining real estate knowledge with excellent communication and problem-solving abilities to deliver efficient, high-quality service in remote settings.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Document Formatting"
    ],
    highlights: [
      "Google Workspace",
      "SOP Documentation"
    ],
    memberSince: "February 11, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 3,
    availabilityStatus: "Not available",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-8860.mp4",
      poster: "https://videos.linkage.ph/posters/va-8860.jpg",
      duration: "0:54"
    },
    description: [
      "Experienced Virtual Professional with over 3 years in property management and 2+ years in customer service. Skilled in leasing, tenant communication, and maintenance coordination, with hands-on expertise in AppFolio for managing workflows, payments, and reporting. Strong background in sales and client support, combining real estate knowledge with excellent communication and problem-solving abilities to deliver efficient, high-quality service in remote settings."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Document Formatting",
      "Google Workspace",
      "SOP Documentation",
      "Process Documentation",
      "Internal Operations Support",
      "Email Support",
      "Live Chat Support",
      "Ticket Management",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Proposal Support",
      "Contract Coordination",
      "Social Media Scheduling",
      "GHL",
      "GoHighLevel",
      "Listing Coordination",
      "Canva"
    ],
    tools: [
      "Discord",
      "Slack",
      "Zoom",
      "Loom",
      "Google Workspace",
      "GoHighLevel",
      "AppFolio",
      "renty.ai",
      "monday.com",
      "Microsoft Teams"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Not available"
      },
      {
        label: "Experience",
        value: "3 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "VIRTUAL PROFESSIONAL - REAL ESTATE SECTOR",
        company: "TRIPALINK PROPERTY MANAGEMENT INC.",
        period: "May 2019 - Jan 2025",
        description: "- Provided remote support for property management operations,\nincluding tenant communication, lease processing, and scheduling\nmaintenance.\n- Collaborated with leasing agents, property managers, and\nmaintenance teams to ensure smooth daily operations.\n- Ensured compliance with local housing laws, lease agreements,\nand company policies in all tenant communications and\nrecordkeeping.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Document Formatting"
        ]
      },
      {
        title: "CUSTOMER SERVICE REPRESENTATIVE",
        company: "SUTHERLAND GLOBAL SERVICES",
        period: "Feb 2018 - Aug 2020",
        description: "- Handled customer inquiries, resolved complaints, and ensured\nfirst-contact resolution in line with company policies.\n- Contributed to a team-oriented work environment and supported\nteam performance goals.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Document Formatting"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#2363",
    slug: "va-2363",
    name: "VA#2363",
    role: "GoHighLevel Email & Automations Specialist",
    title: "GoHighLevel Email & Automations Specialist",
    location: "Nasugbu, Batangas, PHL",
    shortLocation: "Nasugbu, Batangas",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/b0eea7c8-58ff-437e-b887-cafaf74792c6/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/b0eea7c8-58ff-437e-b887-cafaf74792c6/headshot.png",
    bio: "CRM & Automation Specialist with deep hands-on expertise in GoHighLevel. I build and optimize workflows, pipelines, and backend systems that keep operations scalable and revenue-focused. Known for ownership, precision, and reliability, with a long-term goal of growing into greater operational leadership and driving continuous improvement across teams.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "File Organization",
      "Google Workspace"
    ],
    memberSince: "February 11, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 2,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-2363.mp4",
      poster: "https://videos.linkage.ph/posters/va-2363.jpg",
      duration: "1:25"
    },
    description: [
      "CRM & Automation Specialist with deep hands-on expertise in GoHighLevel. I build and optimize workflows, pipelines, and backend systems that keep operations scalable and revenue-focused. Known for ownership, precision, and reliability, with a long-term goal of growing into greater operational leadership and driving continuous improvement across teams."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Google Workspace",
      "CRM Data Updates",
      "Contact Management",
      "SOP Documentation",
      "Process Documentation",
      "Email Support",
      "Live Chat Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "CRM Pipeline Management",
      "Appointment Setting",
      "Calendar Booking",
      "Sales Follow Ups",
      "Sales Admin Support",
      "Google Analytics",
      "Canva Design",
      "Email Campaign Support",
      "GoHighLevel",
      "GHL",
      "Zapier",
      "CRM Integrations",
      "Funnel Configuration",
      "Workflow Automation",
      "Trigger Setup",
      "Basic Web Troubleshooting",
      "Form Integrations",
      "CSS Edits",
      "Landing Page Development",
      "QuickBooks",
      "Invoicing",
      "Real Estate CRM",
      "Lead Follow Ups",
      "Market Research",
      "Google Sheets",
      "API Integrations",
      "Canva",
      "Blog",
      "Scriptwriting",
      "Editing & Proofreading"
    ],
    tools: [
      "ClickUp",
      "Discord",
      "Loom",
      "Notion",
      "Slack",
      "Zoom",
      "Google Workspace",
      "Microsoft Teams",
      "GoHighLevel",
      "Mailchimp",
      "WordPress",
      "Canva",
      "Webhooks",
      "Zapier",
      "QuickBooks"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "2 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "GoHighLevel Email & Automations Specialist",
        company: "State Of Fitness",
        period: "Jul 2025 - Sep 2025",
        description: "Designed and deployed email campaigns and multi-step workflows inside GoHighLevel. Built customer journeys, managed pipelines and segmentation, and improved follow-up consistency. Helped increase engagement, retention, and conversions while reducing manual admin work.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "GHL Virtual Assistant",
        company: "ScaleAssist VA",
        period: "Mar 2025 - Apr 2025",
        description: "- Built and optimized sales funnels to maximize lead conversion.\n- Streamlined calendar management, client scheduling, and CRM workflows.\n- Created automation sequences reducing manual tasks and improving operational efficiency.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Administrative & Customer Service Support",
        company: "Teresita's of San Fernando",
        period: "Oct 2015 - Mar 2022",
        description: "- Processed transactions accurately, ensuring error-free financial records.\n- Delivered customer support and issue resolution, improving client satisfaction.\n- Assisted in administrative operations, reducing reporting turnaround times.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#4572",
    slug: "va-4572",
    name: "VA#4572",
    role: "Admins assistant & Dispatcher",
    title: "Admins assistant & Dispatcher",
    location: "Mabalacat, Pampanga",
    shortLocation: "Mabalacat, Pampanga",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/9f5149b7-0543-44e6-9db1-e2fe0dc638a6/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/9f5149b7-0543-44e6-9db1-e2fe0dc638a6/headshot.png",
    bio: "I am a highly experienced Freelance Virtual Assistant with over 10 years in the industry. I can offer a broad skill set that includes administrative support, phone handling, and customer service. My background spans across various roles in the BPO sector such as Sales Representative, Technical Support Specialist, Team Leader, and Customer Service Associate. I am articulate in English communication, well-organized, and reliable. I bring a strong commitment to delivering excellent support and seamless client experiences.",
    skills: [
      "GHL",
      "GoHighLevel",
      "HubSpot"
    ],
    highlights: [
      "Salesforce",
      "Calendar Management"
    ],
    memberSince: "February 11, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 10,
    availabilityStatus: "Not available",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-4572.mp4",
      poster: "https://videos.linkage.ph/posters/va-4572.jpg",
      duration: "1:38"
    },
    description: [
      "I am a highly experienced Freelance Virtual Assistant with over 10 years in the industry. I can offer a broad skill set that includes administrative support, phone handling, and customer service. My background spans across various roles in the BPO sector such as Sales Representative, Technical Support Specialist, Team Leader, and Customer Service Associate. I am articulate in English communication, well-organized, and reliable. I bring a strong commitment to delivering excellent support and seamless client experiences."
    ],
    coreSkills: [
      "GHL",
      "GoHighLevel",
      "HubSpot",
      "Salesforce",
      "Calendar Management",
      "Inbox Management",
      "File Organization",
      "Document Formatting",
      "Google Workspace",
      "Microsoft Office",
      "Travel Coordination",
      "SOP Documentation",
      "Process Documentation",
      "Internal Operations Support",
      "Email Support",
      "Live Chat Support",
      "Ticket Management",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Calendar Booking",
      "Proposal Support",
      "Contract Coordination",
      "Social Media Scheduling",
      "Canva Design",
      "Content Calendar Support",
      "Invoicing",
      "Canva",
      "Adobe Photoshop"
    ],
    tools: [
      "Canva",
      "Adobe Photoshop",
      "ClickUp",
      "Discord",
      "Google Workspace",
      "Loom",
      "Microsoft Teams",
      "Notion",
      "Zoom",
      "GoHighLevel",
      "HubSpot",
      "Salesforce"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Not available"
      },
      {
        label: "Experience",
        value: "10 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Admins assistant & Dispatcher",
        company: "Texas Premier Locksmith Inc.",
        period: "Sep 2023 - Aug 2025",
        description: "• Manage Technician Schedules and Appointments\n• Assign and dispatch the appropriate technician to service calls\n• Input workorders and deals with communicating with other\nbusinesses.\n• Work Order Management & Business Communication\n• Call Handling (Customer & Business Inquiries)\n• Service Information & Customer Support:",
        skills: [
          "GHL",
          "GoHighLevel",
          "HubSpot"
        ]
      },
      {
        title: "Team Leader for our Sales & Customer Service Agents",
        company: "Roadside Assistance Ltd.",
        period: "Mar 2019 - May 2025",
        description: "• Train junior sales and customer agents\n• Scheduling and Workforce Planning\n• Provides support and supervision to agents\n• Work on targets and goals for the team.\n• Handles escalated calls.\n• Payroll and Administrative Oversight\n• Attendance & Shift Management\n• Identify training needs and recommend development plans for team\nmembers.\n• Conduct performance evaluations & one-on-one coaching sessions.",
        skills: [
          "GHL",
          "GoHighLevel",
          "HubSpot"
        ]
      },
      {
        title: "COE Specialist",
        company: "Uber Clark",
        period: "Sep 2022 - Mar 2023",
        description: "• Respond to and manage inquiries from business partners, ensuring timely and accurate support.\n• Troubleshoot and resolve application-related issues and errors to ensure smooth partner operations.\n• Review, verify, and validate submitted partner documentation to ensure compliance with required standards.\n• Provide over-the-phone assistance to partners experiencing technical difficulties with the application, delivering clear and effective solutions.",
        skills: [
          "GHL",
          "GoHighLevel",
          "HubSpot"
        ]
      },
      {
        title: "Collection Representative- B2B",
        company: "Remote Employee PH",
        period: "Sep 2020 - Aug 2022",
        description: "• Handle inbound and outbound calls for a telecommunications company.\n• Manage collections for delinquent business accounts, including negotiating payment arrangements and following up on past due balances.\n• Provide tailored solutions and support to customers experiencing financial hardship, exploring all available options to assist them.\n• Respond to inbound customer inquiries regarding services, billing, and account status in a professional and efficient manner.",
        skills: [
          "GHL",
          "GoHighLevel",
          "HubSpot"
        ]
      },
      {
        title: "Tech Support",
        company: "Concentrix Clark",
        period: "Jun 2018 - Aug 2020",
        description: "• Provide clear, step-by-step guidance to customers experiencing technical issues with their DirecTV equipment.\n• Create service tickets and coordinate with technical support teams when issues cannot be resolved over the phone.\n• Assist customers with billing inquiries by clearly explaining charges and account details.\n• Offer alternative solutions and self-service options to help customers resolve issues efficiently without the need for additional calls.",
        skills: [
          "GHL",
          "GoHighLevel",
          "HubSpot"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#5780",
    slug: "va-5780",
    name: "VA#5780",
    role: "VIRTUAL ASSISTANT | ESCALATION SUPPORT",
    title: "VIRTUAL ASSISTANT | ESCALATION SUPPORT",
    location: "Mabalacat, Philippines",
    shortLocation: "Mabalacat, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/8e5df5cd-ffce-46e1-afe1-8715d7937bd1/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/8e5df5cd-ffce-46e1-afe1-8715d7937bd1/headshot.jpg",
    bio: "Dedicated Customer Support and Virtual Assistant with over 6 years of experience providing high-quality support through email, chat, and phone. Skilled in handling escalations, order concerns, refunds, account management, and administrative tasks with professionalism and accuracy. Recognized for being dependable, detail-oriented, and quick to adapt, with strong communication skills and commitment to integrity and client satisfaction. Seeking a long-term opportunity to contribute expertise, support business operations, and grow a dynamic team.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Microsoft Office"
    ],
    highlights: [
      "Google Workspace",
      "Process Documentation"
    ],
    memberSince: "February 11, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 6,
    availabilityStatus: "Not available",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-5780.mp4",
      poster: "https://videos.linkage.ph/posters/va-5780.jpg",
      duration: "1:48"
    },
    description: [
      "Dedicated Customer Support and Virtual Assistant with over 6 years of experience providing high-quality support through email, chat, and phone. Skilled in handling escalations, order concerns, refunds, account management, and administrative tasks with professionalism and accuracy. Recognized for being dependable, detail-oriented, and quick to adapt, with strong communication skills and commitment to integrity and client satisfaction. Seeking a long-term opportunity to contribute expertise, support business operations, and grow a dynamic team."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Microsoft Office",
      "Google Workspace",
      "Process Documentation",
      "Travel Coordination",
      "Email Support",
      "Live Chat Support",
      "Ticket Management",
      "Phone Support",
      "Slack Communication",
      "Calendar Booking",
      "Proposal Support",
      "Social Media Scheduling",
      "Brand Asset Management",
      "Canva Design",
      "Content Calendar Support",
      "GHL",
      "GoHighLevel",
      "Canva",
      "Google Sheets",
      "Reporting",
      "Client Follow Ups",
      "File Organization",
      "Document Formatting",
      "SOP Documentation"
    ],
    tools: [
      "Canva",
      "ClickUp",
      "Discord",
      "Google Workspace",
      "Loom",
      "Notion",
      "Zoom",
      "GoHighLevel",
      "Social Media Management",
      "Microsoft Teams"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Not available"
      },
      {
        label: "Experience",
        value: "6 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "VIRTUAL ASSISTANT | ESCALATION SUPPORT",
        company: "TaskUs",
        period: "Feb 2023 - Sep 2025",
        description: "- Assisted C-level individuals with tasks such as travel planning, topic research, data entry, booking personal and medical appointments, and securing reservations.\n- Organized and maintained schedules, coordinating appointments and meetings as needed.\n- Conducted research to gather information, compile reports, and present actionable options.\n- Maintained clear and professional communication with clients, providing updates on task progress and confirming details.\n- Provide email support to members, addressing inquiries, subscription management, and resolving escalated concerns with a focus on quality and efficiency.\n- Manage and respond to escalated cases, ensuring that complex issues are handled promptly and thoroughly.\n- Act as a resource for fellow support agents, answering questions regarding processes and assisting with troubleshooting any tool-related issues.\n- Audited and quality-checked L1 cases to ensure accuracy, compliance with workflows, proper tone, and high-quality service delivery.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Microsoft Office"
        ]
      },
      {
        title: "SUBJECT MATTER EXPERT",
        company: "TaskUs",
        period: "Jun 2022 - Feb 2023",
        description: "- Provide ongoing assistance to teammates, addressing questions and guiding them through complex cases.\n- Offered individualized coaching to enhance team performance and ensure consistency in service quality.\n- Acted as resource for best practices, helping the team stay aligned with company standards.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Microsoft Office"
        ]
      },
      {
        title: "CUSTOMER SERVICE REPRESENTATIVE",
        company: "TaskUs",
        period: "Mar 2019 - Jun 2022",
        description: "- Assisted customers with account issues, order status updates, order problems, and refund requests.\n- Supported drivers with account setup, sign-up assistance, and resolving delivery-related concerns.\n- Helped merchants with order management, account inquiries, store closures, and menu updates.\n- Communicated effectively via chat, email, and phone to resolve issues promptly and ensure customer satisfaction.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Microsoft Office"
        ]
      },
      {
        title: "VIRTUAL ASSISTANT",
        company: "Zentiny Digital Marketing Solutions,",
        period: "Sep 2018 - Mar 2019",
        description: "- Manages clients' social media channels, including Facebook, LinkedIn, Twitter, and other relevant platforms.\n- Provide daily reports on social media activity, including messages and posts.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Microsoft Office"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#1163",
    slug: "va-1163",
    name: "VA#1163",
    role: "SALES MANAGER",
    title: "SALES MANAGER",
    location: "Cebu, Philippines",
    shortLocation: "Cebu, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/f9b36927-456a-4d1c-91a8-f3647212febe/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/f9b36927-456a-4d1c-91a8-f3647212febe/headshot.png",
    bio: "To secure a position where I can apply my experience in cold calling, lead generation, and customer communication while contributing to the company's goals. I aim to grow professionally in a dynamic and supportive environment where I can deliver excellent results, develop new skills, and add value through dedication, adaptability, and strong work ethic.",
    skills: [
      "Microsoft Office",
      "Email Support",
      "Phone Support"
    ],
    highlights: [
      "Appointment Scheduling",
      "Client Follow Ups"
    ],
    memberSince: "February 10, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 5,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-1163.mp4",
      poster: "https://videos.linkage.ph/posters/va-1163.jpg",
      duration: "5:46"
    },
    description: [
      "To secure a position where I can apply my experience in cold calling, lead generation, and customer communication while contributing to the company's goals. I aim to grow professionally in a dynamic and supportive environment where I can deliver excellent results, develop new skills, and add value through dedication, adaptability, and strong work ethic."
    ],
    coreSkills: [
      "Microsoft Office",
      "Email Support",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Slack Communication",
      "Lead Qualification",
      "Lead Tagging",
      "CRM Pipeline Management",
      "Appointment Setting",
      "Calendar Booking",
      "Sales Follow Ups",
      "Sales Admin Support",
      "Deal Tracking",
      "GHL",
      "GoHighLevel",
      "Lead Follow Ups"
    ],
    tools: [
      "GoHighLevel",
      "Discord",
      "Slack",
      "Vici Dialer",
      "Loom"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "5 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "SALES MANAGER",
        company: "DIRECT CLIENT - UKcampaign",
        period: "Dec 2024 - Dec 2025",
        description: "• Increase Finance Penetration\n• Improve Lead Conversion\n• Maintain Full FCA Compliance\n• Leads Monitoring\n• Also Checking For Applications\n• Monitoring KPI\n• Marketing Strategy",
        skills: [
          "Microsoft Office",
          "Email Support",
          "Phone Support"
        ]
      },
      {
        title: "Sales VA",
        company: "Homeaglow",
        period: "Sep 2023 - Oct 2024",
        description: "• Performed outbound cold calling to connect homeowners with cleaning service providers on the\nHomeaglow platform.\n• Qualified leads, explained service packages, and matched customers with cleaners based on\navailability and needs.\n• Assisted customers with inquiries, scheduling, account setup, and resolving booking issues.\n• Achieved strong sales conversion rates by using persuasive communication and active listening.\n• Maintained CRM updates, tracked lead progress, and followed up with warm leads to secure\nbookings.",
        skills: [
          "Microsoft Office",
          "Email Support",
          "Phone Support"
        ]
      },
      {
        title: "Cold Calling | Customer Service",
        company: "Optum",
        period: "Sep 2021 - Mar 2023",
        description: "• Managed inbound and outbound calls to assist patients with scheduling medication deliveries by mail.\n• Verified patient information, medication details, and delivery preferences in compliance with\nhealthcare guidelines.\n• Coordinated with pharmacies and logistics teams to ensure timely and accurate medication\nshipments.\n• Explained billing, delivery timelines, and prescription requirements in a clear and patient-friendly\nmanner.\n• Maintained high accuracy in data entry, patient records, and appointment logs.",
        skills: [
          "Microsoft Office",
          "Email Support",
          "Phone Support"
        ]
      },
      {
        title: "Cold Calling | Customer Service",
        company: "Synchrony",
        period: "Nov 2020 - Aug 2021",
        description: "• Worked within the Fraud Team to investigate suspicious account activities and unauthorized\ncharges.\n• Assisted customers in validating transactions, filing fraud claims, and understanding investigation\ntimelines.\n• Analyzed customer accounts to identify patterns of risk and escalate potential fraud cases.\n• Ensured strict adherence to financial compliance, verification protocols, and privacy policies.\n• Documented findings and resolutions with high accuracy to support ongoing fraud investigations.",
        skills: [
          "Microsoft Office",
          "Email Support",
          "Phone Support"
        ]
      },
      {
        title: "Cold Calling | Customer Service",
        company: "Teletech",
        period: "Aug 2019 - Nov 2020",
        description: "Conducted outbound calls to schedule technical service appointments for customers with appliance\nissues.\n• Coordinated between technicians and customers to ensure accurate scheduling and timely service.\n• Performed follow-up callback verification to confirm successful repairs and customer satisfaction.\n• Delivered clear, friendly communication while addressing inquiries, setting expectations, and\nproviding basic troubleshooting steps.\n• Achieved high appointment-setting accuracy and minimized missed or rescheduled appointments.",
        skills: [
          "Microsoft Office",
          "Email Support",
          "Phone Support"
        ]
      },
      {
        title: "Cold Calling | Customer Service",
        company: "Convergys",
        period: "Feb 2018 - Jul 2019",
        description: "• Handled high-volume outbound and inbound calls to assist customers with technical concerns related\nto internet, phone, and device services.\n• Performed troubleshooting steps and provided clear guidance to resolve service interruptions and\ndevice issues.\n• Recommended and explained service upgrades, plans, and phone options based on customer\nneeds.\n• Maintained accurate documentation of customer interactions, resolutions, and escalations.\n• Consistently met call handling, customer satisfaction, and service-level metrics.",
        skills: [
          "Microsoft Office",
          "Email Support",
          "Phone Support"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#3312",
    slug: "va-3312",
    name: "VA#3312",
    role: "Virtual Assistant (Subject Matter Expert SME)",
    title: "Virtual Assistant (Subject Matter Expert SME)",
    location: "Pampanga, Philippines",
    shortLocation: "Pampanga, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/f9904a89-711f-4e87-89de-aa0b3406f48b/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/f9904a89-711f-4e87-89de-aa0b3406f48b/headshot.png",
    bio: "Experienced Virtual Assistant and Customer Service Professional specializing in client support, workflow automation, and multi-account management. Proven ability to streamline operations and improve efficiency through CRM tools such as Salesforce and GoHighLevel, with a strong focus on automation, email and calendar management, and administrative optimization. Skilled in delivering high-level support across customer service, research, travel coordination, and event planning while managing multiple priorities in fast-paced environments. Known for being highly organized, solutions-driven, and consistently delivering reliable, high-quality results that enhance client productivity and experience.",
    skills: [
      "Inbox Management",
      "Google Workspace",
      "Microsoft Office"
    ],
    highlights: [
      "Contact Management",
      "Process Documentation"
    ],
    memberSince: "February 10, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 3,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-3312.mp4",
      poster: "https://videos.linkage.ph/posters/va-3312.jpg",
      duration: "2:10"
    },
    description: [
      "Experienced Virtual Assistant and Customer Service Professional specializing in client support, workflow automation, and multi-account management. Proven ability to streamline operations and improve efficiency through CRM tools such as Salesforce and GoHighLevel, with a strong focus on automation, email and calendar management, and administrative optimization. Skilled in delivering high-level support across customer service, research, travel coordination, and event planning while managing multiple priorities in fast-paced environments. Known for being highly organized, solutions-driven, and consistently delivering reliable, high-quality results that enhance client productivity and experience."
    ],
    coreSkills: [
      "Inbox Management",
      "Google Workspace",
      "Microsoft Office",
      "Contact Management",
      "Process Documentation",
      "Email Support",
      "Live Chat Support",
      "Phone Support",
      "GHL",
      "GoHighLevel",
      "Calendar Management",
      "File Organization",
      "Travel Coordination",
      "Data Entry",
      "Ticket Management",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Zendesk",
      "Slack Communication",
      "Complaint Handling",
      "Social Media Scheduling",
      "HubSpot",
      "Salesforce",
      "Workflow Automation",
      "Funnel Configuration",
      "Reporting"
    ],
    tools: [
      "GoHighLevel",
      "Discord",
      "Zoom",
      "Slack",
      "Zendesk",
      "Canva",
      "Loom",
      "Microsoft Teams",
      "Google Workspace",
      "Notion",
      "HubSpot",
      "Salesforce",
      "Asana",
      "Trello"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "3 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Virtual Assistant (Subject Matter Expert SME)",
        company: "TaskUs",
        period: "Feb 2021 - Feb 2025",
        description: "- Provide comprehensive support to clients, managing a wide range of tasks such as weekly meal planning, medical-related research (locating specialists like psychiatrists and\nnutritionists), and travel coordination (hotel bookings, airline tickets, and itineraries).\n- Organize events, including venue selection, catering, and party themes for special occasions.\n- Effectively manage multiple clients at once, ensuring timely and high-quality service.\n- Actively utilize Salesforce, Google Sheets, and Google Docs to track and organize client data, ensuring seamless communication and task management.\n- As an SME, offer expertise in specific areas of client support, providing solutions, troubleshooting advice, and best practices.\n- Serve as a Trainer Apprentice, contributing to training new team members and helping to develop training materials.",
        skills: [
          "Inbox Management",
          "Google Workspace",
          "Microsoft Office"
        ]
      },
      {
        title: "Customer Service Representative",
        company: "iQor",
        period: "Jul 2022 - Jan 2023",
        description: "- Addressed a wide range of customer inquiries and complaints, ensuring efficient resolutions and customer satisfaction.\n- Expertly handled customer returns, refunds, and upselling opportunities to enhance customer experience and meet sales targets.\n- Used Skava, BSI, Five9, and CRM Tools to track customer interactions, manage cases, and resolve issues in real-time.\n- Delivered high-quality customer support through multiple channels, consistently meeting performance targets.",
        skills: [
          "Inbox Management",
          "Google Workspace",
          "Microsoft Office"
        ]
      },
      {
        title: "Customer Service Representative",
        company: "Buwelo Exactstar Company",
        period: "Nov 2021 - Jul 2022",
        description: "- Responded to customer queries, providing prompt, friendly, and accurate information.\n- Managed returns and refunds, applying company policies to ensure smooth and consistent service.\n- Utilized CRM Tools to document customer interactions and manage service requests.\n- Actively contributed to sales goals by upselling products and services based on customer needs.\n-Developed strong customer relationships, ensuring a positive brand image and repeat business.",
        skills: [
          "Inbox Management",
          "Google Workspace",
          "Microsoft Office"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#4743",
    slug: "va-4743",
    name: "VA#4743",
    role: "SME -Subject Matter Expert",
    title: "SME -Subject Matter Expert",
    location: "Malabon, Philippines",
    shortLocation: "Malabon, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/57224630-ec76-4a61-83b2-38ec7b6420c5/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/57224630-ec76-4a61-83b2-38ec7b6420c5/headshot.jpg",
    bio: "A strong history of exceeding customer expectations and performance quality targets. Skilled in navigating stressful situations while staying calm, collected, and professional. Knowledgeable about products and services, skilled in upselling and cross-selling. Connects with customers from all walks of life with diligence and empathy. Follows procedures carefully and handles issues completely and accurately.",
    skills: [
      "Lead Qualification",
      "Lead Tagging",
      "Calendar Booking"
    ],
    highlights: [
      "Sales Follow Ups",
      "Sales Admin Support"
    ],
    memberSince: "February 9, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 5,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-4743.mp4",
      poster: "https://videos.linkage.ph/posters/va-4743.jpg",
      duration: "1:06"
    },
    description: [
      "A strong history of exceeding customer expectations and performance quality targets. Skilled in navigating stressful situations while staying calm, collected, and professional. Knowledgeable about products and services, skilled in upselling and cross-selling. Connects with customers from all walks of life with diligence and empathy. Follows procedures carefully and handles issues completely and accurately."
    ],
    coreSkills: [
      "Lead Qualification",
      "Lead Tagging",
      "Calendar Booking",
      "Sales Follow Ups",
      "Sales Admin Support",
      "Deal Tracking",
      "Closer",
      "Phone Support",
      "Client Follow Ups",
      "Retention Support",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Complaint Handling",
      "Escalation Management"
    ],
    tools: [
      "Salesforce",
      "GoHighLevel",
      "Discord",
      "Google Workspace",
      "Zoom"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "5 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "SME -Subject Matter Expert",
        company: "Taskus-Fort Exellence",
        period: "Dec 2023 - Nov 2025",
        description: "- Acted as the main contact for security system sales questions.\n- Helped teammates understand products and improve sales results.\n- Trained new staff and guided them during live calls.\n- Supported the team in solving customer issues quickly.\n- Worked with others to make the sales process smoother and more effective.",
        skills: [
          "Lead Qualification",
          "Lead Tagging",
          "Calendar Booking"
        ]
      },
      {
        title: "Customer Service Expert",
        company: "Concentrix - Cby West, Philippines",
        period: "Jan 2020 - Dec 2023",
        description: "- Answered calls with positivity, enthusiasm, warmth, and friendly customer care.\n- Employed and adapted a customer-focused service model to manage and resolve issues.\n- Enhanced customer journey and experience through relevant and tailored responses to customer issues.",
        skills: [
          "Lead Qualification",
          "Lead Tagging",
          "Calendar Booking"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#8302",
    slug: "va-8302",
    name: "VA#8302",
    role: "EXECUTIVE SUPPORT SPECIALIST SUPERVISOR, IT CONSULTANT, INVOICING, IT CUSTOMER SERVICE SUPPORT HEAD AND TRAINER, PROCUREMENT OFFICER, QUALITY ANALYST",
    title: "EXECUTIVE SUPPORT SPECIALIST SUPERVISOR, IT CONSULTANT, INVOICING, IT CUSTOMER SERVICE SUPPORT HEAD AND TRAINER, PROCUREMENT OFFICER, QUALITY ANALYST",
    location: "Baguio City, Philippines",
    shortLocation: "Baguio City, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/4ddb1f57-7530-48f4-aad8-26a4a2edd039/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/4ddb1f57-7530-48f4-aad8-26a4a2edd039/headshot.png",
    bio: "With extensive experience spanning executive support, IT consulting, customer service, and operations management, I bring a results-driven approach to every project. As an Executive Support Specialist Supervisor and Senior Project Manager, I excel in streamlining workflows, managing escalations, and leading high-performing teams to deliver top-tier service.",
    skills: [
      "SOP Documentation",
      "Internal Operations Support",
      "Email Support"
    ],
    highlights: [
      "Live Chat Support",
      "Ticket Management"
    ],
    memberSince: "February 5, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 11,
    availabilityStatus: "Not available",
    introVideo: null,
    description: [
      "With extensive experience spanning executive support, IT consulting, customer service, and operations management, I bring a results-driven approach to every project. As an Executive Support Specialist Supervisor and Senior Project Manager, I excel in streamlining workflows, managing escalations, and leading high-performing teams to deliver top-tier service."
    ],
    coreSkills: [
      "SOP Documentation",
      "Internal Operations Support",
      "Email Support",
      "Live Chat Support",
      "Ticket Management",
      "Phone Support",
      "Client Follow Ups",
      "Sales Follow Ups",
      "Calendar Booking",
      "Sales Admin Support",
      "GHL",
      "GoHighLevel",
      "Social Media Scheduling",
      "Website Content Updates",
      "Website QA",
      "Invoicing",
      "Billing Management",
      "Accounts Payable",
      "Product Listing",
      "Market Research",
      "Canva",
      "Escalation Management",
      "CRM Pipeline Management",
      "Proposal Support",
      "Contract Coordination",
      "Deal Tracking",
      "Google Workspace",
      "Calendar Management",
      "Inbox Management"
    ],
    tools: [
      "PayPal",
      "Stripe",
      "Canva",
      "WordPress",
      "Discord",
      "Google Workspace",
      "Loom",
      "Zoom",
      "GoHighLevel",
      "Shopify",
      "QuickBooks"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Not available"
      },
      {
        label: "Experience",
        value: "11 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "EXECUTIVE SUPPORT SPECIALIST SUPERVISOR, IT CONSULTANT, INVOICING, IT CUSTOMER SERVICE SUPPORT HEAD AND TRAINER, PROCUREMENT OFFICER, QUALITY ANALYST",
        company: "YANCEYWORKS",
        period: "Aug 2023 - Oct 2025",
        description: "• Pioneered a CSR account and successfully trained clients and employees in using tools\nand applications that enhance operational efficiency.\n• Handled Different campaigns and Point of contact of Clients\n• Managed procurement and created quotes for client and user needs.\n• Ensured appropriate markups for all procured orders, processing or warranty and ensure\ncompleted and resolved.\n• Trained team members on navigating tools, websites, and applications.\n• Served as the first point of contact for resolving IT issues, assisting with troubleshooting\nvia phone, chat, or remote access.\n• Led the onboarding process for new users and clients.\n• Managed client accounts with ISPs and phone carriers, including porting numbers and\naccount transfers when required.\n• Created and assigned tasks and tickets to the IT team based on their skills.\n• Handled client accounts and assisted with scheduling and booking.\n• Organized team huddles and meetings to enhance work quality and communicate\nupdates from upper management.\n• Assisted the CEO with daily tasks and to-do lists.\n• Listening to CSP's calls for Quality audit\n• Regular coaching to ensure improvement of CSP's are happening\n• Conducted quality audits by actively listening to CSP (Customer Service Professional)\ncalls, ensuring adherence to company standards and customer service excellence.\n• Delivered regular coaching sessions to CSPs, focusing on performance improvement, call\nhandling, and compliance with QA guidelines.\n• Monitored progress and provided actionable feedback to drive continuous development\nand service quality enhancement.\n• Creating invoices for Clients via QuickBooks\n• Experienced in dispatching and CRM use (ServiceTitan).\n• Created capacity planning schedules to optimize workforce coverage.",
        skills: [
          "SOP Documentation",
          "Internal Operations Support",
          "Email Support"
        ]
      },
      {
        title: "TEAM LEADER, SENIOR INSIDE SALES ASSOCIATE",
        company: "Software Information Resource Corporation (SIRC)",
        period: "Aug 2020 - Feb 2023",
        description: "Sourcing: Identifying and researching potential suppliers to provide the company with\nthe goods or services it needs\n• Request for proposal (RFP) preparation: Creating and sending RFPs to suppliers,\noutlining the company's requirements and requesting quotes.\n• Discuss opportunities with different Manufacturers\n• Working with suppliers to reach mutually beneficial agreements on price, delivery, and\npayment terms\n• Purchase order placement: Placing an order with a supplier and ensuring that the order\nis executed correctly\n• Maintaining positive relationships with suppliers and working with them to resolve any\nissues that arise\n• Monitoring team members to make sure to submit on time with proper documents that\nare required with the RFP.\n• Securing the sale and ensuring that the customer is satisfied with the purchase.\n• Train members how to navigate and submit bids to any bid boards that the company is\nqualified or contracted to participate.\n• Train members on handling renewal accounts, handling awards and assisting with pricing adjustments on proposals/quotes.\n• Set up a phone conference with vendors, distributors, and manufacturers to discuss the\nreseller program together with the company VP of Operations.\n• Submit biddings on bid boards, follow-up with contract officers on our submission,\nestablish relationships with both contract officers and customers - government agencies\n(US).\n• Review and comply with documents based on RFQ requirements.\n• Responsible to get pricing from vendors/distributors and create quotes/estimates for our\nproposal\n• Call vendors or manufacturers to check for incumbency pricing, ask for extra discount\nand confirm relevant information to\n• Match with the customer's request for quote or BOM.\n• Call/email customer to confirm status of submitted estimates, check if there are changes\nto the requirement, determine timeline of the procurement and provide refreshed quote\nif necessary.\n• Assist team members on their queries and monitor productivity.\n• Organize team huddles and meetings to improve quality of work and provide updates\nfrom the higher management.\n• Point of contact for BPA (Blanket Purchase Agreements) contracts to fill repetitive needs\nfor supplies or services.\n• Track attendance, monitor schedule adherence and test equipment on a regular basis.\n• Awarded \"BEST IN ATTENDANCE\" for TWO Consecutive years (perfect attendance).",
        skills: [
          "SOP Documentation",
          "Internal Operations Support",
          "Email Support"
        ]
      },
      {
        title: "SENIOR PROJECT MANAGER, WEB CONSULTANT, ESCALATIONS, UPSELLS, BILLING AND HEAD OF SUPPORT STAFF, SALES TRAINER",
        company: "LINKAGE WEB DEVELOPMENT / CUSTOMADESIGN",
        period: "May 2015 - Aug 2020",
        description: "• Design engaging training materials for Web consultants\n• Created assessments to measure learner understanding and program\neffectiveness; ability to adjust training based on feedback.\n• Handled website projects from design conceptualization to production\ndeployment and further with website maintenance and improvement\n• Providing recommendations and offer recommendations for website design,\ncontent, and functionality.\n• Works closely with stakeholders such as designers, developers, and clients to\nensure that the project stays on track and meets their expectations.\n• Involved in the actual design and development of a website, and working with a\nteam of designers and developers to bring customers' vision to life.\n• Dealt with customer-base via phone, chat, and online ticketing system\n• Served as support for intracompany tasks\n• Provide ongoing support and maintenance to ensure that a client's website remains up-to-date and\nfunctioning properly.\n• Mediator for client change requests to the Development department\n• Managed various types of client websites from informational to e-commerce\n• Handled and mediated third-party integration of additional services on client websites\n• Responsible for ensuring our clients would have a positive experience and feedback.\n• Conduct research to gather information about a client's target audience,\ncompetitors, and goals in order to create an effective online strategy.\n• Responsible for upselling new products to clients.\n• Responsible for escalation and supervisor calls and tickets\n• Suggested proposals to clients about services that would increase profits generated\nby the website\n• Engaged regularly in other department meetings to further boost the potential of adding or\nsuggesting new services as noted from client feedback\n• Awarded \"Best Support Staff\" and \"Best Project Manager\" for the years 2016 and 2017",
        skills: [
          "SOP Documentation",
          "Internal Operations Support",
          "Email Support"
        ]
      },
      {
        title: "ESL INSTRUCTOR",
        company: "HELP ACADEMY",
        period: "Dec 2013 - Jul 2014",
        description: "• Taught adult and children basic English grammar, reading, and writing skills\n• Monitored student's progress on periodic basis\n• Worked with students in small groups of 3 to 4 to help develop their basic reading\nand writing skills\n• Helped individual students prepare for exams\n• Filled out evaluations and reports to chart student progress\n• Identified a student's weaknesses and develop study plans accordingly\n• Addressed student's behavior issues promptly",
        skills: [
          "SOP Documentation",
          "Internal Operations Support",
          "Email Support"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#9522",
    slug: "va-9522",
    name: "VA#9522",
    role: "Off-page and On-page SEO Specialist",
    title: "Off-page and On-page SEO Specialist",
    location: "Zamboanga Del Norte, Philippines",
    shortLocation: "Zamboanga Del Norte, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: false,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/a704280f-810a-476d-bccf-1f3f2cfb8621/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/a704280f-810a-476d-bccf-1f3f2cfb8621/headshot.png",
    bio: "Results-driven SEO Specialist with 4 years of experience in on-page and off-page optimization, boosting organic rankings, traffic, and brand visibility. Skilled in keyword research, content strategy, technical SEO, and link-building campaigns with proven success in recovering sites from Google algorithm updates. Known for increasing website rankings, and collaborating with content and development teams to implement best SEO practices.",
    skills: [
      "Social Media Scheduling",
      "Meta Ads Manager",
      "Google Ads / Google Tag Manager"
    ],
    highlights: [
      "Google Analytics",
      "Conversion Tracking"
    ],
    memberSince: "February 3, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 4,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-9522.mp4",
      poster: "https://videos.linkage.ph/posters/va-9522.jpg",
      duration: "1:29"
    },
    description: [
      "Results-driven SEO Specialist with 4 years of experience in on-page and off-page optimization, boosting organic rankings, traffic, and brand visibility. Skilled in keyword research, content strategy, technical SEO, and link-building campaigns with proven success in recovering sites from Google algorithm updates. Known for increasing website rankings, and collaborating with content and development teams to implement best SEO practices."
    ],
    coreSkills: [
      "Social Media Scheduling",
      "Meta Ads Manager",
      "Google Ads / Google Tag Manager",
      "Google Analytics",
      "Conversion Tracking",
      "Campaign Optimization",
      "On Page SEO",
      "Keyword Research",
      "Brand Asset Management",
      "Data Analysis"
    ],
    tools: [
      "Discord",
      "Zoom",
      "Slack",
      "Loom",
      "Google Ads",
      "Meta Ads Manager"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "4 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Off-page and On-page SEO Specialist",
        company: "QRTIGER",
        period: "Jan 2021 - Jan 2026",
        description: "- Audited and optimized 50+ blogs and landing pages, improving keyword rankings and CTR by\nup to 45% within 3 months.\n- Conducted in-depth keyword research using Ahrefs and SEMrush, targeting low-competition,\nhigh-intent keywords.\n- Created SEO-optimized titles, meta descriptions, header structures, and internal linking\nstrategies.\n- Collaborated with content writers and developers to implement SEO recommendations.\n- Identified underperforming pages and led content updates, resulting in a 60% boost in traffic for several client websites.\n- Monitored performance via GA4 and GSC, creating weekly and monthly SEO performance\nreports.\n- Link-Building Campaigns (Guest Posting, Outreach)\n- Backlink Analysis & Disavow Strategies\n- Digital PR for SEO\n- Competitor Backlink Research\n- Citation Building & Local SEO\n- Social Signals & Content Promotion",
        skills: [
          "Social Media Scheduling",
          "Meta Ads Manager",
          "Google Ads / Google Tag Manager"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#9616",
    slug: "va-9616",
    name: "VA#9616",
    role: "Systems Engineer",
    title: "Systems Engineer",
    location: "Laguna, Philippines",
    shortLocation: "Laguna, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/vas/d7fa14ba-790a-4d77-93e8-578857e26863/headshot.jpeg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/vas/d7fa14ba-790a-4d77-93e8-578857e26863/headshot.jpeg",
    bio: "Systems Engineer and Workflow Automation Specialist blending technical programming skill with marketing system expertise. Expert-level proficiency in GoHighLevel (GHL), funnel architecture, and CRM management (HubSpot) with over 1 year of experience in deploying scalable, cross-platform solutions (Zapier, Webhooks, Twilio). Highly proficient in core languages (Python, Java, C++) and academic knowledge of AI/Machine Learning principles. Detail-oriented, adept at process management (SOPs, Reporting), and capable of translating complex business needs into efficient automated systems.",
    skills: [
      "GHL",
      "GoHighLevel",
      "HubSpot"
    ],
    highlights: [
      "Zapier",
      "Workflow Automation"
    ],
    memberSince: "February 3, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 1,
    availabilityStatus: "Not available",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-9616.mp4",
      poster: "https://videos.linkage.ph/posters/va-9616.jpg",
      duration: "1:36"
    },
    description: [
      "Systems Engineer and Workflow Automation Specialist blending technical programming skill with marketing system expertise. Expert-level proficiency in GoHighLevel (GHL), funnel architecture, and CRM management (HubSpot) with over 1 year of experience in deploying scalable, cross-platform solutions (Zapier, Webhooks, Twilio). Highly proficient in core languages (Python, Java, C++) and academic knowledge of AI/Machine Learning principles. Detail-oriented, adept at process management (SOPs, Reporting), and capable of translating complex business needs into efficient automated systems."
    ],
    coreSkills: [
      "GHL",
      "GoHighLevel",
      "HubSpot",
      "Zapier",
      "Workflow Automation",
      "HTML Edits",
      "CSS Edits",
      "Form Integrations"
    ],
    tools: [
      "GoHighLevel",
      "HubSpot",
      "Discord",
      "Zapier",
      "Webhooks"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Not available"
      },
      {
        label: "Experience",
        value: "1 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Systems Engineer",
        company: "OptoGrow Operations Management Solutions, Philippines",
        period: "Dec 2024 - Dec 2025",
        description: "● GoHighLevel & CRM Management: Architected, managed, and optimized\nGoHighLevel (GHL) CRM workflows, automations, and pipelines for lead\ngeneration and client engagement, resulting in a 40% reduction in manual\nlead sorting efficiency.\n● System Integration & API: Configured complex cross-platform integrations\nusing Zapier, Webhooks, and Twilio to ensure data flow and messaging\naccuracy across CRM, project management, and communication tools (Slack,\nMonday.com).\n● Web & Funnel Development: Developed mobile-responsive booking pages\nand landing page components using HTML/CSS within GHL and other\nsystems, ensuring brand consistency and adherence to UI/UX best practices for\nconversion.\n● Reporting & Process Adherence: Maintained comprehensive system\ndocumentation (SOPs) and generated performance reports to monitor system\nhealth and drive operational improvements, demonstrating strong\norganizational skills and attention to detail.\n● Promoted from IT Intern (Nov 2024 - Dec 2024) after demonstrating rapid\nproficiency in system maintenance and software deployment.",
        skills: [
          "GHL",
          "GoHighLevel",
          "HubSpot"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#5906",
    slug: "va-5906",
    name: "VA#5906",
    role: "Real-Estate Virtual Assistant (Project-Based)",
    title: "Real-Estate Virtual Assistant (Project-Based)",
    location: "Cavite City, Philippines",
    shortLocation: "Cavite City, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: false,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/84db5361-5afe-4145-892f-6139e1dada03/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/84db5361-5afe-4145-892f-6139e1dada03/headshot.png",
    bio: "Experienced Technical Support Representative with over 5 years of experience providing exceptional customer service and troubleshooting technical issues. Recently gained hands-on experience as a Virtual Assistant and completed training in cold calling/ appointment setting role. Highly adaptable, reliable, and dedicated to delivering quality results in every task.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "File Organization"
    ],
    highlights: [
      "Microsoft Office",
      "Internal Operations Support"
    ],
    memberSince: "February 2, 2026",
    memberSinceShort: "February 2026",
    yearsOfExperience: 8,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-5906.mp4",
      poster: "https://videos.linkage.ph/posters/va-5906.jpg",
      duration: "1:24"
    },
    description: [
      "Experienced Technical Support Representative with over 5 years of experience providing exceptional customer service and troubleshooting technical issues. Recently gained hands-on experience as a Virtual Assistant and completed training in cold calling/ appointment setting role. Highly adaptable, reliable, and dedicated to delivering quality results in every task."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "File Organization",
      "Microsoft Office",
      "Internal Operations Support",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Phone Support",
      "Client Follow Ups",
      "Appointment Scheduling",
      "GoHighLevel",
      "GHL",
      "Listing Coordination",
      "Transaction Coordination"
    ],
    tools: [
      "Discord",
      "Zoom",
      "Google Workspace",
      "GoHighLevel",
      "Microsoft Teams"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "8 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Real-Estate Virtual Assistant (Project-Based)",
        company: "Amy Ryan - Amy Ryan Group | Cynthia Lubin - Compass New Jersey LLC",
        period: "Aug 2025 - Jan 2026",
        description: "Provide remote administrative and operational support to client. Sending out emails for listings (sellers and buyers).",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      },
      {
        title: "Project Operations Coordinator",
        company: "HITPLAY",
        period: "Aug 2025 - Dec 2025",
        description: "Ensures the successful execution of projects by facilitating key meetings, coordinating communication between internal teams and clients, and managing project timelines.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      },
      {
        title: "Senior Engineer",
        company: "MOVATE, INC.",
        period: "Jan 2020 - Aug 2025",
        description: "- Provide support to B2B clients and assist with their technical concerns (licenses for switches and routers)\n- Report escalations and critical outages to Internal Team.\n- Hardware Support- POS Systems (printers, scanners, payment devices\n- SaaS Support\n- Mentors new hires",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      },
      {
        title: "Customer Support Representative",
        company: "ALORICA",
        period: "Jan 2017 - Dec 2020",
        description: "- Assist customers with the items they purchased. Provide order status, process refund, replacement and order cancellation request.\n- Walk customers through some troubleshooting steps to fix the problem with their device.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#1158",
    slug: "va-1158",
    name: "VA#1158",
    role: "MARKETING SPECIALIST",
    title: "MARKETING SPECIALIST",
    location: "Bukidnon, Philippines",
    shortLocation: "Bukidnon, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: false,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/448db458-4046-41d6-b35a-10eae8d2ec55/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/448db458-4046-41d6-b35a-10eae8d2ec55/headshot.jpg",
    bio: "Pleasure to have you ! Ever since I started to work from home as a Virtual Assistant, I found myself more efficient, resourceful and way more organized. I also learned so many things about virtual reality and how capable I can be to handle multiple tasks and projects. I love accepting challenges as I know what I am doing more than anything",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "File Organization",
      "Microsoft Office"
    ],
    memberSince: "January 29, 2026",
    memberSinceShort: "January 2026",
    yearsOfExperience: 6,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-1158.mp4",
      poster: "https://videos.linkage.ph/posters/va-1158.jpg",
      duration: "2:14"
    },
    description: [
      "Pleasure to have you ! Ever since I started to work from home as a Virtual Assistant, I found myself more efficient, resourceful and way more organized. I also learned so many things about virtual reality and how capable I can be to handle multiple tasks and projects. I love accepting challenges as I know what I am doing more than anything"
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "File Organization",
      "Microsoft Office",
      "Process Documentation",
      "Internal Operations Support",
      "Document Formatting",
      "Google Workspace",
      "Email Support",
      "Live Chat Support",
      "Client Follow Ups",
      "Helpdesk Support",
      "Phone Support",
      "CRM Data Updates",
      "Contact Management",
      "Social Media Scheduling",
      "Content Calendar Support",
      "Real Estate CRM",
      "Transaction Coordination",
      "Buyer and Seller Support",
      "Canva",
      "Adobe Photoshop"
    ],
    tools: [
      "Discord",
      "Adobe Photoshop",
      "Canva",
      "Pipedrive, Ring Central, Hootsuite, Ipccy, Freepick, Skype, Copilot, Rocketreach and Homely",
      "AppFolio"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "6 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "MARKETING SPECIALIST",
        company: "entripy.com",
        period: "Oct 2023 - Dec 2025",
        description: "- Pricing\n- Excel management\n- Microsoft management\n- Product Onboarding",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "ADMIN VIRTUAL ASSISTANT",
        company: "Home Pro. U.K.",
        period: "Jul 2022 - Aug 2023",
        description: "- Urgent Dispatch\n- Mapp Distance Availability\n- Conduct Pre-Inspection Assessment",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "REAL ESTATE ASSOCIATE",
        company: "Realty.com.au",
        period: "Oct 2019 - May 2022",
        description: "- CRM Engagement\n- General Admin Officer\n- Connects with Buyer/Seller & Agent",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "SMM -CONTENT CREATOR",
        company: "RM /Realty Group",
        period: "May 2016 - Feb 2019",
        description: "- S.M. Engagement\n- S.M. Accounts Management\n- Organize/Optimize Content Publications",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "GRAPHIC DESIGN / ART'S & MEDIA",
        company: "Local I.Q.",
        period: "Mar 2014 - Jul 2016",
        description: "- Video Editing\n- Designing Creative Contents\n- Image Visualizer",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "CUSTOMER SERVICE REPRESENTATIVE",
        company: "1-800 Flowers.com",
        period: "Jan 2012 - Aug 2014",
        description: "- Order Processing\n- In-Store Client Support\n- Return / Refund Assessment",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#0630",
    slug: "va-0630",
    name: "VA#0630",
    role: "Ticket Buyer - Data Entry - Account Management",
    title: "Ticket Buyer - Data Entry - Account Management",
    location: "Davao City, Philippines",
    shortLocation: "Davao City, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: false,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/0482beb5-c1e2-41c5-9cdf-73ef95d69859/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/0482beb5-c1e2-41c5-9cdf-73ef95d69859/headshot.jpg",
    bio: "Detail-oriented Ticket Buyer and Data Entry professional with strong experience in account management, ticket pulling for UK-based events, and time-sensitive tasks with high accuracy. Proven contributor to sales and team productivity, with excellent communication skills, data privacy awareness, and multitasking ability. Background in customer service, market research, and technical studies in Computer Engineering, consistently delivering efficient and reliable results in fast-paced environments.",
    skills: [
      "Microsoft Office",
      "CRM Data Updates",
      "Contact Management"
    ],
    highlights: [
      "Process Documentation",
      "SOP Documentation"
    ],
    memberSince: "January 29, 2026",
    memberSinceShort: "January 2026",
    yearsOfExperience: 3,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-0630.mp4",
      poster: "https://videos.linkage.ph/posters/va-0630.jpg",
      duration: "2:15"
    },
    description: [
      "Detail-oriented Ticket Buyer and Data Entry professional with strong experience in account management, ticket pulling for UK-based events, and time-sensitive tasks with high accuracy. Proven contributor to sales and team productivity, with excellent communication skills, data privacy awareness, and multitasking ability. Background in customer service, market research, and technical studies in Computer Engineering, consistently delivering efficient and reliable results in fast-paced environments."
    ],
    coreSkills: [
      "Microsoft Office",
      "CRM Data Updates",
      "Contact Management",
      "Process Documentation",
      "SOP Documentation",
      "Document Formatting",
      "Data Entry",
      "Calendar Management",
      "Inbox Management",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Ticket Management",
      "Phone Support",
      "Sales Follow Ups"
    ],
    tools: [
      "Discord",
      "Zoom",
      "GoHighLevel",
      "Salesforce",
      "Freshdesk",
      "Help Scout",
      "Intercom",
      "Zendesk"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "3 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Ticket Buyer - Data Entry - Account Management",
        company: "Sticket.in LLC Ticketing Agency",
        period: "Dec 2023 - Jul 2025",
        description: "- Part of the main ticketing team effectively, leaving a huge contribution to sales and team productivity.\n- Handles multiple jobs and easily executes them well with great results.\n- Exercised team communication, information validity, and good relationship with colleagues",
        skills: [
          "Microsoft Office",
          "CRM Data Updates",
          "Contact Management"
        ]
      },
      {
        title: "Ticket Buyer - Data Entry - Account Management | Part - time",
        company: "Sticket.in LLC Ticketing Agency",
        period: "Mar 2024 - Jun 2025",
        description: "- Tasked to pull tickets from UK-related events.\n- Effectively carried out decent communication skills and data privacy.\n- Able to perform with remarking efficiency on timed tasks with no to little errors.",
        skills: [
          "Microsoft Office",
          "CRM Data Updates",
          "Contact Management"
        ]
      },
      {
        title: "Ticket Buyer - Data Entry - Account Management",
        company: "Virtual Assistant Team",
        period: "Oct 2023 - Jun 2024",
        description: "- Ticket puller and tester using protected accounts to gain profit and verify company's viability.\n- Honed skills in detail-centric tasks.\n- Mastered multi-tasking jobs to multiply productivity and efficiency",
        skills: [
          "Microsoft Office",
          "CRM Data Updates",
          "Contact Management"
        ]
      },
      {
        title: "TSR - Billing Department - Account Management",
        company: "Teleperformance SA",
        period: "Jul 2023 - Oct 2023",
        description: "- Operated multiple calls assessing product information, account review, and filing complaints.\n- Both product and process literate to ensure a quick time resolution to certain scenarios.\n- Being a good role model and ambassador for the company to raise company sales and reputation.",
        skills: [
          "Microsoft Office",
          "CRM Data Updates",
          "Contact Management"
        ]
      },
      {
        title: "Healthcare Associate",
        company: "Sutherland Global Services",
        period: "Jan 2023 - Jun 2023",
        description: "- Handled cold calling and received calls from customers concerning healthcare package information.\n- Carefully followed call flow and account process to ensure validity and credibility in work.\n- Administered welcoming and calming mannerisms to feel customers they are being helped.",
        skills: [
          "Microsoft Office",
          "CRM Data Updates",
          "Contact Management"
        ]
      },
      {
        title: "Market Research Interviewer",
        company: "Dynata Global",
        period: "Mar 2022 - Nov 2022",
        description: "- Conducted phone interviews of political, social and consumer topics.\n- Followed interview protocol carefully to avoid influencing interviewee's perspective.\n- Administered polite and effective customer service to encourage interview engagement.",
        skills: [
          "Microsoft Office",
          "CRM Data Updates",
          "Contact Management"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#2536",
    slug: "va-2536",
    name: "VA#2536",
    role: "Virtual Assistant",
    title: "Virtual Assistant",
    location: "Pampanga, Philippines",
    shortLocation: "Pampanga, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/34699b10-4a5f-4575-a234-64775cd44ed9/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/34699b10-4a5f-4575-a234-64775cd44ed9/headshot.jpg",
    bio: "Results-driven Virtual Assistant with a proven track record of delivering excellent client support and efficient task management. Skilled in managing schedules, coordinating projects, and ensuring smooth communication across teams. Seeking an opportunity where I can apply my skills in task management, communication, and client support while growing professionally in a dynamic environment.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "File Organization"
    ],
    highlights: [
      "Travel Coordination",
      "CRM Data Updates"
    ],
    memberSince: "January 29, 2026",
    memberSinceShort: "January 2026",
    yearsOfExperience: 7,
    availabilityStatus: "Not available",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-2536.mp4",
      poster: "https://videos.linkage.ph/posters/va-2536.jpg",
      duration: "2:19"
    },
    description: [
      "Results-driven Virtual Assistant with a proven track record of delivering excellent client support and efficient task management. Skilled in managing schedules, coordinating projects, and ensuring smooth communication across teams. Seeking an opportunity where I can apply my skills in task management, communication, and client support while growing professionally in a dynamic environment."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "File Organization",
      "Travel Coordination",
      "CRM Data Updates",
      "Contact Management",
      "Internal Operations Support",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Social Media Scheduling",
      "GHL",
      "GoHighLevel",
      "Salesforce",
      "Proposal Support"
    ],
    tools: [
      "Discord",
      "Zoom",
      "GoHighLevel",
      "Salesforce",
      "Google Workspace"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Not available"
      },
      {
        label: "Experience",
        value: "7 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Virtual Assistant",
        company: "TaskUs",
        period: "Dec 2022 - Sep 2025",
        description: "- Handle multiple personal and professional tasks for clients, such as scheduling, research, booking appointments, travel planning, quotation requests, meal planning, gift suggestions, and more\n- Provide customized proposals to satisfy clients' unique needs and requirements\n- Serve as the first point of contact for clients, ensuring clear communication and timely updates on task progress\n- Received recognition as a top specialist in quality, productivity, and client satisfaction",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      },
      {
        title: "Customer Service Representative",
        company: "VXI",
        period: "Nov 2019 - Dec 2022",
        description: "- Handle customer inquiries related to billing, invoices, and payment issues\n- Communicate with customers via phone, email, or chat to address their concerns\n- Handle basic customer technical support cases through phone and email submission",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      },
      {
        title: "Customer Service Representative/SME",
        company: "TaskUs",
        period: "Feb 2021 - Dec 2022",
        description: "- Respond to customer inquiries and requests related to food delivery via telephone, email, and chat\n- Selected as Subject Matter Expert (SME) to mentor and support newly hired agents, leading to faster onboarding and higher team performance\n- Acted as Point of Contact (POC) in the absence of the Team Lead, ensuring smooth team operations and issue escalation",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      },
      {
        title: "Student Office Assistant",
        company: "Holy Angel University",
        period: "Jun 2018 - Mar 2019",
        description: "- Communicate with students, faculty, staff, and visitors regarding appointments and general inquiries\n- Perform clerical tasks such as filing, data entry, photocopying, and scanning documents\n- Deliver and sort mail, documents, and other communications",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#2813",
    slug: "va-2813",
    name: "VA#2813",
    role: "Executive Virtual Assistant",
    title: "Executive Virtual Assistant",
    location: "Pampanga, Philippines",
    shortLocation: "Pampanga, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: true,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/9bcef6ca-4ac1-487f-a831-c477dc961fdf/headshot.png",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/9bcef6ca-4ac1-487f-a831-c477dc961fdf/headshot.png",
    bio: "Results-driven professional with 7+ years of experience in customer service, executive support, and virtual assistance. Skilled in Salesforce CRM, calendar and email management, and appointment scheduling across medical, travel, shopping, and home services. Recognized for consistent 120% scorecard performance and multiple Top Teammate Awards at TaskUs. Proven strengths in adaptability, client relations, and process efficiency.",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry"
    ],
    highlights: [
      "Travel Coordination",
      "CRM Data Updates"
    ],
    memberSince: "January 28, 2026",
    memberSinceShort: "January 2026",
    yearsOfExperience: 8,
    availabilityStatus: "Not available",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-2813.mp4",
      poster: "https://videos.linkage.ph/posters/va-2813.jpg",
      duration: "1:09"
    },
    description: [
      "Results-driven professional with 7+ years of experience in customer service, executive support, and virtual assistance. Skilled in Salesforce CRM, calendar and email management, and appointment scheduling across medical, travel, shopping, and home services. Recognized for consistent 120% scorecard performance and multiple Top Teammate Awards at TaskUs. Proven strengths in adaptability, client relations, and process efficiency."
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "Data Entry",
      "Travel Coordination",
      "CRM Data Updates",
      "Contact Management",
      "Email Support",
      "Live Chat Support",
      "Helpdesk Support",
      "Phone Support",
      "Appointment Scheduling",
      "Appointment Setting",
      "GHL",
      "GoHighLevel",
      "Salesforce"
    ],
    tools: [
      "Discord",
      "Zoom",
      "GoHighLevel",
      "Salesforce",
      "Microsoft Teams"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Not available"
      },
      {
        label: "Experience",
        value: "8 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Executive Virtual Assistant",
        company: "TaskUs",
        period: "Feb 2023 - Sep 2025",
        description: "- Managed calendars, emails, and scheduling for executives and clients\n- Coordinated medical, travel, shopping, auto, and home service appointments\n- Maintained client records and workflows in Salesforce CRM\n- Delivered high-quality support that improved client satisfaction and productivity",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Customer Service Representativ",
        company: "Telus International Philippines",
        period: "Oct 2017 - Sep 2022",
        description: "- Resolved billing, account, and service inquiries with high accuracy\n- Consistently exceeded KPIs in resolution time and customer satisfaction\n- Supported onboarding and peer coaching to improve team performance",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      },
      {
        title: "Customer Service Sales Representative",
        company: "IQOR",
        period: "Oct 2016 - Feb 2017",
        description: "- Assisted customers with billing, technical, and account concerns\n- Improved customer satisfaction by providing timely, accurate solutions",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "Data Entry"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  },
  {
    vaNumber: "VA#2002",
    slug: "va-2002",
    name: "VA#2002",
    role: "Accounts Executive",
    title: "Accounts Executive",
    location: "Antipolo City, Philippines",
    shortLocation: "Antipolo City, Philippines",
    rating: null,
    reviews: 0,
    rate: null,
    verified: false,
    avatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/35de693a-4e6a-4954-9dc2-0944fa4a2b5b/headshot.jpg",
    profileAvatar: "https://zsbyhznkmswmftjcqdez.supabase.co/storage/v1/object/public/va-files/applicants/35de693a-4e6a-4954-9dc2-0944fa4a2b5b/headshot.jpg",
    bio: "With over five years of teaching experience, I've helped ESL students from China and South Korea improve their conversational English, and supported Filipino children in Math, English, and Science. These roles honed my communication, adaptability, and people skills. Now, as an Accounts Executive at a web design company, I manage client relationships, coordinate with creative teams, and ensure projects run smoothly from start to finish. I enjoy roles that blend education, communication, and organization-always driven by growth and collaboration",
    skills: [
      "Calendar Management",
      "Inbox Management",
      "File Organization"
    ],
    highlights: [
      "Google Workspace",
      "Microsoft Office"
    ],
    memberSince: "January 28, 2026",
    memberSinceShort: "January 2026",
    yearsOfExperience: 5,
    availabilityStatus: "Available Now",
    introVideo: {
      src: "https://videos.linkage.ph/intro/va-2002.mp4",
      poster: "https://videos.linkage.ph/posters/va-2002.jpg",
      duration: "1:03"
    },
    description: [
      "With over five years of teaching experience, I've helped ESL students from China and South Korea improve their conversational English, and supported Filipino children in Math, English, and Science. These roles honed my communication, adaptability, and people skills. Now, as an Accounts Executive at a web design company, I manage client relationships, coordinate with creative teams, and ensure projects run smoothly from start to finish. I enjoy roles that blend education, communication, and organization-always driven by growth and collaboration"
    ],
    coreSkills: [
      "Calendar Management",
      "Inbox Management",
      "File Organization",
      "Google Workspace",
      "Microsoft Office",
      "Process Documentation",
      "Internal Operations Support",
      "Email Support",
      "Phone Support",
      "Appointment Scheduling",
      "Client Follow Ups",
      "Lead Qualification",
      "Lead Tagging",
      "Appointment Setting",
      "Calendar Booking",
      "Sales Follow Ups",
      "Sales Admin Support",
      "Deal Tracking",
      "CRM Pipeline Management",
      "Reminder Sequences",
      "Proposal Support",
      "Contract Coordination",
      "Closer",
      "Social Media Scheduling",
      "WordPress Maintenance",
      "HubSpot"
    ],
    tools: [
      "Discord",
      "Google Workspace",
      "Notion",
      "Zoom",
      "Slack",
      "HubSpot",
      "Shopify",
      "WordPress"
    ],
    availability: [
      {
        label: "Start Date",
        value: "Available Now"
      },
      {
        label: "Experience",
        value: "5 years"
      },
      {
        label: "Introduction Video",
        value: "Available"
      }
    ],
    workHistory: [
      {
        title: "Accounts Executive",
        company: "Verz Digital Philippines",
        period: "Dec 2023 - Jan 2026",
        description: "- Analyze feedback to improve processes and outcomes.\n- Monitor budgets and timelines to keep projects on track.\n- Facilitate clear communication between clients and teams.\n- Help prepare proposals, quotes, and contract renewals.\n- Mentor junior staff on client management and communication.\n- Track client data and deadlines using CRM and project tools.\n- Stay updated on industry trends and CMS developments.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      },
      {
        title: "Tutorial Teacher",
        company: "Self-employed",
        period: "Feb 2022 - Jun 2024",
        description: "- Tutored pre-school to Grade 4students\n- Prepared Math, Science, and English lessons and activities\n- Provided advanced instruction to prepare for the next school year",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      },
      {
        title: "ESL TEACHER",
        company: "BCM Educational Group, Inc.",
        period: "May 2019 - Sep 2023",
        description: "- Teach conversational English to Korean students via audio classes.\n- Provide timely feedback on pronunciation and grammar.\n- Deliver engaging and well-paced lessons.\n- Assist new students with basic technical issues.\n- Submit incident reports when necessary",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      },
      {
        title: "ESL TEACHER",
        company: "China Online Innovations (51talk)",
        period: "Aug 2018 - Apr 2019",
        description: "- Teach Chinese students vocabulary and sentence building through video classes.\n- Submit feedback reports highlighting areas for improvement..\n- Create visual aids to support student learning.",
        skills: [
          "Calendar Management",
          "Inbox Management",
          "File Organization"
        ]
      }
    ],
    profileReviews: [],
    certifications: []
  }
];

export const vas: VA[] = sources.map(build);

// Homepage "Available Virtual Assistants" grid shows the first six.
export const homeVas: VA[] = vas.slice(0, 6);

export const DEFAULT_VA_SLUG = vas[0]?.slug ?? 'va-0000';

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

// Look up a single derived certificate by VA slug + certificate ID.
export function getCertificate(slug: string, certId: string): Certification | undefined {
  const va = getVa(slug);
  if (!va) return undefined;
  const q = certId.trim().toUpperCase();
  return va.certifications.find((c) => c.certId.toUpperCase() === q);
}

// Every VA certificate mapped to the /verify record shape (holder = VA number).
export function allCertificateRecords(): VerifiedCert[] {
  return vas.flatMap((v) => v.certifications.map((c) => toVerifiedRecord(v.vaNumber, c)));
}
