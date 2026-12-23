import {
  AGENTS,
  COMPLIANCE_PROFILES,
  DELIVERY_SCOPES,
  GATE_MODES,
  PIPELINE_STAGES,
  type AgentCategoryId,
  type AgentProfile,
  type CloudTargetId,
  type ComplianceId,
  type DeliveryScopeId,
  type GateModeId,
  type PipelineStage,
} from '../data/sdlcData';

export interface StageGateBehavior {
  mode: 'automated' | 'manual_approval' | 'policy_threshold';
  label: string;
  description: string;
}

export interface DeliveryEstimate {
  baselineWeeks: number;
  projectedWeeks: number;
  weeksSaved: number;
  compressionPercent: number;
  activeManualGates: number;
  automatedGates: number;
  owaspThreshold: number;
}

export interface DemoFormInput {
  fullName: string;
  workEmail: string;
  company: string;
  compliance: ComplianceId;
  gateMode: GateModeId;
  cloudTarget: CloudTargetId;
  notes: string;
}

export interface DemoFormValidation {
  valid: boolean;
  errors: Partial<Record<'fullName' | 'workEmail' | 'company', string>>;
}

export function filterAgents(
  category: AgentCategoryId,
  query: string,
  agents: AgentProfile[] = AGENTS,
): AgentProfile[] {
  const normalized = query.trim().toLowerCase();
  return agents.filter((agent) => {
    const matchesCategory = category === 'all' || agent.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    return (
      agent.name.toLowerCase().includes(normalized) ||
      agent.shortDescription.toLowerCase().includes(normalized) ||
      agent.output.toLowerCase().includes(normalized) ||
      agent.categoryLabel.toLowerCase().includes(normalized)
    );
  });
}

export function getStageGateBehavior(
  stage: PipelineStage,
  gateMode: GateModeId,
): StageGateBehavior {
  if (stage.gateKind === 'threshold') {
    return {
      mode: 'policy_threshold',
      label: 'Automated Gate',
      description: 'Evaluated deterministically by policy threshold; blocks progression on failure regardless of mode.',
    };
  }

  if (stage.gateKind === 'none') {
    return {
      mode: 'automated',
      label: 'Agent Stage',
      description: 'Executes autonomously with full input/output artifact logging to the immutable audit trail.',
    };
  }

  if (gateMode === 'full_hitl') {
    return {
      mode: 'manual_approval',
      label: 'Manual Approval',
      description: 'Full HITL pauses execution until a designated stakeholder reviews and signs off.',
    };
  }

  if (gateMode === 'semi_auto') {
    if (stage.gateKind === 'critical_hitl') {
      return {
        mode: 'manual_approval',
        label: 'Critical HITL',
        description: 'Semi-Auto keeps mandatory human approval on this high-impact checkpoint.',
      };
    }
    return {
      mode: 'automated',
      label: 'Auto-Approved',
      description: 'Progresses automatically in Semi-Auto mode once upstream QA and audit checks pass.',
    };
  }

  return {
    mode: 'automated',
    label: 'Full Auto',
    description: 'Zero manual pause in Full Auto mode; every decision remains logged in the audit ledger.',
  };
}

export function countActiveGates(
  gateMode: GateModeId,
  stages: PipelineStage[] = PIPELINE_STAGES,
): { manual: number; automatedThresholds: number; autoProgressed: number } {
  let manual = 0;
  let automatedThresholds = 0;
  let autoProgressed = 0;

  for (const stage of stages) {
    if (stage.gateKind === 'none') {
      continue;
    }
    const behavior = getStageGateBehavior(stage, gateMode);
    if (behavior.mode === 'manual_approval') {
      manual += 1;
    } else if (behavior.mode === 'policy_threshold') {
      automatedThresholds += 1;
    } else {
      autoProgressed += 1;
    }
  }

  return { manual, automatedThresholds, autoProgressed };
}

export function estimateDelivery(
  scopeId: DeliveryScopeId,
  complianceId: ComplianceId,
  gateModeId: GateModeId,
): DeliveryEstimate {
  const scope = DELIVERY_SCOPES.find((s) => s.id === scopeId) ?? DELIVERY_SCOPES[1];
  const compliance =
    COMPLIANCE_PROFILES.find((c) => c.id === complianceId) ?? COMPLIANCE_PROFILES[0];
  const mode = GATE_MODES.find((g) => g.id === gateModeId) ?? GATE_MODES[0];

  const rawProjected = (scope.neluviBaseWeeks + compliance.weekOverhead) * mode.speedMultiplier;
  const projectedWeeks = Math.max(1.5, Math.round(rawProjected * 10) / 10);
  const weeksSaved = Math.max(0, Math.round((scope.baselineWeeks - projectedWeeks) * 10) / 10);
  const compressionPercent = Math.round((weeksSaved / scope.baselineWeeks) * 100);
  const gates = countActiveGates(gateModeId);

  return {
    baselineWeeks: scope.baselineWeeks,
    projectedWeeks,
    weeksSaved,
    compressionPercent,
    activeManualGates: gates.manual,
    automatedGates: gates.automatedThresholds + gates.autoProgressed,
    owaspThreshold: compliance.owaspMinScore,
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateDemoForm(input: DemoFormInput): DemoFormValidation {
  const errors: DemoFormValidation['errors'] = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const trimmedEmail = input.workEmail.trim();
  if (!trimmedEmail) {
    errors.workEmail = 'Please enter your work email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.workEmail = 'Please enter a valid email address.';
  }

  if (input.company.trim().length < 2) {
    errors.company = 'Please enter your company or team name.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
