import { ArrowRight } from 'lucide-react';
import { ComplianceSection } from '../components/ComplianceSection';
import { PageIntroBanner, ScrollReveal } from '../components/MotionPrimitives';
import type { CloudTargetId, ComplianceId, GateModeId } from '../data/sdlcData';
import type { PageRoute } from '../utils/router';

interface SecurityPageProps {
  complianceId: ComplianceId;
  onComplianceChange: (id: ComplianceId) => void;
  cloudTargetId: CloudTargetId;
  onCloudTargetChange: (id: CloudTargetId) => void;
  gateModeId: GateModeId;
  onGateModeChange: (id: GateModeId) => void;
  onApplyAndRequestDemo: (recommendedGateMode: GateModeId) => void;
  onNavigate: (route: PageRoute) => void;
}

export function SecurityPage({
  complianceId,
  onComplianceChange,
  cloudTargetId,
  onCloudTargetChange,
  gateModeId,
  onGateModeChange,
  onApplyAndRequestDemo,
  onNavigate,
}: SecurityPageProps) {
  return (
    <div>
      <PageIntroBanner
        kicker="Security, Compliance & Cloud"
        title="Built for trust,"
        accentWord="ready for any cloud."
        subtitle="Pick your industry safety rules, decide how many human approvals you want, and choose where the finished software runs."
        plainNote="Think of compliance profiles like preset safety locks—pick banking, healthcare, payments, or standard and the right checks turn on automatically."
      />

      <div className="relative z-10 -mt-8 rounded-t-[28px] bg-[#F6F7FB] pb-6 pt-10 sm:rounded-t-[36px] sm:pt-12">
        <ComplianceSection
          complianceId={complianceId}
          onComplianceChange={onComplianceChange}
          cloudTargetId={cloudTargetId}
          onCloudTargetChange={onCloudTargetChange}
          gateModeId={gateModeId}
          onGateModeChange={onGateModeChange}
          onApplyAndRequestDemo={onApplyAndRequestDemo}
        />

        <ScrollReveal>
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-14 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B41D9]">
                Next Stop
              </div>
              <h3 className="mt-1 text-balance font-display text-2xl font-semibold text-[#0E1120]">
                Ready to see your own project run inside a private sandbox?
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/demo')}
              className="btn-tactile group inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#0E1120] px-5 py-3 text-xs font-semibold text-white hover:bg-[#5B41D9] sm:w-auto"
            >
              Book a Live Demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
