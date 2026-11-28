import Link from 'next/link';
import Reveal from '@/components/Reveal';

const INDUSTRIES = [
  {
    id: 'professional-services',
    title: 'Professional services firms',
    body: 'Consultancies, advisory practices and specialist firms — process automation, requirement engineering, project delivery and time tracking, with reporting dashboards and compliance support.',
  },
  {
    id: 'industrial',
    title: 'Industrial and infrastructure organisations',
    body: 'Manufacturers, utilities, mining and infrastructure operators — asset lifecycle management, maintenance workflows, project tracking, POPIA and security governance for operational sites.',
  },
  {
    id: 'enterprises',
    title: 'Enterprises',
    body: 'Large organisations with complex delivery — systems integration, reporting pipelines, project management, document centre, customer portal and managed support with SLAs.',
  },
  {
    id: 'institutions',
    title: 'Institutions',
    body: 'Public and semi-public institutions — data integrity and security governance, document management, reporting, customer portal and technical training for staff.',
  },
  {
    id: 'smb',
    title: 'Small and medium businesses',
    body: 'Owner-managed and growing businesses — customer portal and enquiries pipeline, project tracking, business automation pilots, managed support and capability training.',
  },
  {
    id: 'startups',
    title: 'Technology start-ups',
    body: 'Product-development-focused companies — AI product prototypes, milestone tracking, testing and acceptance workflows, business assessment and systems integration for new-build systems.',
  },
];

export default function IndustriesPage() {
  return (
    <main>
      {/* Hero */}
      <section className="section-gap relative overflow-hidden py-12 sm:py-16">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[70vw] aspect-square rounded-full bg-brand/5 blur-3xl pointer-events-none" />
        <div className="relative">
          <Reveal>
            <div className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-[0.25em] text-brand">Industry solutions</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-fg">
                Tailored to your industry
              </h1>
              <p className="text-muted text-base md:text-lg max-w-2xl">
                Professional services, industrial and infrastructure, enterprises, institutions, small and medium
                businesses, and technology start-ups.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Intro */}
      <section className="section-gap py-10">
        <Reveal>
          <p className="text-muted text-sm max-w-2xl leading-relaxed">
            Raznet Solutions engages with specific sectors and — importantly — assesses each engagement individually so
            that the required skills, delivery capacity, security obligations and support arrangements fit the context
            of the organisation.
          </p>
        </Reveal>
      </section>

      {/* Industries */}
      <section className="section-gap py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.id} delay={i * 0.05}>
              <Link
                href="/services"
                className="group flex flex-col gap-3 overflow-hidden rounded-xl border border-line/50 bg-surface/60 pb-6 hover:border-brand/40 transition-colors"
              >
                <div className="relative h-36 overflow-hidden">
                  <img src={ind.id === 'industrial' ? 'https://images.unsplash.com/photo-1752614671052-92e18f534db1?auto=format&fit=crop&w=1000&q=80' : ind.id === 'enterprises' || ind.id === 'institutions' ? 'https://images.unsplash.com/photo-1775519520461-6b6e068d9250?auto=format&fit=crop&w=1000&q=80' : ind.id === 'startups' ? 'https://images.unsplash.com/photo-1719400471588-575b23e27bd7?auto=format&fit=crop&w=1000&q=80' : 'https://images.unsplash.com/photo-1753715613434-9c7cb58876b9?auto=format&fit=crop&w=1000&q=80'} alt="" loading="lazy" className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1323] via-transparent to-transparent" />
                </div>
                <div className="flex flex-col gap-3 px-6">
                <span className="text-xs uppercase tracking-wider text-brand font-semibold">{ind.id}</span>
                <h2 className="text-lg font-bold text-fg">{ind.title}</h2>
                <p className="text-sm text-muted leading-relaxed">{ind.body}</p>
                <span className="inline-flex items-center gap-1 text-sm text-brand">
                  Explore solutions
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How we assess */}
      <section className="section-gap pb-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">Assessing engagements for your industry</h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-muted">
            <p>
              Raznet assessments consider: required skills and capacity, security obligations (including POPIA),
              delivery cadence, and the regulatory or operational requirements of the sector — so the scope fits the
              industry rather than the reverse.
            </p>
            <p>
              Our service areas apply across all industries: custom software, AI solutions and automation, systems
              integration, digital transformation, managed support and training &amp; capability development.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/assessments" className="inline-flex items-center rounded-lg bg-brand/10 border border-brand text-brand px-4 py-2.5 text-sm font-semibold hover:bg-brand/20 transition-colors">
              Take a business assessment
            </Link>
            <Link href="/contact" className="inline-flex items-center rounded-lg bg-surface border border-line text-fg px-4 py-2.5 text-sm font-semibold hover:border-brand/40 transition-colors">
              Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
