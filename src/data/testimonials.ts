// Verified testimonials only.
//
// PROVENANCE — every quote below was taken verbatim from a live Linkage or
// eSystems Management property on 2026-08-04. Nothing here is invented, and
// nothing invented may be added.
//
//   employerTestimonials → linkage.ph (client quotes)
//   workerTestimonials   → esystemsmanagement.com (team-member quotes)
//
// KNOWN GAP: the employer quotes praise Linkage's web-development work rather
// than a VA hire, because no VA-hiring client quotes exist on any current
// property. They are labelled honestly by `service` rather than reframed.
// When real VA-hiring testimonials arrive, add them here with
// `service: 'Virtual assistant hiring'` and they render with no code change.

export interface Testimonial {
  quote: string;
  name: string;
  /** Role or company, when the source states one. */
  role?: string;
  /** What the person is actually talking about — never blur this. */
  service: string;
  source: string;
}

export const employerTestimonials: Testimonial[] = [
  {
    quote:
      'Linkage Web Development built the company website several months ago. It was a pleasant experience and much easier than I thought!',
    name: 'Mark Vincent Daing',
    service: 'Web development',
    source: 'linkage.ph',
  },
  {
    quote:
      'I got that and more! Pat Murphy and his team helped me accomplish a big part of my marketing goals and I thank them for this.',
    name: 'Olivia Balajadia',
    service: 'Marketing',
    source: 'linkage.ph',
  },
  {
    quote:
      'Since getting my website, my ratings have been higher than ever and I have better communication with my followers. Linkage provides a very highly recommended service!',
    name: 'Mrs. Letlet',
    service: 'Web development',
    source: 'linkage.ph',
  },
  {
    quote:
      'In a little over 3 weeks time we had exactly what we wanted, two thumbs up for Brian and his team!',
    name: 'Josephine Marfa',
    service: 'Web development',
    source: 'linkage.ph',
  },
];

export const workerTestimonials: Testimonial[] = [
  {
    quote:
      'E Systems Management provide the support and guidance needed to help everyone reach their full potential.',
    name: 'Razmin Sicat',
    role: 'Multimedia Specialist and Web Designer',
    service: 'Working at eSystems',
    source: 'esystemsmanagement.com',
  },
  {
    quote:
      'The company values teamwork, continuous growth, and delivering high-quality service to clients.',
    name: 'Melanie B. Abueme',
    role: 'Multimedia Specialist and Web Designer',
    service: 'Working at eSystems',
    source: 'esystemsmanagement.com',
  },
  {
    quote:
      'The supportive culture and focus on teamwork create an excellent environment for personal and professional growth.',
    name: 'Shey Tiglao',
    role: 'Assistant Director of Operations',
    service: 'Working at eSystems',
    source: 'esystemsmanagement.com',
  },
  {
    quote:
      'Each day, I am motivated to take on new challenges. I have found an excellent and stress-free work environment here.',
    name: 'Justin Ocampo',
    role: 'Web Developer',
    service: 'Working at eSystems',
    source: 'esystemsmanagement.com',
  },
];

// Verifiable facts about the operation. Every entry must be traceable to a
// real source — no round numbers picked to look impressive.
export interface ProofPoint {
  value: string;
  label: string;
}

export const proofPoints: ProofPoint[] = [
  { value: '64', label: 'Vetted VA profiles live on the platform' },
  { value: '49', label: 'Distinct verified skills across the roster' },
  { value: '2011', label: 'Placing Filipino talent since' },
  { value: '10%', label: 'Flat fee — charged only when you approve the work' },
];
