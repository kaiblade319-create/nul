import { ArrowRight, Calendar, CheckCircle2, Loader2, Mail, MapPin } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { PRODUCT_SUITE_DETAILS } from '../data/plainContent';
import {
  CLOUD_TARGETS,
  COMPLIANCE_PROFILES,
  GATE_MODES,
  type CloudTargetId,
  type ComplianceId,
  type GateModeId,
} from '../data/sdlcData';
import { SITE_LAUNCH_CONFIG } from '../data/sitePlaceholders';
import { trackEvent } from '../utils/analytics';
import { type DemoFormValidation, validateDemoForm } from '../utils/sdlcEngine';

interface DemoSectionProps {
  complianceId: ComplianceId;
  onComplianceChange: (id: ComplianceId) => void;
  gateModeId: GateModeId;
  onGateModeChange: (id: GateModeId) => void;
  cloudTargetId: CloudTargetId;
  onCloudTargetChange: (id: CloudTargetId) => void;
  initialProduct?: string;
  initialNotes?: string;
}

interface SubmissionReceipt {
  id: string;
  mode: 'webhook' | 'queued';
  message: string;
}

/**
 * Crisp light architectural demo sandbox section backed by POST /api/demo-request.
 */
export function DemoSection({
  complianceId,
  onComplianceChange,
  gateModeId,
  onGateModeChange,
  cloudTargetId,
  onCloudTargetChange,
  initialProduct,
  initialNotes,
}: DemoSectionProps) {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [company, setCompany] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(
    initialProduct || PRODUCT_SUITE_DETAILS[0].name,
  );
  const [notes, setNotes] = useState(initialNotes || '');
  const [errors, setErrors] = useState<DemoFormValidation['errors']>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    setSelectedProduct(initialProduct || PRODUCT_SUITE_DETAILS[0].name);
  }, [initialProduct]);

  useEffect(() => {
    setNotes(initialNotes || '');
  }, [initialNotes]);

  const selectedCompliance =
    COMPLIANCE_PROFILES.find((item) => item.id === complianceId) ?? COMPLIANCE_PROFILES[0];
  const selectedGate = GATE_MODES.find((item) => item.id === gateModeId) ?? GATE_MODES[0];
  const selectedCloud = CLOUD_TARGETS.find((item) => item.id === cloudTargetId) ?? CLOUD_TARGETS[0];

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError('');

    const validation = validateDemoForm({
      fullName,
      workEmail,
      company,
      compliance: complianceId,
      gateMode: gateModeId,
      cloudTarget: cloudTargetId,
      notes,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/demo-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          workEmail: workEmail.trim(),
          company: company.trim(),
          product: selectedProduct,
          compliance: complianceId,
          gateMode: gateModeId,
          cloudTarget: cloudTargetId,
          notes: notes.trim(),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        mode?: 'webhook' | 'queued';
        message?: string;
        errors?: DemoFormValidation['errors'];
      };

      if (response.status === 400 && payload.errors) {
        setErrors(payload.errors);
        return;
      }

      if (!response.ok || !payload.ok || !payload.id) {
        setSubmitError(
          'Could not save your request right now. Please try again or email helpdesk@neluvi.in directly.',
        );
        return;
      }

      trackEvent('demo_request_submitted', {
        product: selectedProduct,
        compliance: complianceId,
        mode: payload.mode ?? 'queued',
      });

      setReceipt({
        id: payload.id,
        mode: payload.mode ?? 'queued',
        message:
          payload.message ||
          'Your request is recorded with a reference ID. Our team will follow up shortly.',
      });
    } catch {
      setSubmitError(
        'The submission service is temporarily unreachable. Please email helpdesk@neluvi.in directly with your details.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const schedulingLink = SITE_LAUNCH_CONFIG.schedulingLinkSlot.trim();

  return (
    <section
      id="demo"
      className="scroll-mt-16 bg-[#F6F7FB] py-14 text-[#0E1120] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E]">
              • Production Ready
            </div>
            <h2 className="mt-3 text-balance font-display text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-[#0E1120] sm:text-5xl">
              See Neluvi SDLC Studio in{' '}
              <span className="font-editorial-italic font-normal text-[#6D4AFF]">Action</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#475569]">
              Upload a real BRD and watch 15 AI agents take it all the way to a deployable
              application — in a live, sandboxed demo environment.
            </p>

            <div className="mt-8 space-y-2 border-t border-[#0E1120]/12 pt-6 text-sm text-[#334155]">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#5B41D9]" />
                <a
                  href="mailto:helpdesk@neluvi.in"
                  className="inline-flex min-h-[36px] items-center transition-colors hover:text-[#0E1120]"
                >
                  helpdesk@neluvi.in
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#0F766E]" />
                <a
                  href="mailto:pjoshi@neluvi.in"
                  className="inline-flex min-h-[36px] items-center transition-colors hover:text-[#0E1120]"
                >
                  pjoshi@neluvi.in
                </a>
              </div>
              <div className="flex min-h-[36px] items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#64748B]" />
                <span className="text-[#475569]">India · Available globally</span>
              </div>
            </div>

            {/* Ready-to-fill calendar booking slot */}
            <div className="mt-6 rounded-xl border border-dashed border-[#0E1120]/18 bg-white/70 p-4 text-xs text-[#475569]">
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-wider text-[#5B41D9]">
                <Calendar className="h-3.5 w-3.5" />
                <span>Direct Calendar Slot</span>
              </div>
              {schedulingLink ? (
                <a
                  href={schedulingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-[#0E1120] hover:text-[#5B41D9]"
                >
                  Pick a live call time
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <p className="mt-1.5 leading-relaxed text-[#64748B]">
                  Add your Calendly or Cal.com URL in{' '}
                  <span className="font-mono text-[10.5px] text-[#334155]">
                    src/data/sitePlaceholders.ts
                  </span>{' '}
                  to show a direct booking link here.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#0E1120]/10 bg-white p-5 shadow-xl shadow-[#0E1120]/6 sm:p-8">
              {receipt ? (
                <div className="space-y-6" data-testid="demo-confirmation">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0F766E]" />
                    <div>
                      <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#0F766E] tabular-nums">
                        Reference ID · {receipt.id}
                      </div>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#0E1120]">
                        Demo Request Saved
                      </h3>
                      <p className="mt-1 text-sm text-[#475569]">{receipt.message}</p>
                      <p className="mt-1.5 text-xs text-[#64748B]">
                        Confirmation target:{' '}
                        <strong className="break-all text-[#0E1120] sm:break-normal">{workEmail}</strong>
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 rounded-xl border border-[#0E1120]/10 bg-[#F6F7FB] p-5 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                        Name &amp; Company
                      </dt>
                      <dd className="mt-1 font-medium text-[#0E1120]">
                        {fullName} · {company}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                        Selected Product
                      </dt>
                      <dd className="mt-1 font-medium text-[#0E1120]">{selectedProduct}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                        Compliance Profile
                      </dt>
                      <dd className="mt-1 font-mono font-medium text-[#0F766E]">
                        {selectedCompliance.name} (OWASP ≥ {selectedCompliance.owaspMinScore})
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                        Gate Mode &amp; Cloud
                      </dt>
                      <dd className="mt-1 font-mono font-medium text-[#5B41D9]">
                        {selectedGate.name} · {selectedCloud.name}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="btn-tactile inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border border-[#0E1120]/15 bg-[#F6F7FB] px-4 py-2 text-xs font-medium text-[#0E1120] transition-colors hover:bg-[#E2E8F0]"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-full-name"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#475569]"
                      >
                        Full Name
                      </label>
                      <input
                        id="demo-full-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'demo-full-name-error' : undefined}
                        placeholder="Priya Sharma"
                        className="min-h-[44px] w-full rounded-md border border-[#0E1120]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-base text-[#0E1120] placeholder-[#64748B] focus:border-[#5B41D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5B41D9]/20 sm:text-sm"
                      />
                      {errors.fullName && (
                        <p id="demo-full-name-error" role="alert" className="mt-1 text-xs text-rose-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-work-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#475569]"
                      >
                        Work Email
                      </label>
                      <input
                        id="demo-work-email"
                        type="email"
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        aria-invalid={Boolean(errors.workEmail)}
                        aria-describedby={errors.workEmail ? 'demo-work-email-error' : undefined}
                        placeholder="priya@enterprise.com"
                        className="min-h-[44px] w-full rounded-md border border-[#0E1120]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-base text-[#0E1120] placeholder-[#64748B] focus:border-[#5B41D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5B41D9]/20 sm:text-sm"
                      />
                      {errors.workEmail && (
                        <p id="demo-work-email-error" role="alert" className="mt-1 text-xs text-rose-600">
                          {errors.workEmail}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-company"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#475569]"
                      >
                        Company / Team
                      </label>
                      <input
                        id="demo-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? 'demo-company-error' : undefined}
                        placeholder="Acme Financial Systems"
                        className="min-h-[44px] w-full rounded-md border border-[#0E1120]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-base text-[#0E1120] placeholder-[#64748B] focus:border-[#5B41D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5B41D9]/20 sm:text-sm"
                      />
                      {errors.company && (
                        <p id="demo-company-error" role="alert" className="mt-1 text-xs text-rose-600">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-product"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#475569]"
                      >
                        Product Interest
                      </label>
                      <select
                        id="demo-product"
                        value={selectedProduct}
                        onChange={(e) => setSelectedProduct(e.target.value)}
                        className="min-h-[44px] w-full rounded-md border border-[#0E1120]/15 bg-[#F8FAFC] px-3 py-2.5 text-base text-[#0E1120] focus:border-[#5B41D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5B41D9]/20 sm:text-sm"
                      >
                        {PRODUCT_SUITE_DETAILS.map((product) => (
                          <option key={product.id} value={product.name}>
                            {product.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="demo-compliance"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#475569]"
                      >
                        Compliance
                      </label>
                      <select
                        id="demo-compliance"
                        value={complianceId}
                        onChange={(e) => onComplianceChange(e.target.value as ComplianceId)}
                        className="min-h-[44px] w-full rounded-md border border-[#0E1120]/15 bg-[#F8FAFC] px-3 py-2.5 text-base text-[#0E1120] focus:border-[#5B41D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5B41D9]/20 sm:text-sm"
                      >
                        {COMPLIANCE_PROFILES.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-gate-mode"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#475569]"
                      >
                        Gate Mode
                      </label>
                      <select
                        id="demo-gate-mode"
                        value={gateModeId}
                        onChange={(e) => onGateModeChange(e.target.value as GateModeId)}
                        className="min-h-[44px] w-full rounded-md border border-[#0E1120]/15 bg-[#F8FAFC] px-3 py-2.5 text-base text-[#0E1120] focus:border-[#5B41D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5B41D9]/20 sm:text-sm"
                      >
                        {GATE_MODES.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-cloud-target"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#475569]"
                      >
                        Cloud Target
                      </label>
                      <select
                        id="demo-cloud-target"
                        value={cloudTargetId}
                        onChange={(e) => onCloudTargetChange(e.target.value as CloudTargetId)}
                        className="min-h-[44px] w-full rounded-md border border-[#0E1120]/15 bg-[#F8FAFC] px-3 py-2.5 text-base text-[#0E1120] focus:border-[#5B41D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5B41D9]/20 sm:text-sm"
                      >
                        {CLOUD_TARGETS.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-notes"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#475569]"
                    >
                      BRD / Sandbox Context (Optional)
                    </label>
                    <textarea
                      id="demo-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share project scope, regulatory requirements, or preferred walkthrough time..."
                      className="w-full resize-none rounded-md border border-[#0E1120]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-base text-[#0E1120] placeholder-[#64748B] focus:border-[#5B41D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5B41D9]/20 sm:text-sm"
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700"
                    >
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-tactile inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0E1120] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5B41D9] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Saving Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Request Live Demo</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
