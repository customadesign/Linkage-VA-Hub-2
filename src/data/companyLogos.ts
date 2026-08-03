// Logo assets for the demo employers in ./marketplace.ts.
//
// These are original marks generated for Linkage's own sample listings — they
// are not the branding of any real company. Files live in
// public/images/logos/ at 128px so they stay crisp on 2x displays at the
// 52-64px sizes they render at.
//
// Companies without an entry fall back to initials on a tinted tile, which is
// the path real employer-posted jobs take until an employer uploads a logo.

const LOGOS: Record<string, string> = {
  'nimbus ventures': '/images/logos/nimbus-ventures.png',
  brightdesk: '/images/logos/brightdesk.png',
  'coral & co.': '/images/logos/coral-and-co.png',
  'keystone realty': '/images/logos/keystone-realty.png',
  'atlas logistics': '/images/logos/atlas-logistics.png',
  'safeguard insurance': '/images/logos/safeguard-insurance.png',
};

export function logoFor(company: string): string | undefined {
  return LOGOS[company.trim().toLowerCase()];
}
