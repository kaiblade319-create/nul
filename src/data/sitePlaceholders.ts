/**
 * Centralized editable content slots for launch-pending items.
 * Replace these clearly marked placeholder entries whenever final customer approvals,
 * screenshots, pricing numbers, and domain URLs are ready—no layout edits required.
 */

export interface CustomerLogoSlot {
  id: string;
  label: string;
  sector: string;
}

export interface CaseStudySlot {
  id: string;
  industry: string;
  titleSlot: string;
  challengePrompt: string;
  outcomePrompt: string;
  metricSlotLabel: string;
  metricSlotValue: string;
  quoteSlot: string;
  attributionSlot: string;
}

export interface PilotPlanSlot {
  id: string;
  name: string;
  badge?: string;
  summary: string;
  priceSlot: string;
  priceNote: string;
  inclusions: string[];
  ctaLabel: string;
}

export interface ProductSlotContent {
  slug: string;
  mediaSlotTitle: string;
  mediaSlotHint: string;
  recommendedAssetPath: string;
  caseStudyIndustry: string;
  caseStudyPrompt: string;
  pilotPriceSlot: string;
  pilotScopeNote: string;
}

export const SITE_LAUNCH_CONFIG = {
  canonicalDomainSlot: 'https://YOUR_DOMAIN',
  schedulingLinkSlot: '', // Drop your Calendly / Cal.com booking URL here when ready
  socialHandleSlot: '@YOUR_HANDLE',
  demoInboxNote: 'Submissions route through /api/demo-request once DEMO_WEBHOOK_URL or SMTP is set in .env.',
};

export const CUSTOMER_LOGO_SLOTS: CustomerLogoSlot[] = [
  { id: 'logo-1', label: 'Partner Slot 01', sector: 'Banking & BFSI' },
  { id: 'logo-2', label: 'Partner Slot 02', sector: 'Healthcare' },
  { id: 'logo-3', label: 'Partner Slot 03', sector: 'Payments & FinTech' },
  { id: 'logo-4', label: 'Partner Slot 04', sector: 'Enterprise SaaS' },
  { id: 'logo-5', label: 'Partner Slot 05', sector: 'Public Sector' },
  { id: 'logo-6', label: 'Partner Slot 06', sector: 'Automotive / TISAX' },
];

export const CASE_STUDY_SLOTS: CaseStudySlot[] = [
  {
    id: 'case-bfsi',
    industry: 'Banking & Financial Services',
    titleSlot: 'Add approved BFSI delivery story title',
    challengePrompt: 'Replace with the manual cycle bottleneck, compliance scope, or approval delay your client faced.',
    outcomePrompt: 'Replace with the verified delivery timeline, audit readiness result, and team impact.',
    metricSlotLabel: 'Verified Result',
    metricSlotValue: 'Add metric',
    quoteSlot: 'Approved executive quote slot — add client testimonial here once cleared for publication.',
    attributionSlot: 'Name, Title · Organization (to be filled)',
  },
  {
    id: 'case-health',
    industry: 'Healthcare & HIPAA',
    titleSlot: 'Add approved Healthcare rollout title',
    challengePrompt: 'Replace with patient-data privacy needs, integration scope, or QA backlog constraints.',
    outcomePrompt: 'Replace with the tested release cadence, security score achieved, and rollout outcome.',
    metricSlotLabel: 'Verified Result',
    metricSlotValue: 'Add metric',
    quoteSlot: 'Approved clinical or engineering quote slot — add quote here once cleared for publication.',
    attributionSlot: 'Name, Title · Organization (to be filled)',
  },
  {
    id: 'case-enterprise',
    industry: 'Multi-Cloud Enterprise',
    titleSlot: 'Add approved platform modernization title',
    challengePrompt: 'Replace with legacy handoffs, cloud target requirements, or release risk issues.',
    outcomePrompt: 'Replace with cloud deployment speed, rollback confidence, and cost-clarity result.',
    metricSlotLabel: 'Verified Result',
    metricSlotValue: 'Add metric',
    quoteSlot: 'Approved leadership quote slot — add client feedback here once cleared for publication.',
    attributionSlot: 'Name, Title · Organization (to be filled)',
  },
];

export const PILOT_PLAN_SLOTS: PilotPlanSlot[] = [
  {
    id: 'pilot',
    name: 'Guided Sandbox Pilot',
    summary: 'Evaluate Neluvi SDLC Studio on one real business requirement document inside a private sandbox.',
    priceSlot: 'Add pilot fee',
    priceNote: 'Replace with fixed pilot fee or complimentary evaluation terms.',
    inclusions: [
      '1 real BRD processed end-to-end',
      'Private isolated evaluation sandbox',
      'Live walkthrough with engineering team',
      'Compliance baseline recommendation',
    ],
    ctaLabel: 'Book Pilot Walkthrough',
  },
  {
    id: 'team',
    name: 'Enterprise Team Rollout',
    badge: 'Most Common',
    summary: 'Equip product, engineering, QA, and DevOps teams to ship continuously across approved cloud targets.',
    priceSlot: 'Add annual rate',
    priceNote: 'Replace with seat-based, workspace, or project-tier pricing.',
    inclusions: [
      'All 15 specialised AI agents',
      'Configurable HITL gate policies',
      'GitHub CI/CD + Docker + Helm output',
      'Dedicated onboarding & team enablement',
    ],
    ctaLabel: 'Request Team Quote',
  },
  {
    id: 'regulated',
    name: 'Regulated & On-Premise',
    summary: 'Tailored deployment for BFSI, healthcare, government, and air-gapped private data centers.',
    priceSlot: 'Custom quote',
    priceNote: 'Add SLA, residency, and custom compliance profile terms here.',
    inclusions: [
      'Custom compliance scorecard setup',
      'AKS / EKS / GKE or air-gapped hosting',
      'Immutable audit retention policy',
      'Named architecture & support SLA',
    ],
    ctaLabel: 'Talk to Enterprise Desk',
  },
];

export const PRODUCT_EXTRA_SLOTS: Record<string, ProductSlotContent> = {
  sentinel: {
    slug: 'sentinel',
    mediaSlotTitle: 'Sentinel Guardrail Console Preview',
    mediaSlotHint: 'Drop a 16:10 dashboard screenshot or short walkthrough clip showing live policy alerts.',
    recommendedAssetPath: 'public/media/sentinel-preview.png',
    caseStudyIndustry: 'Regulated Operations',
    caseStudyPrompt: 'Add a short story showing how Sentinel caught policy drift or unsafe workflow behavior early.',
    pilotPriceSlot: 'Add Sentinel pricing or bundle note',
    pilotScopeNote: 'Available standalone or paired with Neluvi SDLC Studio.',
  },
  sentimark: {
    slug: 'sentimark',
    mediaSlotTitle: 'Sentimark Signal Board Preview',
    mediaSlotHint: 'Drop a 16:10 product screenshot highlighting customer sentiment themes and trend summaries.',
    recommendedAssetPath: 'public/media/sentimark-preview.png',
    caseStudyIndustry: 'Product & CX',
    caseStudyPrompt: 'Add a short story showing how Sentimark turned scattered customer feedback into product priorities.',
    pilotPriceSlot: 'Add Sentimark pricing or pilot terms',
    pilotScopeNote: 'Ready to connect with your approved feedback channels.',
  },
  geo: {
    slug: 'geo',
    mediaSlotTitle: 'Neluvi GEO Visibility Report Preview',
    mediaSlotHint: 'Drop a 16:10 screenshot showing AI search visibility scores and clarity recommendations.',
    recommendedAssetPath: 'public/media/geo-preview.png',
    caseStudyIndustry: 'Brand & Growth',
    caseStudyPrompt: 'Add a short story showing measurable visibility or content-clarity gains across AI search.',
    pilotPriceSlot: 'Add GEO pricing or audit package fee',
    pilotScopeNote: 'Ideal for marketing and content leadership teams.',
  },
  'horizon-unbiased': {
    slug: 'horizon-unbiased',
    mediaSlotTitle: 'Horizon-Unbiased Scorecard Preview',
    mediaSlotHint: 'Drop a 16:10 screenshot showing bias diagnostic scores and balanced evaluation reports.',
    recommendedAssetPath: 'public/media/horizon-unbiased-preview.png',
    caseStudyIndustry: 'Risk & Responsible AI',
    caseStudyPrompt: 'Add a short story showing how bias audits improved model fairness and stakeholder trust.',
    pilotPriceSlot: 'Add Horizon-Unbiased pricing or audit terms',
    pilotScopeNote: 'Designed for governance, risk, and compliance committees.',
  },
  aethelgard: {
    slug: 'aethelgard',
    mediaSlotTitle: 'Aethelgard Resilience Blueprint Preview',
    mediaSlotHint: 'Drop a 16:10 screenshot or architecture diagram showing defense boundaries and risk reviews.',
    recommendedAssetPath: 'public/media/aethelgard-preview.png',
    caseStudyIndustry: 'Critical Enterprise Infrastructure',
    caseStudyPrompt: 'Add a short story showing how hardened architecture patterns reduced deployment risk.',
    pilotPriceSlot: 'Add Aethelgard assessment or license terms',
    pilotScopeNote: 'Built for enterprise architects in regulated sectors.',
  },
  'prism-nexsus': {
    slug: 'prism-nexsus',
    mediaSlotTitle: 'Prism-Nexsus Unified View Preview',
    mediaSlotHint: 'Drop a 16:10 screenshot illustrating connected data feeds and executive signal summaries.',
    recommendedAssetPath: 'public/media/prism-nexsus-preview.png',
    caseStudyIndustry: 'Operations & Analytics',
    caseStudyPrompt: 'Add a short story showing how Prism-Nexsus replaced fragmented reporting tools with one view.',
    pilotPriceSlot: 'Add Prism-Nexsus pricing or pilot scope',
    pilotScopeNote: 'Built for strategy, operations, and analytics leaders.',
  },
};
