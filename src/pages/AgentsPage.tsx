import { ArrowRight } from 'lucide-react';
import { AgentsSection } from '../components/AgentsSection';
import { PageIntroBanner, ScrollReveal } from '../components/MotionPrimitives';
import type { PageRoute } from '../utils/router';

interface AgentsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AgentsPage({ onNavigate }: AgentsPageProps) {
  return (
    <div>
      <PageIntroBanner
        kicker="The AI Team"
        title="15 specialised"
        accentWord="AI agents."
        subtitle="Instead of asking one generic chatbot to do everything, Neluvi assigns 15 focused specialists—each with one clear job and a strict safety check."
        plainNote="Think of it like a real software office where a planner, writer, tester, reviewer, builder, and release manager each focus on what they do best."
      />

      <div className="relative z-10 -mt-8 rounded-t-[28px] bg-[#F6F7FB] pt-6 sm:rounded-t-[36px]">
        <AgentsSection />

        <ScrollReveal>
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 border-t border-[#0E1120]/10 px-4 py-12 sm:flex-row sm:items-center sm:px-6 sm:py-14 lg:px-8">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E]">
                Next Stop
              </div>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#0E1120]">
                See how we keep every release secure and compliant.
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/security')}
              className="btn-tactile group inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#0E1120] px-5 py-3 text-xs font-semibold text-white hover:bg-[#5B41D9]"
            >
              Explore Security &amp; Cloud
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
