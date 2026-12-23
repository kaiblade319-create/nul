import type { ComplianceId, GateModeId } from '../data/sdlcData';

export interface SampleBrd {
  id: string;
  label: string;
  industry: string;
  complianceId: ComplianceId;
  recommendedGate: GateModeId;
  text: string;
}

export interface CriterionResult {
  id: string;
  label: string;
  passed: boolean;
  tip: string;
}

export interface SandboxAnalysis {
  score: number;
  gateStatus: 'pass' | 'needs_work';
  passedCount: number;
  totalCriteria: number;
  criteria: CriterionResult[];
  recommendedCompliance: ComplianceId;
  estimatedStories: number;
  estimatedEndpoints: number;
  estimatedTestCases: number;
  timelineLabel: string;
  sampleStories: { id: string; title: string; priority: string }[];
  sampleEndpoints: { method: 'GET' | 'POST' | 'PATCH'; path: string; summary: string }[];
  missingTips: string[];
}

export const SAMPLE_BRDS: SampleBrd[] = [
  {
    id: 'payments-portal',
    label: 'Cross-Border Payments Portal',
    industry: 'Banking & BFSI',
    complianceId: 'bfsi',
    recommendedGate: 'full_hitl',
    text: `Goal: Build a self-service portal for corporate treasury teams to submit, approve, and track cross-border settlement requests.
Users & Roles: Finance Maker submits transfers, Treasury Checker approves payouts above $25,000, and Compliance Auditor views immutable logs.
Workflow Steps: Create payment request, validate IBAN and account limits, trigger dual maker-checker approval, submit payout to banking API, and show live settlement status.
Security & Compliance: Enforce BFSI banking controls, SSO login, PII masking, encryption at rest, and 7-year audit retention.
Integrations & Data: Connect with ERP invoice export, FX rate webhook, and notification email service.
Error & Edge Cases: Handle duplicate submission idempotency, insufficient balance rejection, timeout retries, and automatic rollback alerts.
Success Metrics: Cut manual settlement coordination time by 60% and achieve zero unapproved transfers.
Timeline & Deployment: Launch MVP in 4 weeks on Azure AKS with staging UAT before production promotion.`,
  },
  {
    id: 'patient-intake',
    label: 'Clinic Patient Intake App',
    industry: 'Healthcare & HIPAA',
    complianceId: 'hipaa',
    recommendedGate: 'full_hitl',
    text: `Goal: Let new clinic patients complete intake forms, insurance checks, and consent signatures on mobile before arrival.
Users & Roles: Patient submits forms, Reception Staff verifies eligibility, and Nurse reviews flagged symptoms.
Workflow Steps: Send secure intake link, capture demographics and insurance details, sign digital consent, and sync approved record to EHR.
Security & Compliance: Follow HIPAA privacy rules, role-based access, encrypted storage, and full access audit logging.
Integrations & Data: Sync with EHR calendar API, SMS reminder gateway, and insurance verification service.
Error & Edge Cases: Validate missing policy numbers, save partial drafts safely, and retry failed SMS delivery.
Success Metrics: Reduce lobby check-in time from 14 minutes to under 4 minutes.
Timeline & Deployment: Go live on AWS EKS with automated QA checks and manual clinical sign-off.`,
  },
  {
    id: 'vendor-approvals',
    label: 'Internal Vendor Approvals',
    industry: 'Enterprise Operations',
    complianceId: 'soc2',
    recommendedGate: 'semi_auto',
    text: `Goal: Streamline onboarding and security review for new software vendors across procurement, legal, and IT.
Users & Roles: Requester submits vendor brief, Security Reviewer scores risk, Legal approves contract terms, and Finance activates payout.
Workflow Steps: Submit questionnaire, attach SOC 2 report, run automated risk checklist, route approvals, and record final vendor ID.
Security & Compliance: Align with SOC 2 change tracking and keep immutable approval history for annual audits.
Success Metrics: Track average approval cycle time and reduce lost email threads.`,
  },
];

const CRITERIA_RULES: Array<{
  id: string;
  label: string;
  patterns: RegExp[];
  tip: string;
}> = [
  {
    id: 'goal',
    label: 'Clear Business Goal',
    patterns: [/\b(goal|objective|purpose|build|streamline|enable|launch|let)\b/i],
    tip: 'State in one clear sentence what problem the software solves.',
  },
  {
    id: 'roles',
    label: 'Users & Roles',
    patterns: [/\b(user|role|admin|team|customer|patient|staff|maker|checker|auditor|requester)\b/i],
    tip: 'List who will use the app and what each role is allowed to do.',
  },
  {
    id: 'workflow',
    label: 'Step-by-Step Workflow',
    patterns: [/\b(workflow|step|submit|approve|create|route|review|track|check|sign|sync)\b/i],
    tip: 'Describe the main journey from start to finish in 3–5 steps.',
  },
  {
    id: 'security',
    label: 'Security & Compliance Rules',
    patterns: [/\b(security|compliance|bfsi|hipaa|soc\s*2|pci|iso|fedramp|tisax|sso|encrypt|owasp|privacy|mask|audit)\b/i],
    tip: 'Mention any industry rules (like BFSI, HIPAA, SOC 2, PCI-DSS) or login protections.',
  },
  {
    id: 'integrations',
    label: 'Data & Integrations',
    patterns: [/\b(api|webhook|erp|ehr|crm|email|sms|database|export|sync|gateway|service|connect|integration)\b/i],
    tip: 'Note which existing tools, emails, or APIs the app should connect to.',
  },
  {
    id: 'edge_cases',
    label: 'Error & Edge-Case Handling',
    patterns: [/\b(error|edge|duplicate|retry|timeout|rollback|invalid|missing|reject|fail|fallback|draft|alert)\b/i],
    tip: 'Add what should happen when something fails, times out, or is entered twice.',
  },
  {
    id: 'metrics',
    label: 'Measurable Success Target',
    patterns: [/\b(metric|kpi|reduce|cut|increase|zero|minutes|percent|%|faster|under|target|average)\b/i],
    tip: 'Include at least one measurable result (e.g., cut check-in time by 50%).',
  },
  {
    id: 'audit',
    label: 'Tracking & Audit Trail',
    patterns: [/\b(audit|log|history|retention|immutable|record|trace|report|status)\b/i],
    tip: 'Specify what decisions or actions need to be recorded for future review.',
  },
  {
    id: 'timeline',
    label: 'Timeline & Milestones',
    patterns: [/\b(week|month|day|timeline|mvp|uat|staging|phase|milestone|deadline|launch)\b/i],
    tip: 'Include a target rollout window or key approval milestones.',
  },
  {
    id: 'deployment',
    label: 'Hosting / Cloud Target',
    patterns: [/\b(azure|aks|aws|eks|gcp|gke|cloud|on-?prem|private|server|production|deploy|docker|helm|kubernetes)\b/i],
    tip: 'Mention where the software should run (Azure, AWS, Google Cloud, or private servers).',
  },
];

function detectCompliance(text: string): ComplianceId {
  // Prioritize explicit compliance framework mentions before domain hints
  if (/\b(hipaa)\b/i.test(text)) return 'hipaa';
  if (/\b(pci[-\s]?dss|pci)\b/i.test(text)) return 'pci_dss';
  if (/\b(bfsi)\b/i.test(text)) return 'bfsi';
  if (/\b(fedramp)\b/i.test(text)) return 'fedramp';
  if (/\b(tisax)\b/i.test(text)) return 'tisax';
  if (/\b(iso\s*27001)\b/i.test(text)) return 'iso27001';
  if (/\b(soc\s*2)\b/i.test(text)) return 'soc2';

  // Fallback to domain keywords
  if (/\b(patient|clinic|health|ehr)\b/i.test(text)) return 'hipaa';
  if (/\b(card\s*number|cardholder|checkout)\b/i.test(text)) return 'pci_dss';
  if (/\b(bank|settlement|treasury|iban)\b/i.test(text)) return 'bfsi';
  if (/\b(government|federal|public\s*sector)\b/i.test(text)) return 'fedramp';
  if (/\b(automotive|vehicle)\b/i.test(text)) return 'tisax';
  if (/\b(vendor|audit)\b/i.test(text)) return 'soc2';
  return 'standard';
}

function deriveResourceSlug(text: string): string {
  if (/\b(vendor|procurement|supplier)\b/i.test(text)) return 'vendors';
  if (/\b(patient|intake|clinic|consent)\b/i.test(text)) return 'intakes';
  if (/\b(payment|settlement|payout|transfer)\b/i.test(text)) return 'settlements';
  if (/\b(order|invoice|billing)\b/i.test(text)) return 'orders';
  return 'requests';
}

/**
 * Pure deterministic BRD clarity analyzer matching Neluvi's 10-criteria quality gate (Score >= 60).
 */
export function analyzeBrdBrief(rawText: string): SandboxAnalysis {
  const text = rawText.trim();
  const criteria: CriterionResult[] = CRITERIA_RULES.map((rule) => ({
    id: rule.id,
    label: rule.label,
    passed: text.length >= 20 && rule.patterns.some((pattern) => pattern.test(text)),
    tip: rule.tip,
  }));

  const passedCount = criteria.filter((c) => c.passed).length;
  const wordBonus = text.length > 0 ? Math.min(8, Math.floor(text.split(/\s+/).length / 22)) : 0;
  const rawScore = passedCount === 0 ? 0 : Math.min(100, passedCount * 9 + wordBonus + (text.length > 180 ? 2 : 0));
  const score = Math.min(100, Math.max(0, rawScore));

  const recommendedCompliance = detectCompliance(text);
  const resource = deriveResourceSlug(text);
  const estimatedStories = Math.max(4, passedCount * 2 + (text.length > 300 ? 2 : 0));
  const estimatedEndpoints = Math.max(6, estimatedStories * 2 + 4);
  const estimatedTestCases = Math.max(40, estimatedEndpoints * 14);

  const missingTips = criteria.filter((c) => !c.passed).map((c) => c.tip);

  return {
    score,
    gateStatus: score >= 60 ? 'pass' : 'needs_work',
    passedCount,
    totalCriteria: criteria.length,
    criteria,
    recommendedCompliance,
    estimatedStories,
    estimatedEndpoints,
    estimatedTestCases,
    timelineLabel: score >= 60 ? '3–4 weeks' : 'Fix gaps first (1 day)',
    sampleStories: [
      { id: 'JIRA-101', title: `Capture and validate ${resource} intake fields`, priority: 'High' },
      { id: 'JIRA-102', title: `Apply role-based approvals and audit logging for ${resource}`, priority: 'High' },
      { id: 'JIRA-103', title: `Add automated error handling, retries & status alerts`, priority: 'Medium' },
    ],
    sampleEndpoints: [
      { method: 'POST', path: `/api/v1/${resource}`, summary: `Create new ${resource.slice(0, -1)} record` },
      { method: 'GET', path: `/api/v1/${resource}/:id`, summary: 'Fetch status & audit timeline' },
      { method: 'PATCH', path: `/api/v1/${resource}/:id/approve`, summary: 'Record human gate decision' },
    ],
    missingTips,
  };
}
