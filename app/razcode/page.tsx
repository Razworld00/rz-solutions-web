import Link from 'next/link';
import Reveal from '@/components/Reveal';

const INCLUDES = [
  'Project-aware assistance that understands your repository and project state.',
  'Multi-step task execution — from understanding a goal to producing working artefacts.',
  'Browser-assisted workflows where authorised, with clear boundaries.',
  'Task progress visibility — what it is doing, what it changed, and what is next.',
  'Human approval for consequential actions — people keep control of the real decisions.',
];

const DIVISIONS_LINKS = [
  { href: '/services', label: 'See the six service divisions' },
];

export default function RazCodePage() {
  return (
    <main>
      {/* Hero */}
      <section className="section-gap relative overflow-hidden py-12 sm:py-16">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[80vw] aspect-square rounded-full bg-violet/6 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none bg-[url(/images/razcode-concept.svg)] bg-center bg-cover opacity-22"></div>
        <div className="relative">
          <Reveal>
            <div className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-[0.25em] text-brand">Flagship product · Under active development</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-fg">
                RazCode — AI-Assisted Software Engineering
              </h1>
              <p className="text-muted text-base md:text-lg max-w-2xl">
                RazCode is an AI-assisted coding and software-workflow platform being developed for developers and
                technical teams at Raznet Solutions.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Status warning */}
      <section className="section-gap">
        <Reveal>
          <div className="rounded-xl border border-brand/40 bg-brand/5 p-5 text-sm space-y-2">
            <p className="text-fg font-semibold">RazCode is in active development — status as of {new Date().getFullYear()}.</p>
            <p className="text-muted">
              Product availability, supported features, security controls, deployment options and service levels must
              be confirmed for each proposed pilot. We will only represent capabilities as generally available when
              they have been tested and approved for release.
            </p>
          </div>
        </Reveal>
      </section>

      {/* What it is */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">What is RazCode?</h2>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <p className="text-muted leading-relaxed md:col-span-2">
              An AI-assisted coding and software-workflow platform for developers and technical teams. It is a product
              initiative of Raznet Solutions — practical AI adoption for software delivery, with human control points
              for consequential actions.
            </p>
            <div className="space-y-4">
              <p className="text-fg font-semibold text-sm">Designed for</p>
              <p className="text-muted leading-relaxed text-sm">
                Developers and technical teams doing software delivery — from projects and workflows to build and
                testing activities.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Includes */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">Core capabilities</h2>
          <ul className="space-y-3 text-sm">
            {INCLUDES.map((item) => (
              <li key={item.slice(0, 30)} className="flex items-start gap-3 text-muted">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand/60 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* What customers can expect */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">What customers can expect</h2>
          <ul className="space-y-3 text-sm text-muted">
            <li>The platform understands the context of the work it supports — projects, systems and workflows.</li>
            <li>Agency to execute multi-step tasks, with progress visible throughout.</li>
            <li>Structured plans, decisions and acceptance criteria — the human reviews what matters.</li>
            <li>Built-in governance: permissions, logging, approvals and limits appropriate to the use case.</li>
            <li>Performance reporting and cost visibility — so pilots stay controlled and measurable.</li>
          </ul>
        </Reveal>
      </section>

      {/* Availability & pricing */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">Availability and pricing</h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="text-fg font-semibold mb-2">Status</p>
              <p className="text-muted leading-relaxed">
                Controlled pilot opportunities may be considered, subject to readiness, security review, defined scope
                and acceptance criteria. Commercial availability is to be confirmed.
              </p>
            </div>
            <div>
              <p className="text-fg font-semibold mb-2">Engagement model</p>
              <p className="text-muted leading-relaxed">
                Discovery and solution assessment, AI proof of concept, and implementation. All behaviour is governed
                by written scope, milestones, acceptance criteria and change control.
              </p>
            </div>
            <div>
              <p className="text-fg font-semibold mb-2">Indicative pricing</p>
              <p className="text-muted leading-relaxed">
                Automation / AI proof of concept: <strong className="text-brand">R20,000 – R100,000+</strong> (model,
                data, security and usage costs assessed separately).
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Roadmap & capability statement */}
      <section className="section-gap pb-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">Roadmap direction</h2>
          <ul className="space-y-3 text-sm text-muted">
            <li>Project-aware assistance for planning and exploration.</li>
            <li>Multi-step task execution with human approval for consequential actions.</li>
            <li>Browser-assisted workflows where authorised by permissions and policy.</li>
            <li>Ongoing task progress visibility with logging of actions and decisions.</li>
          </ul>
          <p className="text-muted mt-4 text-sm leading-relaxed">
            These capabilities are company development plans, not released product features. Capability claims are made
            only where tested and approved for release.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link href="/assessments" className="inline-flex items-center rounded-lg bg-brand/10 border border-brand text-brand px-4 py-2.5 text-sm font-semibold hover:bg-brand/20 transition-colors">
              Run an AI readiness assessment
            </Link>
            <Link href="/contact" className="inline-flex items-center rounded-lg bg-surface border border-line text-fg px-4 py-2.5 text-sm font-semibold hover:border-brand/40 transition-colors">
              Discuss a pilot with us
            </Link>
          </div>
          {DIVISIONS_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex items-center gap-1 text-sm text-brand hover:text-brand-dark transition-colors mt-4">
              {l.label} →
            </Link>
          ))}
        </Reveal>
      </section>
    </main>
  );
}
