import Link from 'next/link';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import AITechIcons from '@/components/AITechIcons';
import { SERVICE_DIVISIONS } from '@/lib/services';

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-[url(/images/hero-tech-bg.svg)] bg-center bg-cover opacity-20"></div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[52vw] aspect-square rounded-full bg-brand opacity-12 blur-3xl float-slow" />
          <div className="absolute right-0 top-1/3 w-[46vw] aspect-square rounded-full bg-violet opacity-9 blur-3xl float-slower" />
          <div className="absolute inset-x-0 bottom-0 h-[40vw] bg-linear-to-t from-ink via-transparent to-transparent" />
        </div>
        <div className="section-gap relative space-y-8 lg:py-16">
          <Reveal>
            <p className="text-brand font-semibold uppercase tracking-[0.25em] text-xs">Raznet Solutions</p>
          </Reveal>
          <Reveal>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight bg-linear-to-r from-brand to-brand-2 bg-clip-text text-transparent shimmer">
              Intelligent Technology. Practical Innovation. Business Transformation.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-muted text-base md:text-lg lg:text-xl max-w-lg leading-relaxed">
              Raznet Solutions (Pty) Ltd — practical software engineering, artificial intelligence, intelligent
              automation, systems integration and digital transformation for African organisations.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg bg-brand/10 border border-brand text-brand px-4 py-2 text-sm font-semibold hover:bg-brand/20 transition-colors pulse-soft"
              >
                Explore the services
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-lg bg-fg text-ink px-4 py-2 text-sm font-semibold hover:opacity-90 transition-colors"
              >
                Start a project
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="section-gap py-10">
        <Reveal>
          <div className="grid grid-cols-3 gap-4 sm:gap-10">
            {[
              { n: 6, label: 'Service divisions', href: '/services' },
              { n: 17, label: 'Intelligence Hub modules', href: '/hub' },
              { n: 1, label: 'Flagship product: RazCode', href: '/razcode' },
            ].map((s) => (
              <Link
                key={s.label}
                href={s.href}
                className="flex flex-col gap-1 p-5 rounded-xl border border-line/50 bg-surface/60 hover:border-brand/40 transition-colors"
              >
                <span className="text-3xl sm:text-4xl font-bold text-fg">
                  <CountUp value={s.n} />
                </span>
                <span className="text-xs text-muted">{s.label}</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* AI & modern technologies */}
      <section className="section-gap py-16">
        <Reveal>
          <div className="flex flex-col gap-3 mb-8">
            <p className="text-xs uppercase tracking-[0.25em] text-brand">AI &amp; modern tooling</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-fg">Built on AI &amp; modern technologies</h2>
            <p className="text-muted text-sm max-w-xl">
              From AI-assisted software engineering (RazCode) through to agent-driven automation and data workflows —
              the technologies that power our work.
            </p>
          </div>
        </Reveal>
        <AITechIcons />
      </section>

      {/* Service divisions preview */}
      <section className="section-gap py-16">
        <Reveal>
          <div className="flex flex-col gap-3 mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-brand">Divisions at a glance</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-fg">What we build for you</h2>
            <p className="text-muted max-w-lg">Six service divisions, from custom software to capability development.</p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICE_DIVISIONS.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.06}>
              <Link href="/services" className="group flex flex-col gap-4 rounded-xl border border-line/50 bg-surface/60 p-6 hover:border-brand/40 transition-colors">
                <span className="text-2xl font-bold text-brand">0{i + 1}</span>
                <span className="text-lg font-bold text-fg">{d.name}</span>
                <span className="text-sm text-muted leading-relaxed">{d.summary}</span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.5}>
          <div className="mt-8 flex justify-center">
            <Link
              href="/services"
              className="text-sm font-semibold text-brand hover:text-brand-dark transition-colors inline-flex items-center gap-1"
            >
              See all six service divisions →
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Assessment CTA */}
      <section className="section-gap py-16">
        <Reveal>
          <div className="grid gap-6 rounded-2xl border border-line/50 bg-linear-to-r from-surface to-surface lg:grid-cols-3 p-8 sm:p-10">
            <div className="lg:col-span-2">
              <p className="text-xs uppercase tracking-[0.25em] text-brand mb-2">Where does your business stand?</p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg">
                Run the Business Automation Readiness scorecard — it is interactive.
              </h2>
              <p className="text-muted mt-3 text-sm max-w-lg">
                Five questions about your processes, tools and automation. It scores your current position and gives you
                practical next steps — from discovery and assessment through systems integration, AI pilots and managed
                support.
              </p>
            </div>
            <div className="flex items-end">
              <Link
                href="/assessments"
                className="inline-flex items-center rounded-lg bg-brand/10 border border-brand text-brand px-4 py-2.5 text-sm font-semibold hover:bg-brand/20 transition-colors btn-float"
              >
                Take the assessment
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
