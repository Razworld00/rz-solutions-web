import Reveal from '@/components/Reveal';
import AssessmentRunner from './AssessmentRunner';

export default function AssessmentsPage() {
  return (
    <main>
      {/* Hero */}
      <section className="section-gap relative overflow-hidden py-12 sm:py-16">
        <div className="pointer-events-none absolute inset-0 opacity-20"><img src="https://images.unsplash.com/photo-1789845043994-0741ead89a50?auto=format&fit=crop&w=1600&q=80" alt="" className="h-full w-full object-cover" loading="lazy" /><div className="absolute inset-0 bg-gradient-to-r from-[#070d1a] via-[#070d1a]/75 to-[#070d1a]/35" /></div>
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[80vw] aspect-square rounded-full bg-brand/6 blur-3xl pointer-events-none" />
        <div className="relative">
          <Reveal>
            <div className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-[0.25em] text-brand">Interactive business assessments</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-fg">Assessments</h1>
              <p className="text-muted text-base md:text-lg max-w-2xl">
                Run our interactive scorecards to see where your organisation stands on business automation and AI
                readiness. Scores are computed instantly in your browser, and results are stored in our PostgreSQL
                records for follow-up.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Assessment runner */}
      <section className="section-gap py-10">
        <Reveal>
          <AssessmentRunner />
        </Reveal>
      </section>

      {/* Notes */}
      <section className="section-gap pb-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">What you get from a scorecard</h2>
          <ul className="space-y-2 text-sm text-muted">
            <li>An instant score and tier: Getting started, Growing or Matured (automation); Foundations, Growing or
              Optimised (AI).</li>
            <li>A plain-language summary of where your business stands.</li>
            <li>Practical next steps — one suggestion for each of discovery, design, delivery and support.</li>
          </ul>
          <p className="text-sm text-muted mt-3">
            These are self-assessments. Use them as a starting point — the full picture comes from a discovery
            conversation with Raznet Solutions.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href="/contact"
              className="inline-flex items-center rounded-lg bg-brand/10 border border-brand text-brand px-4 py-2.5 text-sm font-semibold hover:bg-brand/20 transition-colors"
            >
              Talk to us about your assessment
            </a>
            <a
              href="/razcode"
              className="inline-flex items-center rounded-lg bg-surface border border-line text-fg px-4 py-2.5 text-sm font-semibold hover:border-brand/40 transition-colors"
            >
              See the RazCode product
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
