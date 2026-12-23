import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { DemoSection } from '../components/DemoSection';
import { PageIntroBanner, ScrollReveal } from '../components/MotionPrimitives';
import { PLAIN_FAQS } from '../data/plainContent';
import type { CloudTargetId, ComplianceId, GateModeId } from '../data/sdlcData';

interface DemoPageProps {
  complianceId: ComplianceId;
  onComplianceChange: (id: ComplianceId) => void;
  gateModeId: GateModeId;
  onGateModeChange: (id: GateModeId) => void;
  cloudTargetId: CloudTargetId;
  onCloudTargetChange: (id: CloudTargetId) => void;
  initialProduct?: string;
  initialNotes?: string;
}

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Private Sandbox Ready',
    desc: 'We configure an isolated evaluation room matching your chosen security profile and cloud target.',
  },
  {
    step: '02',
    title: 'Upload Your Brief',
    desc: 'Bring a real or sample requirement document—no special formatting or coding needed.',
  },
  {
    step: '03',
    title: 'Live Walkthrough',
    desc: 'Watch the 15 AI specialists generate specs, tests, API contracts, and deploy manifests live.',
  },
];

export function DemoPage({
  complianceId,
  onComplianceChange,
  gateModeId,
  onGateModeChange,
  cloudTargetId,
  onCloudTargetChange,
  initialProduct,
  initialNotes,
}: DemoPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      <PageIntroBanner
        kicker="Contact & Live Demo"
        title="Try Neluvi with a"
        accentWord="real document."
        subtitle="See the full workflow in a private, isolated sandbox tailored to your team's industry rules and cloud preference."
        plainNote="No long setup required—share your contact details and our engineering team walks you through everything live."
      />

      <div className="relative z-10 -mt-8 rounded-t-[28px] bg-[#F6F7FB] pt-6 text-[#0E1120] sm:rounded-t-[36px]">
        <DemoSection
          complianceId={complianceId}
          onComplianceChange={onComplianceChange}
          gateModeId={gateModeId}
          onGateModeChange={onGateModeChange}
          cloudTargetId={cloudTargetId}
          onCloudTargetChange={onCloudTargetChange}
          initialProduct={initialProduct}
          initialNotes={initialNotes}
        />

        {/* What happens next 3-step micro-timeline */}
        <section className="border-t border-[#0E1120]/10 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B41D9]">
                • What Happens Next
              </div>
              <h2 className="mt-2 text-balance font-display text-3xl font-medium tracking-tight text-[#0E1120]">
                From request to live walkthrough
              </h2>
            </ScrollReveal>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {NEXT_STEPS.map((item, idx) => (
                <ScrollReveal key={item.step} delay={idx * 80} className="h-full">
                  <div className="h-full border-t border-[#0E1120]/14 pt-5">
                    <div className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">{item.step}</div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#0E1120]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Plain-English FAQ Accordion */}
        <section className="border-t border-[#0E1120]/10 py-16 pb-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E]">
                • Quick Answers
              </div>
              <h2 className="mt-2 text-balance font-display text-3xl font-medium tracking-tight text-[#0E1120]">
                Questions, answered simply
              </h2>
            </ScrollReveal>

            <div className="mt-8 divide-y divide-[#0E1120]/12 border-y border-[#0E1120]/12">
              {PLAIN_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                const panelId = `faq-panel-${idx}`;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 rounded-sm py-5 text-left transition-colors hover:text-[#5B41D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#5B41D9]"
                    >
                      <span className="font-display text-lg font-medium text-[#0E1120]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#5B41D9] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      id={panelId}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
