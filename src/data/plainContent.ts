import type { ComplianceId } from './sdlcData';

export interface SimpleStep {
  num: string;
  label: string;
  title: string;
  plainDescription: string;
  example: string;
  accent: 'violet' | 'mint';
}

export const SIMPLE_FOUR_STEPS: SimpleStep[] = [
  {
    num: '01',
    label: 'Share Your Idea',
    title: 'Upload your business document',
    plainDescription:
      'Hand over your requirements doc (PDF, Word, or notes). Our quality checker scores clarity out of 100 and tells you what is missing before any time or budget is spent.',
    example: 'Think of it like a blueprint inspector checking plans before construction starts.',
    accent: 'mint',
  },
  {
    num: '02',
    label: 'Plan & Check',
    title: 'Clear tasks, designs & tests first',
    plainDescription:
      'AI specialists turn your document into bite-sized tasks, a detailed spec, API rules, and automated tests—then a separate AI reviewer double-checks for blind spots.',
    example: 'Like an architect and safety auditor signing off on every room before pouring concrete.',
    accent: 'violet',
  },
  {
    num: '03',
    label: 'Build & Test',
    title: 'Code built in a safe sandbox',
    plainDescription:
      'Coding agents build your software step by step against the approved plan, then run 4,294+ automated checks and security scans in an isolated testing room.',
    example: 'Every part is crash-tested in a lab before your customers ever see it.',
    accent: 'mint',
  },
  {
    num: '04',
    label: 'Review & Launch',
    title: 'Your team approves, cloud launches',
    plainDescription:
      'Your leaders approve key checkpoints, pick Azure, AWS, Google Cloud, or private servers, and go live with automatic rollback safety nets built in.',
    example: 'One-click launch with a built-in undo button if anything acts unusual.',
    accent: 'violet',
  },
];

export const AGENT_PLAIN_SUMMARY: Record<string, { role: string; plain: string }> = {
  'brd-quality': {
    role: 'Document Inspector',
    plain: 'Reads your project brief and grades it out of 100 so unclear goals get fixed on day one.',
  },
  analyst: {
    role: 'Task Planner',
    plain: 'Breaks a big project brief into small, clear to-do cards your team can track in Jira.',
  },
  frd: {
    role: 'Blueprint Writer',
    plain: 'Turns those tasks into a complete instruction book explaining every rule and screen.',
  },
  judge: {
    role: 'Clarity Referee',
    plain: 'Spots vague sentences or missing rules and marks them pass/fail before anyone writes code.',
  },
  tdd: {
    role: 'Test Writer',
    plain: 'Writes the grading checklist (tests) first so every feature proves it works from day one.',
  },
  critic: {
    role: 'Tough Reviewer',
    plain: 'Tries to poke holes in the test checklist to catch tricky bugs early.',
  },
  'swagger-spec': {
    role: 'API Designer',
    plain: 'Creates the clean contract showing how your app screens and servers talk to each other.',
  },
  'ui-workflow': {
    role: 'Screen Sketcher',
    plain: 'Optional helper that maps out user journeys and simple screen layouts before coding.',
  },
  'phase-planner': {
    role: 'Schedule Builder',
    plain: 'Organizes the build into safe weekly chunks so nothing depends on unfinished work.',
  },
  'phase-coder': {
    role: 'Software Builder',
    plain: 'Writes clean, production-ready code strictly following the approved blueprint and tests.',
  },
  quality: {
    role: 'Safety & QA Tester',
    plain: 'Runs all automated tests and security checks inside a locked sandbox environment.',
  },
  devops: {
    role: 'Packaging Specialist',
    plain: 'Wraps the finished app into neat, secure containers ready to ship to any cloud.',
  },
  'infra-advisor': {
    role: 'Cloud Cost Advisor',
    plain: 'Suggests the right server size and estimates monthly costs across major clouds.',
  },
  deploy: {
    role: 'Release Manager',
    plain: 'Launches the app live, checks its heartbeat, and rolls back automatically if needed.',
  },
  'bug-fix': {
    role: 'On-Call Fixer',
    plain: 'If a test fails after launch, diagnoses the cause, drafts a fix, and re-runs every check.',
  },
};

export const COMPLIANCE_PLAIN_SUMMARY: Record<ComplianceId, string> = {
  standard: 'Solid everyday security and tracking for normal business apps.',
  bfsi: 'Strict banking-level rules with two-person approvals and 7-year audit logs.',
  hipaa: 'Protects private patient and health data with strict access locks.',
  soc2: 'Proves to enterprise buyers that every software change is reviewed and tracked.',
  pci_dss: 'Extra safeguards for apps that handle credit cards and payments.',
  fedramp: 'Highest security posture built for government and public-sector systems.',
  iso27001: 'Internationally recognized security checklist for global organizations.',
  tisax: 'Specialized protection rules trusted across the automotive industry.',
  custom: 'Set your own internal scorecards, approval steps, and company rules.',
};

export interface ProductDetail {
  id: string;
  name: string;
  tagline: string;
  plainSummary: string;
  audience: string;
  highlights: string[];
  accent: 'violet' | 'mint';
  motif: 'grid' | 'shield' | 'pulse' | 'orbit' | 'prism' | 'layers' | 'compass';
  isCurrent?: boolean;
}

export const PRODUCT_SUITE_DETAILS: ProductDetail[] = [
  {
    id: 'sdlc-studio',
    name: 'Neluvi SDLC Studio',
    tagline: 'End-to-end AI software delivery platform',
    plainSummary:
      'Turns your business requirement document into tested, secure, cloud-ready software in 3–4 weeks instead of 12 using 15 coordinated AI specialists.',
    audience: 'Engineering, Product & Enterprise Delivery Teams',
    highlights: ['21 guided stages', '15 specialized AI agents', '9 compliance profiles'],
    accent: 'violet',
    motif: 'grid',
    isCurrent: true,
  },
  {
    id: 'sentinel',
    name: 'Neluvi Sentinel',
    tagline: 'Continuous monitoring & security guardrails',
    plainSummary:
      'Watches running systems and AI workflows around the clock to flag risky behavior, policy drift, or unexpected failures early.',
    audience: 'Security, Compliance & Platform Ops Teams',
    highlights: ['Policy enforcement', 'Real-time alerts', 'Audit-ready records'],
    accent: 'mint',
    motif: 'shield',
  },
  {
    id: 'sentimark',
    name: 'Neluvi Sentimark',
    tagline: 'Intelligent sentiment & market signals',
    plainSummary:
      'Turns customer feedback, reviews, and market chatter into clear themes so product and business teams know what to prioritize next.',
    audience: 'Product, CX & Growth Teams',
    highlights: ['Clear theme summaries', 'Trend tracking', 'Decision briefs'],
    accent: 'violet',
    motif: 'pulse',
  },
  {
    id: 'geo',
    name: 'Neluvi GEO',
    tagline: 'Generative search & visibility optimization',
    plainSummary:
      'Helps brands understand how modern AI search tools describe them and improve the clarity of their public content.',
    audience: 'Marketing, Brand & Content Leaders',
    highlights: ['AI visibility checks', 'Content clarity cues', 'Structured insights'],
    accent: 'mint',
    motif: 'orbit',
  },
  {
    id: 'horizon-unbiased',
    name: 'Horizon-Unbiased',
    tagline: 'Fairness & balanced AI evaluation',
    plainSummary:
      'Tests AI models and recommendations for hidden bias so enterprise decisions stay fair, transparent, and defensible.',
    audience: 'Risk, Governance & Responsible AI Teams',
    highlights: ['Bias diagnostics', 'Balanced scoring', 'Transparent reports'],
    accent: 'violet',
    motif: 'compass',
  },
  {
    id: 'aethelgard',
    name: 'Neluvi Aethelgard',
    tagline: 'Hardened enterprise defense & architecture',
    plainSummary:
      'Strengthens critical software systems with structured defense reviews, risk modeling, and resilient deployment blueprints.',
    audience: 'Enterprise Architects & Regulated Industries',
    highlights: ['Resilience reviews', 'Risk boundaries', 'Hardened patterns'],
    accent: 'mint',
    motif: 'layers',
  },
  {
    id: 'prism-nexsus',
    name: 'Prism-Nexsus',
    tagline: 'Connected multi-source intelligence hub',
    plainSummary:
      'Brings scattered enterprise data and insights into one clean view so teams spot patterns and act faster without juggling tools.',
    audience: 'Operations, Strategy & Analytics Teams',
    highlights: ['Unified view', 'Cross-team clarity', 'Actionable signals'],
    accent: 'violet',
    motif: 'prism',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const PLAIN_FAQS: FaqItem[] = [
  {
    question: 'Do we lose control when AI builds our software?',
    answer:
      'Never. You pick how hands-on you want to be: Full HITL asks a human to approve every major step, Semi-Auto pauses only for key milestones, and Full Auto still enforces automatic quality and security gates before anything goes live.',
  },
  {
    question: 'I am not an engineer—how do we start a project?',
    answer:
      'Just upload the same business requirement document (PDF, Word, or notes) you already share with your team. Neluvi grades its clarity, highlights missing details right away, and guides the entire plan step by step.',
  },
  {
    question: 'Where does our finished application run?',
    answer:
      'You own the output and run it wherever your company prefers: Microsoft Azure (AKS), Amazon Web Services (EKS), Google Cloud (GKE), or your own private data center with air-gapped packaging.',
  },
  {
    question: 'What happens during the live sandbox demo?',
    answer:
      'You can bring a real (or sample) project brief, pick your compliance standard and cloud target, and watch the 15 AI specialists produce user stories, specs, tests, API contracts, and deployment files inside an isolated private sandbox.',
  },
];

export const MARQUEE_ITEMS = [
  '12 Weeks → 3–4 Weeks',
  '15 Specialised AI Agents',
  '192 API Endpoints',
  '4,294+ Tests · 0 Failures',
  '8+ HITL Checkpoints',
  '9 Compliance Profiles',
  'Azure AKS · AWS EKS · GCP GKE · On-Premise',
  'OWASP Scoring Built In',
  '100% Audit Trail',
  'BRD → Jira → Code → Deploy',
];
