export type GateModeId = 'full_hitl' | 'semi_auto' | 'full_auto';

export type ComplianceId =
  | 'standard'
  | 'bfsi'
  | 'hipaa'
  | 'soc2'
  | 'pci_dss'
  | 'fedramp'
  | 'iso27001'
  | 'tisax'
  | 'custom';

export type CloudTargetId = 'aks' | 'eks' | 'gke' | 'on_prem';

export type AgentCategoryId = 'all' | 'discovery' | 'quality' | 'build' | 'operations';

export type StageGateKind = 'none' | 'threshold' | 'critical_hitl' | 'standard_hitl';

export type DeliveryScopeId = 'microservice' | 'enterprise_app' | 'regulated_platform';

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export interface PipelineStage {
  id: string;
  order: number;
  name: string;
  phase: string;
  phaseIndex: number;
  ownerAgent: string;
  gateKind: StageGateKind;
  summary: string;
  inputArtifact: string;
  outputArtifact: string;
  durationLabel: string;
}

export interface AgentProfile {
  id: string;
  index: string;
  name: string;
  category: Exclude<AgentCategoryId, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  scope: string;
  input: string;
  output: string;
  guardrail: string;
  optional?: boolean;
}

export interface TraceabilityArtifact {
  id: string;
  stageLabel: string;
  artifactType: string;
  refId: string;
  title: string;
  owner: string;
  summary: string;
  snippet: string;
}

export interface CapabilityPillar {
  index: string;
  title: string;
  summary: string;
  highlight: string;
}

export interface ComplianceProfile {
  id: ComplianceId;
  name: string;
  sector: string;
  owaspMinScore: number;
  auditRetention: string;
  recommendedGateMode: GateModeId;
  weekOverhead: number;
  controls: string[];
}

export interface GateModeConfig {
  id: GateModeId;
  name: string;
  shortLabel: string;
  summary: string;
  speedMultiplier: number;
}

export interface CloudTargetConfig {
  id: CloudTargetId;
  name: string;
  provider: string;
  orchestration: string;
  packaging: string;
  gitWorkflow: string;
  deploymentNote: string;
  estimatedSetup: string;
}

export interface DeliveryScopeConfig {
  id: DeliveryScopeId;
  name: string;
  baselineWeeks: number;
  neluviBaseWeeks: number;
  summary: string;
}

export const HERO_METRICS: HeroMetric[] = [
  { value: '192', label: 'API Endpoints', detail: 'OpenAPI 3.0 documented' },
  { value: '4,294+', label: 'Tests · 0 Failures', detail: 'Automated verification suite' },
  { value: '15', label: 'Specialised AI Agents', detail: 'Scoped, prompt-isolated' },
  { value: '8+', label: 'HITL Checkpoints', detail: 'Configurable approval gates' },
  { value: '9', label: 'Compliance Profiles', detail: 'OWASP scoring built in' },
];

export const PROBLEM_POINTS = [
  {
    title: '12-Week Average Cycle',
    description:
      'Repeated manual handoffs between architect, dev, and DevOps silos. BRD-to-code traceability lost mid-project.',
  },
  {
    title: 'Compliance Gaps',
    description:
      'No full audit trail from requirement to deploy. OWASP, BFSI, HIPAA compliance applied inconsistently.',
  },
] as const;

export const PROBLEM_BENCHMARKS = [
  {
    figure: '70%',
    claim: 'of enterprise projects miss deadlines',
    source: 'Standish Group CHAOS Report, 2023',
  },
  {
    figure: '$2.8M',
    claim: 'average cost overrun per project',
    source: 'McKinsey & Company, 2023',
  },
] as const;

export const DELIVERY_SCOPES: DeliveryScopeConfig[] = [
  {
    id: 'microservice',
    name: 'Focused Service Module',
    baselineWeeks: 8,
    neluviBaseWeeks: 2.2,
    summary: 'Single bounded service, 15–30 API endpoints, core CI/CD manifest.',
  },
  {
    id: 'enterprise_app',
    name: 'Core Enterprise Application',
    baselineWeeks: 12,
    neluviBaseWeeks: 3.2,
    summary: 'Full-stack product, multi-role access, complete FRD and test suite.',
  },
  {
    id: 'regulated_platform',
    name: 'Regulated Multi-Cloud Platform',
    baselineWeeks: 18,
    neluviBaseWeeks: 4.5,
    summary: 'Strict compliance audit logs, Helm deployment, multi-environment rollout.',
  },
];

export const GATE_MODES: GateModeConfig[] = [
  {
    id: 'full_hitl',
    name: 'Full HITL',
    shortLabel: 'All gates manual',
    summary: 'Human approval required at every specification, review, planning, and deployment checkpoint.',
    speedMultiplier: 1.08,
  },
  {
    id: 'semi_auto',
    name: 'Semi-Auto',
    shortLabel: 'Critical gates only',
    summary: 'Automated progression through routine drafts with mandatory human sign-off on BRD threshold, FRD, and production deploy.',
    speedMultiplier: 0.94,
  },
  {
    id: 'full_auto',
    name: 'Full Auto',
    shortLabel: 'No manual gates',
    summary: 'Continuous automated execution through sandbox and UAT with automated quality thresholds guarding progression.',
    speedMultiplier: 0.8,
  },
];

export const PIPELINE_PHASES = [
  { index: 1, name: 'Intake & Discovery', stagesCount: 5 },
  { index: 2, name: 'Specification & Review', stagesCount: 6 },
  { index: 3, name: 'Design & Planning', stagesCount: 3 },
  { index: 4, name: 'Build & Verification', stagesCount: 3 },
  { index: 5, name: 'Release & Governance', stagesCount: 4 },
] as const;

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'brd-upload',
    order: 1,
    name: 'BRD Upload',
    phase: 'Intake & Discovery',
    phaseIndex: 1,
    ownerAgent: 'Intake Gateway',
    gateKind: 'none',
    summary: 'Ingests structured or unstructured business requirement documents and initializes an immutable traceability ledger.',
    inputArtifact: 'Business Requirement Document (.docx / .pdf / .md)',
    outputArtifact: 'Normalized Requirement Corpus & Run ID',
    durationLabel: '5 min',
  },
  {
    id: 'brd-quality',
    order: 2,
    name: 'BRD Quality Agent',
    phase: 'Intake & Discovery',
    phaseIndex: 1,
    ownerAgent: 'BRD Quality Agent',
    gateKind: 'none',
    summary: 'Evaluates requirement clarity, completeness, scope boundaries, and testability across 10 weighted criteria (0–100).',
    inputArtifact: 'Normalized Requirement Corpus',
    outputArtifact: '10-Criteria Quality Scorecard & Remediation Notes',
    durationLabel: '4 min',
  },
  {
    id: 'score-gate',
    order: 3,
    name: 'Score ≥ 60 Gate',
    phase: 'Intake & Discovery',
    phaseIndex: 1,
    ownerAgent: 'Policy Engine',
    gateKind: 'threshold',
    summary: 'Blocks downstream spend automatically if the BRD scores below 60, returning actionable gaps to stakeholders.',
    inputArtifact: '10-Criteria Quality Scorecard',
    outputArtifact: 'Gate Clearance Token or Remediation Report',
    durationLabel: 'Instant',
  },
  {
    id: 'analyst-agent',
    order: 4,
    name: 'Analyst Agent',
    phase: 'Intake & Discovery',
    phaseIndex: 1,
    ownerAgent: 'Analyst Agent',
    gateKind: 'none',
    summary: 'Decomposes approved BRD requirements into Jira-ready epics, user stories, story point estimates, and acceptance criteria.',
    inputArtifact: 'Cleared BRD Corpus',
    outputArtifact: 'Jira Epics, Stories & Acceptance Matrix',
    durationLabel: '12 min',
  },
  {
    id: 'hitl-gate-1',
    order: 5,
    name: 'HITL Gate 1',
    phase: 'Intake & Discovery',
    phaseIndex: 1,
    ownerAgent: 'Product Lead Review',
    gateKind: 'critical_hitl',
    summary: 'Product owners inspect decomposed user stories, adjust scope priorities, and approve baseline requirements.',
    inputArtifact: 'Jira Epics & Acceptance Matrix',
    outputArtifact: 'Signed Backlog Baseline',
    durationLabel: 'Review window',
  },
  {
    id: 'frd-agent',
    order: 6,
    name: 'FRD Agent',
    phase: 'Specification & Review',
    phaseIndex: 2,
    ownerAgent: 'FRD Agent',
    gateKind: 'none',
    summary: 'Transforms approved user stories into a structured Functional Requirements Document with bi-directional traceability.',
    inputArtifact: 'Signed Backlog Baseline',
    outputArtifact: 'Functional Requirements Document & Traceability Matrix',
    durationLabel: '18 min',
  },
  {
    id: 'judge-agent',
    order: 7,
    name: 'Judge Agent',
    phase: 'Specification & Review',
    phaseIndex: 2,
    ownerAgent: 'Judge Agent',
    gateKind: 'none',
    summary: 'Audits FRD output for ambiguity, missing non-functional requirements, and untestable clauses with pass/fail verdicts.',
    inputArtifact: 'Functional Requirements Document',
    outputArtifact: 'Structured Pass/Fail Audit Report',
    durationLabel: '8 min',
  },
  {
    id: 'hitl-gate-2',
    order: 8,
    name: 'HITL Gate 2',
    phase: 'Specification & Review',
    phaseIndex: 2,
    ownerAgent: 'Architecture Review',
    gateKind: 'standard_hitl',
    summary: 'Solution architects verify the functional specification and Judge Agent findings before test authoring begins.',
    inputArtifact: 'FRD + Judge Audit Report',
    outputArtifact: 'Approved Functional Specification',
    durationLabel: 'Review window',
  },
  {
    id: 'tdd-agent',
    order: 9,
    name: 'TDD Agent',
    phase: 'Specification & Review',
    phaseIndex: 2,
    ownerAgent: 'TDD Agent',
    gateKind: 'none',
    summary: 'Generates unit, integration, end-to-end, and boundary edge-case test specifications ahead of implementation.',
    inputArtifact: 'Approved Functional Specification',
    outputArtifact: 'Pre-Code TDD Suite Specification',
    durationLabel: '16 min',
  },
  {
    id: 'critic-agent',
    order: 10,
    name: 'Critic Agent',
    phase: 'Specification & Review',
    phaseIndex: 2,
    ownerAgent: 'Critic Agent',
    gateKind: 'none',
    summary: 'Adversarially challenges the TDD suite to surface coverage blind spots, concurrency risks, and anti-patterns.',
    inputArtifact: 'Pre-Code TDD Suite Specification',
    outputArtifact: 'Coverage Gap & Risk Findings',
    durationLabel: '10 min',
  },
  {
    id: 'hitl-gate-3',
    order: 11,
    name: 'HITL Gate 3',
    phase: 'Specification & Review',
    phaseIndex: 2,
    ownerAgent: 'QA Lead Review',
    gateKind: 'standard_hitl',
    summary: 'QA leads confirm adversarial test coverage and approve contract generation against compliance criteria.',
    inputArtifact: 'Reviewed TDD Specification',
    outputArtifact: 'Locked Verification Blueprint',
    durationLabel: 'Review window',
  },
  {
    id: 'swagger-spec',
    order: 12,
    name: 'Swagger Spec',
    phase: 'Design & Planning',
    phaseIndex: 3,
    ownerAgent: 'Swagger Spec Agent',
    gateKind: 'standard_hitl',
    summary: 'Compiles a complete OpenAPI 3.0 contract from the FRD with typed request/response schemas and auth definitions.',
    inputArtifact: 'Approved FRD & TDD Blueprint',
    outputArtifact: 'OpenAPI 3.0 YAML/JSON Contract',
    durationLabel: '15 min',
  },
  {
    id: 'ui-workflow',
    order: 13,
    name: 'UI Workflow',
    phase: 'Design & Planning',
    phaseIndex: 3,
    ownerAgent: 'UI Workflow Agent',
    gateKind: 'standard_hitl',
    summary: 'Optional stage producing interface wireframes and user journey flow diagrams derived directly from the OpenAPI contract.',
    inputArtifact: 'OpenAPI 3.0 Contract',
    outputArtifact: 'Wireframe Flows & Screen Inventory',
    durationLabel: '14 min (opt)',
  },
  {
    id: 'phase-planner',
    order: 14,
    name: 'Phase Planner',
    phase: 'Design & Planning',
    phaseIndex: 3,
    ownerAgent: 'Phase Planner Agent',
    gateKind: 'standard_hitl',
    summary: 'Slices delivery into sequenced engineering phases with dependency graphs, effort estimates, and risk checkpoints.',
    inputArtifact: 'Contract + Optional UI Flows',
    outputArtifact: 'Phased Execution Plan & DAG',
    durationLabel: '11 min',
  },
  {
    id: 'phase-coder',
    order: 15,
    name: 'Phase Coder',
    phase: 'Build & Verification',
    phaseIndex: 4,
    ownerAgent: 'Phase Coder Agent',
    gateKind: 'standard_hitl',
    summary: 'Writes modular production code phase by phase strictly adhering to the OpenAPI contract and pre-authored TDD cases.',
    inputArtifact: 'Phased Execution Plan & TDD Cases',
    outputArtifact: 'Typed Source Repository & Commit Tree',
    durationLabel: 'Iterative',
  },
  {
    id: 'sandbox-qa',
    order: 16,
    name: 'Sandbox + QA',
    phase: 'Build & Verification',
    phaseIndex: 4,
    ownerAgent: 'Quality Agent',
    gateKind: 'threshold',
    summary: 'Executes static analysis, OWASP vulnerability scoring, and full automated test suites inside an isolated sandbox.',
    inputArtifact: 'Source Repository + Test Suite',
    outputArtifact: 'QA Verification & OWASP Security Report',
    durationLabel: '20 min',
  },
  {
    id: 'devops-agent',
    order: 17,
    name: 'DevOps Agent',
    phase: 'Build & Verification',
    phaseIndex: 4,
    ownerAgent: 'DevOps Agent',
    gateKind: 'none',
    summary: 'Generates hardened Dockerfiles, Kubernetes Helm charts, GitHub CI/CD pipelines, and environment manifests.',
    inputArtifact: 'Verified Repository & Target Cloud',
    outputArtifact: 'Docker, Helm & CI/CD Manifests',
    durationLabel: '9 min',
  },
  {
    id: 'deploy-gate',
    order: 18,
    name: 'Deploy Gate',
    phase: 'Release & Governance',
    phaseIndex: 5,
    ownerAgent: 'Release Manager',
    gateKind: 'critical_hitl',
    summary: 'Final pre-release approval verifying immutable audit logs, OWASP pass status, and rollback readiness.',
    inputArtifact: 'Signed QA Report & Helm Package',
    outputArtifact: 'Production Release Authorization',
    durationLabel: 'Review window',
  },
  {
    id: 'dev-uat',
    order: 19,
    name: 'DEV / UAT',
    phase: 'Release & Governance',
    phaseIndex: 5,
    ownerAgent: 'Deploy Agent',
    gateKind: 'standard_hitl',
    summary: 'Provisions staging environments via GitHub-mandatory pipelines for stakeholder acceptance testing and smoke checks.',
    inputArtifact: 'Authorized Release Artifacts',
    outputArtifact: 'Live DEV/UAT Environments & Smoke Results',
    durationLabel: '14 min',
  },
  {
    id: 'infra-advisor',
    order: 20,
    name: 'Infra Advisor',
    phase: 'Release & Governance',
    phaseIndex: 5,
    ownerAgent: 'Infra Advisor Agent',
    gateKind: 'none',
    summary: 'Models node sizing, autoscaling limits, redundancy topology, and monthly cloud cost across AKS, EKS, and GKE.',
    inputArtifact: 'Load Profile & Cloud Target',
    outputArtifact: 'Topology Blueprint & Cost Estimate',
    durationLabel: '6 min',
  },
  {
    id: 'deploy-prod',
    order: 21,
    name: 'Deploy PROD',
    phase: 'Release & Governance',
    phaseIndex: 5,
    ownerAgent: 'Deploy Agent',
    gateKind: 'critical_hitl',
    summary: 'Executes controlled production deployment with health probes, automatic rollback triggers, and post-deploy verification.',
    inputArtifact: 'UAT Sign-Off & Infra Topology',
    outputArtifact: 'Live Production Release & Audit Snapshot',
    durationLabel: '10 min',
  },
];

export const AGENT_CATEGORIES: { id: AgentCategoryId; label: string }[] = [
  { id: 'all', label: 'All Agents' },
  { id: 'discovery', label: 'Discovery & Specs' },
  { id: 'quality', label: 'Quality & Review' },
  { id: 'build', label: 'Build & Delivery' },
  { id: 'operations', label: 'Operations' },
];

export const AGENTS: AgentProfile[] = [
  {
    id: 'brd-quality',
    index: '01',
    name: 'BRD Quality Agent',
    category: 'discovery',
    categoryLabel: 'Discovery & Specs',
    shortDescription: 'Scores BRD on 10 criteria (0–100). Blocks pipeline if < 60. Generates improvement suggestions.',
    scope: 'Validates clarity, non-functional depth, acceptance boundaries, and compliance readiness before downstream agents run.',
    input: 'Uploaded BRD document',
    output: 'Weighted 0–100 scorecard & gap list',
    guardrail: 'Hard block below score 60',
  },
  {
    id: 'analyst',
    index: '02',
    name: 'Analyst Agent',
    category: 'discovery',
    categoryLabel: 'Discovery & Specs',
    shortDescription: 'Decomposes BRD into Jira-ready user stories with story points, epics, and acceptance criteria.',
    scope: 'Creates structured product backlogs preserving parent requirement IDs across every generated story.',
    input: 'Cleared BRD corpus',
    output: 'Jira epics, stories, and story points',
    guardrail: '100% BRD ID linkage',
  },
  {
    id: 'frd',
    index: '03',
    name: 'FRD Agent',
    category: 'discovery',
    categoryLabel: 'Discovery & Specs',
    shortDescription: 'Transforms user stories into a full Functional Requirements Document with traceability matrix.',
    scope: 'Authors business rules, validation states, error conditions, and integration boundaries in deterministic sections.',
    input: 'Approved user stories',
    output: 'Full FRD & traceability matrix',
    guardrail: 'Bi-directional story-to-FRD mapping',
  },
  {
    id: 'judge',
    index: '04',
    name: 'Judge Agent',
    category: 'quality',
    categoryLabel: 'Quality & Review',
    shortDescription: 'Validates FRD completeness, ambiguity, and testability. Returns structured pass/fail with explanations.',
    scope: 'Prevents vague phrases, missing failure states, or contradictory authorization rules from reaching code generation.',
    input: 'Draft FRD',
    output: 'Pass/fail audit verdict & clause notes',
    guardrail: 'Zero unresolved high-severity ambiguities',
  },
  {
    id: 'tdd',
    index: '05',
    name: 'TDD Agent',
    category: 'quality',
    categoryLabel: 'Quality & Review',
    shortDescription: 'Generates test cases before code — unit, integration, E2E, edge cases from the FRD.',
    scope: 'Establishes verifiable behavioral contracts before any implementation file is authored.',
    input: 'Judge-approved FRD',
    output: 'Unit, integration, and E2E test specifications',
    guardrail: 'Tests authored prior to implementation',
  },
  {
    id: 'critic',
    index: '06',
    name: 'Critic Agent',
    category: 'quality',
    categoryLabel: 'Quality & Review',
    shortDescription: 'Adversarially reviews TDD output for coverage gaps, missing edge cases, and anti-patterns.',
    scope: 'Stress-tests the test plan against race conditions, boundary inputs, auth bypasses, and brittle assertions.',
    input: 'Pre-code TDD suite',
    output: 'Adversarial coverage review & patched cases',
    guardrail: 'Mandatory coverage gap check',
  },
  {
    id: 'swagger-spec',
    index: '07',
    name: 'Swagger Spec Agent',
    category: 'discovery',
    categoryLabel: 'Discovery & Specs',
    shortDescription: 'Generates full OpenAPI 3.0 specification from FRD with request/response schemas.',
    scope: 'Defines typed endpoints, pagination models, status codes, and security schemes shared across frontend and backend.',
    input: 'FRD & approved test contracts',
    output: 'OpenAPI 3.0 specification',
    guardrail: 'Strict schema validation check',
  },
  {
    id: 'ui-workflow',
    index: '08',
    name: 'UI Workflow Agent',
    category: 'discovery',
    categoryLabel: 'Discovery & Specs',
    shortDescription: 'Optional agent that generates UI wireframes and user flow diagrams from Swagger spec.',
    scope: 'Bridges backend contracts and stakeholder expectations with screen inventories and interaction flows.',
    input: 'OpenAPI 3.0 specification',
    output: 'UI wireframes & flow diagrams',
    guardrail: 'Optional — toggleable per run',
    optional: true,
  },
  {
    id: 'phase-planner',
    index: '09',
    name: 'Phase Planner Agent',
    category: 'build',
    categoryLabel: 'Build & Delivery',
    shortDescription: 'Breaks the project into delivery phases with effort estimates, dependencies, and risks.',
    scope: 'Sequences database, API, security, and UI milestones into independently verifiable pull-request increments.',
    input: 'OpenAPI spec & optional UI flows',
    output: 'Phased execution plan & dependency map',
    guardrail: 'Acyclic dependency verification',
  },
  {
    id: 'phase-coder',
    index: '10',
    name: 'Phase Coder Agent',
    category: 'build',
    categoryLabel: 'Build & Delivery',
    shortDescription: 'Generates production-quality code per phase, following the Swagger spec and TDD cases.',
    scope: 'Implements scoped modules incrementally with strict typing, validation, and contract alignment.',
    input: 'Phase plan, Swagger spec & TDD suite',
    output: 'Production code modules per phase',
    guardrail: 'Contract and test conformance',
  },
  {
    id: 'quality',
    index: '11',
    name: 'Quality Agent',
    category: 'quality',
    categoryLabel: 'Quality & Review',
    shortDescription: 'Runs generated code through static analysis, OWASP checks, and test execution in sandbox.',
    scope: 'Verifies build health, dependency safety, and compliance thresholds before any deployment artifact is packaged.',
    input: 'Phase code repository',
    output: 'Static analysis, OWASP score & test log',
    guardrail: 'Isolated sandbox execution',
  },
  {
    id: 'devops',
    index: '12',
    name: 'DevOps Agent',
    category: 'build',
    categoryLabel: 'Build & Delivery',
    shortDescription: 'Generates Dockerfiles, Kubernetes Helm charts, CI/CD pipelines, and deployment manifests.',
    scope: 'Standardizes container hardening, secrets references, and GitHub-mandatory release automation.',
    input: 'Verified source repository',
    output: 'Dockerfile, Helm chart & CI/CD pipeline',
    guardrail: 'GitHub-mandatory deployment policy',
  },
  {
    id: 'infra-advisor',
    index: '13',
    name: 'Infra Advisor Agent',
    category: 'operations',
    categoryLabel: 'Operations',
    shortDescription: 'Recommends cloud infra configuration with cost estimates for AKS, EKS, and GKE.',
    scope: 'Balances throughput, regional redundancy, and compliance residency against projected cloud spend.',
    input: 'Traffic profile & compliance target',
    output: 'Cluster blueprint & monthly cost model',
    guardrail: 'Cloud-target parity check',
  },
  {
    id: 'deploy',
    index: '14',
    name: 'Deploy Agent',
    category: 'operations',
    categoryLabel: 'Operations',
    shortDescription: 'Executes final production deployment with health checks, rollback triggers, and smoke tests.',
    scope: 'Promotes approved images across DEV, UAT, and PROD with automated rollback if probes degrade.',
    input: 'Approved Helm chart & release token',
    output: 'Live deployment & smoke verification',
    guardrail: 'Automated rollback trigger enabled',
  },
  {
    id: 'bug-fix',
    index: '15',
    name: 'Bug-Fix Agent',
    category: 'operations',
    categoryLabel: 'Operations',
    shortDescription: 'Diagnoses test failures post-deploy, proposes fixes, and re-runs the QA pipeline automatically.',
    scope: 'Correlates failing smoke or regression assertions with source commits and submits validated patch proposals.',
    input: 'Post-deploy failure telemetry & logs',
    output: 'Scoped patch & re-verified QA run',
    guardrail: 'Re-passes full QA gate before merge',
  },
];

export const TRACEABILITY_SAMPLE: TraceabilityArtifact[] = [
  {
    id: 'trace-brd',
    stageLabel: 'BRD',
    artifactType: 'Business Requirement',
    refId: 'BRD-104',
    title: 'Multi-Currency Settlement Approval',
    owner: 'Intake Gateway · Quality Score 84/100',
    summary: 'Finance teams require dual approval for cross-border disbursements exceeding $50,000 USD equivalent, logged immutably.',
    snippet: `REQ-104: Cross-border disbursements > $50,000 USD equiv.
MUST require two distinct approvers before clearing.
Audit log retention: 7 years (BFSI / SOC 2 baseline).
SLA: Approval dispatch latency <= 2s P95.`,
  },
  {
    id: 'trace-jira',
    stageLabel: 'Jira',
    artifactType: 'User Story',
    refId: 'PAY-218',
    title: 'Enforce Dual-Control Threshold on Payouts',
    owner: 'Analyst Agent · 5 Story Points',
    summary: 'As a Treasury Approver, I can review and co-sign high-value FX disbursements so no single actor releases funds.',
    snippet: `Epic: Treasury Controls (EPIC-12)
Story: PAY-218 -> Parent: BRD-104
AC1: Payout >= 50000.00 sets status = PENDING_DUAL_APPROVAL
AC2: Second approver ID must != initiator ID`,
  },
  {
    id: 'trace-frd',
    stageLabel: 'FRD',
    artifactType: 'Functional Spec',
    refId: 'FRD-4.2',
    title: 'FX Approval State Machine & Guardrails',
    owner: 'FRD Agent · Judge Agent: Passed',
    summary: 'Formalizes transitions, idempotency keys, FX conversion snapshot rules, and 403 error responses on self-approval.',
    snippet: `State: DRAFT -> PENDING_PRIMARY -> PENDING_SECONDARY -> RELEASED
Guard: actor.id !== payout.primaryApproverId (else HTTP 403)
Snapshot: Lock spot FX rate at initiation timestamp (UTC)
Event: Append immutable AuditRecord(hash, prevHash, actor)`,
  },
  {
    id: 'trace-tdd',
    stageLabel: 'TDD',
    artifactType: 'Pre-Code Test Spec',
    refId: 'TDD-218-C',
    title: 'Prevent Self-Co-Sign & Stale FX Replay',
    owner: 'TDD Agent · Critic Agent: Reviewed',
    summary: 'Pre-authored negative integration test asserting rejection when the same principal submits both approval signatures.',
    snippet: `test('rejects self dual-approval on $50k+ payout', async () => {
  const payout = await createPayout({ amountUsd: 62500 });
  await approve(payout.id, { actorId: 'usr_fin_01' });
  const res = await approve(payout.id, { actorId: 'usr_fin_01' });
  assert.equal(res.status, 403);
  assert.equal(res.body.code, 'SELF_APPROVAL_FORBIDDEN');
});`,
  },
  {
    id: 'trace-openapi',
    stageLabel: 'OpenAPI',
    artifactType: 'Swagger 3.0 Schema',
    refId: 'POST /v1/payouts/{id}/approve',
    title: 'Payout Approval Contract',
    owner: 'Swagger Spec Agent',
    summary: 'Typed REST contract shared between backend phase coder, automated QA runner, and optional UI workflow agent.',
    snippet: `post:
  operationId: approvePayout
  security: [{ bearerAuth: ['treasury:approve'] }]
  responses:
    '200': { description: 'Approval recorded' }
    '403': { description: 'Self-approval forbidden' }
    '409': { description: 'Idempotency conflict' }`,
  },
  {
    id: 'trace-helm',
    stageLabel: 'Deploy',
    artifactType: 'Helm & Audit Policy',
    refId: 'HELM-PAY-09',
    title: 'Multi-Cloud Rollout & Rollback Trigger',
    owner: 'DevOps Agent · Deploy Agent',
    summary: 'Hardened Kubernetes manifest with readiness probe, non-root runtime, and GitHub-mandatory promotion workflow.',
    snippet: `deploymentStrategy:
  rollingUpdate: { maxUnavailable: 0, maxSurge: 1 }
securityContext:
  runAsNonRoot: true
  readOnlyRootFilesystem: true
rollback:
  triggerErrorRatePct: 0.5`,
  },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    index: '01',
    title: '100% Audit Trail',
    highlight: 'BRD → Jira → Code → Deploy',
    summary: 'Every decision, token, and approval is immutably logged. BRD → Jira → Code → Deploy traceability guaranteed.',
  },
  {
    index: '02',
    title: 'Configurable Human Control',
    highlight: '8+ HITL Checkpoints',
    summary: '8+ HITL checkpoints across design, Swagger review, optional UI review, phase planning, coding, and deploy approvals.',
  },
  {
    index: '03',
    title: 'Multi-Cloud Deploy',
    highlight: 'AKS · EKS · GKE · On-Premise',
    summary: 'Azure AKS, AWS EKS, GCP GKE — one-click, GitHub-mandatory Docker + Helm deployment with cost estimates.',
  },
  {
    index: '04',
    title: '9 Compliance Profiles',
    highlight: 'OWASP Scoring Built In',
    summary: 'Standard, BFSI, HIPAA, SOC 2, PCI-DSS, FedRAMP, ISO 27001, TISAX, and Custom. OWASP scoring built in.',
  },
];

export const COMPLIANCE_PROFILES: ComplianceProfile[] = [
  {
    id: 'standard',
    name: 'Standard',
    sector: 'General Enterprise',
    owaspMinScore: 80,
    auditRetention: '1 year',
    recommendedGateMode: 'semi_auto',
    weekOverhead: 0,
    controls: ['OWASP Top 10 static checks', 'Role-based approval logging', 'Dependency vulnerability scan'],
  },
  {
    id: 'bfsi',
    name: 'BFSI',
    sector: 'Banking & Financial Services',
    owaspMinScore: 92,
    auditRetention: '7 years',
    recommendedGateMode: 'full_hitl',
    weekOverhead: 0.5,
    controls: ['Maker-checker dual sign-off', 'Immutable transaction audit chain', 'PII masking in test fixtures'],
  },
  {
    id: 'hipaa',
    name: 'HIPAA',
    sector: 'Healthcare & Life Sciences',
    owaspMinScore: 90,
    auditRetention: '6 years',
    recommendedGateMode: 'full_hitl',
    weekOverhead: 0.5,
    controls: ['PHI boundary verification', 'Encryption-in-transit/at-rest checks', 'Least-privilege RBAC assertions'],
  },
  {
    id: 'soc2',
    name: 'SOC 2',
    sector: 'SaaS & Cloud Providers',
    owaspMinScore: 88,
    auditRetention: '3 years',
    recommendedGateMode: 'semi_auto',
    weekOverhead: 0.25,
    controls: ['Change-management evidence pack', 'GitHub PR approval lineage', 'Automated access review logs'],
  },
  {
    id: 'pci_dss',
    name: 'PCI-DSS',
    sector: 'Payments & Commerce',
    owaspMinScore: 94,
    auditRetention: '5 years',
    recommendedGateMode: 'full_hitl',
    weekOverhead: 0.6,
    controls: ['Cardholder data scope isolation', 'Hardened container image scanning', 'Zero hardcoded secret enforcement'],
  },
  {
    id: 'fedramp',
    name: 'FedRAMP',
    sector: 'Public Sector & Defense',
    owaspMinScore: 95,
    auditRetention: '7 years',
    recommendedGateMode: 'full_hitl',
    weekOverhead: 0.8,
    controls: ['Continuous security posture checks', 'Strict FIPS-compatible crypto profiles', 'Multi-stage change authorization'],
  },
  {
    id: 'iso27001',
    name: 'ISO 27001',
    sector: 'Global ISMS Standard',
    owaspMinScore: 88,
    auditRetention: '5 years',
    recommendedGateMode: 'semi_auto',
    weekOverhead: 0.3,
    controls: ['Risk treatment traceability', 'Documented secure coding gates', 'Supplier & SBOM inventory'],
  },
  {
    id: 'tisax',
    name: 'TISAX',
    sector: 'Automotive Supply Chain',
    owaspMinScore: 90,
    auditRetention: '5 years',
    recommendedGateMode: 'full_hitl',
    weekOverhead: 0.4,
    controls: ['Prototype data access controls', 'Segregated environment manifests', 'Information security audit export'],
  },
  {
    id: 'custom',
    name: 'Custom',
    sector: 'Tailored Internal Policy',
    owaspMinScore: 85,
    auditRetention: 'Configurable',
    recommendedGateMode: 'semi_auto',
    weekOverhead: 0.2,
    controls: ['Custom BRD scoring rubric weights', 'Bring-your-own policy thresholds', 'Enterprise SSO & webhook hooks'],
  },
];

export const CLOUD_TARGETS: CloudTargetConfig[] = [
  {
    id: 'aks',
    name: 'Azure AKS',
    provider: 'Microsoft Azure',
    orchestration: 'Managed Kubernetes (AKS)',
    packaging: 'Hardened Docker + Helm v3',
    gitWorkflow: 'GitHub Actions mandatory promotion',
    deploymentNote: 'Integrated with Azure Container Registry, Key Vault secrets mapping, and VNet ingress rules.',
    estimatedSetup: '15–20 min cluster bootstrap',
  },
  {
    id: 'eks',
    name: 'AWS EKS',
    provider: 'Amazon Web Services',
    orchestration: 'Elastic Kubernetes Service (EKS)',
    packaging: 'Hardened Docker + Helm v3',
    gitWorkflow: 'GitHub Actions mandatory promotion',
    deploymentNote: 'IAM Roles for Service Accounts (IRSA), ECR scanning, and multi-AZ load balancing blueprints.',
    estimatedSetup: '18–25 min cluster bootstrap',
  },
  {
    id: 'gke',
    name: 'GCP GKE',
    provider: 'Google Cloud',
    orchestration: 'Google Kubernetes Engine (GKE)',
    packaging: 'Hardened Docker + Helm v3',
    gitWorkflow: 'GitHub Actions mandatory promotion',
    deploymentNote: 'Workload Identity federation, Artifact Registry signing, and Autopilot cost-sizing recommendations.',
    estimatedSetup: '12–18 min cluster bootstrap',
  },
  {
    id: 'on_prem',
    name: 'On-Premise',
    provider: 'Private Data Center',
    orchestration: 'Self-Managed Kubernetes / OpenShift',
    packaging: 'Air-Gapped Container + Helm Bundle',
    gitWorkflow: 'GitHub Enterprise Server promotion',
    deploymentNote: 'Supports sovereign residency, internal artifact mirrors, and zero-egress compliance verification.',
    estimatedSetup: '30–45 min manifest handoff',
  },
];

export const NELUVI_PRODUCTS = [
  { name: 'Neluvi SDLC Studio', href: '#top', current: true },
  { name: 'Neluvi Sentinel', href: '#demo' },
  { name: 'Neluvi Sentimark', href: '#demo' },
  { name: 'Neluvi GEO', href: '#demo' },
  { name: 'Horizon-Unbiased', href: '#demo' },
  { name: 'Neluvi Aethelgard', href: '#demo' },
  { name: 'Prism-Nexsus', href: '#demo' },
] as const;
