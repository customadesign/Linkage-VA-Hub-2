// Deterministic certificate derivation (MUR-781).
// The authorized eSystems directory does not expose per-VA certifications, so
// we synthesize stable, on-brand certificate records from the assessment
// catalog keyed off each VA's number + role. All blockchain data is
// realistic-but-mock (UI-first) — no real web3 yet. Records are deterministic
// so certificate IDs, tokens, and the /verify lookup stay consistent between
// builds and across the cert list, the cert document, and the verify page.

import { assessments, getAssessment } from './assessments';
import type { VerifiedCert } from './assessments';

export interface CertificateDetail {
  certId: string;          // LNK-XX-NNNN
  assessmentSlug: string;
  title: string;           // e.g. 'Executive Assistant Certification'
  issuer: string;          // 'Linkage'
  track: string;
  completed: string;       // 'January 2026'
  description: string;
  scoreBand: 'Pass' | 'Merit' | 'Distinction';
  scorePercent: number;
  issueDate: string;       // 'January 14, 2026'
  expiryDate: string;      // 'January 14, 2028'
  chain: string;           // 'Polygon'
  tokenId: string;         // '4821'
  contract: string;        // 0x… 40 hex
  txHash: string;          // 0x… 64 hex
}

export interface CertVaInput {
  vaNumber: string;        // 'VA#5179'
  role: string;
  skills: string[];
}

const HEX = '0123456789abcdef';
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// Two-letter cert code per assessment — keeps the LNK-XX-NNNN format and stays
// consistent with the sample records in assessments.ts (EA / CS / AI).
const CODES: Record<string, string> = {
  'general-va-fundamentals': 'GF',
  'executive-assistant-certification': 'EA',
  'customer-support-specialist': 'CS',
  'social-media-management': 'SM',
  'bookkeeping-accounting': 'BK',
  'virtual-receptionist': 'VR',
  'project-coordination': 'PC',
  'english-business-communication': 'EN',
  'data-entry-accuracy-speed': 'DE',
  'lead-generation-crm': 'LG',
  'ecommerce-store-management': 'EC',
  'ai-tools-for-vas': 'AI',
};

// FNV-1a — stable across builds and platforms.
function hash(seed: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function hex(seed: string, len: number): string {
  let out = '';
  let h = hash(seed);
  while (out.length < len) {
    h = (Math.imul(h ^ out.length, 16777619)) >>> 0;
    out += HEX[(h >> 4) & 15] + HEX[h & 15];
  }
  return out.slice(0, len);
}

// Bias the headline cert to the VA's actual role/skills for realism, then fill
// the rest from the catalog. Falls back to the foundation cert.
function primarySlug(role: string, skills: string[]): string {
  const t = `${role} ${skills.join(' ')}`.toLowerCase();
  const rules: [RegExp, string][] = [
    [/exec|administrative|admin\b|assistant/, 'executive-assistant-certification'],
    [/social|content|community/, 'social-media-management'],
    [/support|customer|helpdesk|zendesk/, 'customer-support-specialist'],
    [/book|account|finance|quickbooks|xero|payroll/, 'bookkeeping-accounting'],
    [/reception|phone|call handling/, 'virtual-receptionist'],
    [/project|operations|coordinat|scrum|agile/, 'project-coordination'],
    [/data entry|data\b|spreadsheet/, 'data-entry-accuracy-speed'],
    [/lead|sales|outreach|crm|hubspot|prospect/, 'lead-generation-crm'],
    [/commerce|shopify|store|fulfillment|product listing/, 'ecommerce-store-management'],
    [/\bai\b|prompt|automation|chatgpt|claude/, 'ai-tools-for-vas'],
    [/marketing/, 'social-media-management'],
  ];
  for (const [re, slug] of rules) if (re.test(t)) return slug;
  return 'general-va-fundamentals';
}

function scoreFor(seed: string, passingScore: number): { band: CertificateDetail['scoreBand']; pct: number } {
  const r = hash(`${seed}:band`) % 100;
  let band: CertificateDetail['scoreBand'];
  let pct: number;
  if (r < 45) {
    band = 'Pass';
    pct = 70 + (hash(`${seed}:pct`) % 15); // 70–84
  } else if (r < 82) {
    band = 'Merit';
    pct = 85 + (hash(`${seed}:pct`) % 10); // 85–94
  } else {
    band = 'Distinction';
    pct = 95 + (hash(`${seed}:pct`) % 6); // 95–100
  }
  return { band, pct: Math.max(pct, passingScore) };
}

function datesFor(seed: string): { completed: string; issueDate: string; expiryDate: string } {
  const h = hash(`${seed}:date`);
  const year = 2023 + (h % 3);                  // 2023–2025 (always in the past)
  const month = (hash(`${seed}:month`)) % 12;   // 0–11
  const day = 1 + (hash(`${seed}:day`) % 28);   // 1–28
  const monthName = MONTHS[month];
  return {
    completed: `${monthName} ${year}`,
    issueDate: `${monthName} ${day}, ${year}`,
    expiryDate: `${monthName} ${day}, ${year + 2}`,
  };
}

function buildDetail(va: CertVaInput, slug: string): CertificateDetail {
  const a = getAssessment(slug)!;
  const seed = `${va.vaNumber}|${slug}`;
  const code = CODES[slug] ?? 'VA';
  const tokenId = String(4000 + (hash(`${seed}:tok`) % 1800));
  const { band, pct } = scoreFor(seed, a.passingScore);
  const { completed, issueDate, expiryDate } = datesFor(seed);
  return {
    certId: `LNK-${code}-${tokenId}`,
    assessmentSlug: slug,
    title: a.title,
    issuer: 'Linkage',
    track: a.track,
    completed,
    description: a.summary,
    scoreBand: band,
    scorePercent: pct,
    issueDate,
    expiryDate,
    chain: 'Polygon',
    tokenId,
    contract: `0x${hex(`${seed}:contract`, 40)}`,
    txHash: `0x${hex(`${seed}:tx`, 64)}`,
  };
}

export function certificatesForVa(va: CertVaInput): CertificateDetail[] {
  const h = hash(va.vaNumber);
  const count = 2 + (h % 3); // 2–4 certs
  const slugs: string[] = [];
  const add = (s: string) => {
    if (s && !slugs.includes(s)) slugs.push(s);
  };
  add(primarySlug(va.role, va.skills));
  add('general-va-fundamentals');
  let idx = h % assessments.length;
  while (slugs.length < count) {
    add(assessments[idx].slug);
    idx = (idx + 5) % assessments.length; // coprime stride cycles all entries
  }
  return slugs.slice(0, count).map((slug) => buildDetail(va, slug));
}

// Maps a certificate to the record shape the /verify trust page consumes.
export function toVerifiedRecord(holder: string, c: CertificateDetail): VerifiedCert {
  return {
    certId: c.certId,
    holder,
    assessment: c.title,
    track: c.track,
    scoreBand: c.scoreBand,
    scorePercent: c.scorePercent,
    issueDate: c.issueDate,
    expiryDate: c.expiryDate,
    chain: c.chain,
    tokenId: c.tokenId,
    contract: c.contract,
    txHash: c.txHash,
  };
}
