import Link from 'next/link';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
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
        <div className="section-gap relative grid items-center gap-10 py-14 lg:grid-cols-[1.02fr_.98fr] lg:py-20">
          <div className="relative z-10 space-y-8">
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
          <Reveal delay={0.18}>
            <div className="relative mx-auto w-full max-w-[590px]">
              <div className="absolute -inset-5 rounded-[2rem] bg-brand/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#080e1c] shadow-[0_30px_100px_rgba(0,0,0,.55)]">
                <img src="https://images.unsplash.com/photo-1789845043994-0741ead89a50?auto=format&fit=crop&w=1500&q=85" alt="Abstract blue geometric artificial intelligence neural network" className="h-[300px] w-full object-cover opacity-80 sm:h-[390px]" fetchPriority="high" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#07101d]/20 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-[#07101c]/85 p-4 shadow-2xl backdrop-blur-xl sm:inset-x-6 sm:bottom-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[.22em] text-cyan-200">Raznet intelligence layer</span>
                    <span className="flex items-center gap-1.5 text-[10px] text-emerald-300"><i className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> SYSTEMS CONNECTED</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[['01','ENGINEER'],['02','INTEGRATE'],['03','AUTOMATE']].map(([n,label]) => <div key={n} className="rounded-lg border border-white/10 bg-white/[.045] p-3"><div className="text-lg font-semibold text-cyan-200">{n}</div><div className="mt-1 text-[9px] font-semibold tracking-[.13em] text-slate-300">{label}</div></div>)}
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400"><span>AI · SOFTWARE · ENTERPRISE SYSTEMS</span><span>RAZNET / 2026</span></div>
                </div>
              </div>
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
              <Link href="/services" className="group flex flex-col gap-4 overflow-hidden rounded-xl border border-line/50 bg-surface/60 pb-6 hover:border-brand/40 transition-colors">
                <div className="relative h-32 overflow-hidden">
                  <img src={["https://images.unsplash.com/photo-1753715613434-9c7cb58876b9?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1789845043994-0741ead89a50?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1775519520461-6b6e068d9250?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1752614671052-92e18f534db1?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1719400471588-575b23e27bd7?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1775519520461-6b6e068d9250?auto=format&fit=crop&w=900&q=80"][i]} alt="" loading="lazy" className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1323] via-transparent to-transparent" />
                </div>
                <div className="flex flex-col gap-3 px-6">
                <span className="text-2xl font-bold text-brand">0{i + 1}</span>
                <span className="text-lg font-bold text-fg">{d.name}</span>
                <span className="text-sm text-muted leading-relaxed">{d.summary}</span>
                </div>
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
