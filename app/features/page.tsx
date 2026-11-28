import Reveal from '@/components/Reveal';

const FEATURE_GROUPS: { title: string; items: { name: string; desc: string }[] }[] = [
  {
    title: 'Customer-facing features',
    items: [
      {
        name: 'Customer portal',
        desc: 'Dashboard and management views, document centre and reporting dashboards — designed for customers to see status, manage their data and track outcomes.',
      },
      {
        name: 'Document centre & knowledge base',
        desc: 'Organise and search business documents and knowledge resources with access controls and retention review.',
      },
      {
        name: 'Customer support',
        desc: 'Coordinate customer support activity and service requests through a structured workflow.',
      },
      {
        name: 'Renewal & retention',
        desc: 'Manage renewal preparation and customer retention workflows — notifying customers early and tracking outcomes.',
      },
      {
        name: 'Managed service review',
        desc: 'Review ongoing service delivery and customer account performance — helping customers get more out of their subscription.',
      },
      {
        name: 'Testing & acceptance',
        desc: 'Manage testing, validation and customer acceptance activities during delivery and change.',
      },
    ],
  },
  {
    title: 'Automation & intelligence',
    items: [
      {
        name: 'Business assessment',
        desc: 'Assess business needs, identify process gaps and structure improvement opportunities — an interactive self-assessment and guided exploration.',
      },
      {
        name: 'AI operations centre',
        desc: 'Workspace and management for AI and agent operations — monitoring, approvals, limits and audit trails.',
      },
      {
        name: 'Business intelligence & reporting',
        desc: 'Explore business reporting, analytics and performance insights — dashboards with operational visibility.',
      },
    ],
  },
  {
    title: 'Governance & delivery',
    items: [
      {
        name: 'Proposal generation',
        desc: 'Prepare structured customer proposals and solution documentation — scoped, scope-clear engagement frameworks.',
      },
      {
        name: 'Project creation & milestone tracker',
        desc: 'Set up projects and track delivery milestones — visibility for stakeholders and managers.',
      },
      {
        name: 'Finance handoff',
        desc: 'Coordinate financial handover information between delivery and finance.',
      },
      {
        name: 'Security & POPIA governance',
        desc: 'Security and privacy governance monitoring — alerts, evidence and controls mapped to recognised requirements.',
      },
    ],
  },
  {
    title: 'API & data integration',
    items: [
      {
        name: 'API access & systems integration',
        desc: 'From the service catalogue: API integration, data exchange, reporting pipelines and operational dashboards — with connectivity tests and audit-ready change records.',
      },
      {
        name: 'Lead capture & enquiry management',
        desc: 'The corporate website enquiry form — every enquiry is recorded in a PostgreSQL database with timestamps, so nothing is lost.',
      },
      {
        name: 'Interactive business assessments',
        desc: 'Automation readiness and AI readiness scorecards — interactive client-side scorecards that also store results in PostgreSQL for review.',
      },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <main>
      {/* Hero */}
      <section className="section-gap relative overflow-hidden py-12 sm:py-16">
        <div className="pointer-events-none absolute inset-0 opacity-20"><img src="https://images.unsplash.com/photo-1775519520461-6b6e068d9250?auto=format&fit=crop&w=1600&q=80" alt="" className="h-full w-full object-cover" loading="lazy" /><div className="absolute inset-0 bg-gradient-to-r from-[#070d1a] via-[#070d1a]/75 to-[#070d1a]/35" /></div>
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[80vw] aspect-square rounded-full bg-brand/6 blur-3xl pointer-events-none" />
        <div className="relative">
          <Reveal>
            <div className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-[0.25em] text-brand">Customer-facing features</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-fg">
                Features
              </h1>
              <p className="text-muted text-base md:text-lg max-w-2xl">
                What customers and stakeholders get from working with Raznet Solutions — and where the new corporate
                website integrates enquiries and assessments.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Feature groups */}
      <section className="section-gap py-16">
        {FEATURE_GROUPS.map((group, gi) => (
          <div key={group.title} className="mb-14 last:mb-0">
            <Reveal>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">{group.title}</h2>
            </Reveal>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item, i) => (
                <Reveal key={item.name} delay={i * 0.04}>
                  <div className="rounded-xl border border-line/50 bg-surface/60 p-5">
                    <h3 className="text-sm font-bold text-fg mb-1.5">{item.name}</h3>
                    <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Notes */}
      <section className="section-gap pb-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">Where the website fits</h2>
          <ul className="space-y-2 text-sm text-muted">
            <li>The enquiry form on this website posts to a PostgreSQL database — every enquiry is stored with its
              timestamp, so nothing is lost if your team is away.</li>
            <li>The business assessments are interactive and their results are stored in PostgreSQL for follow-up.</li>
            <li>Customer features are described here as products, capabilities and services — the customer portal
              itself is a live application and remains the source of truth for portal data.</li>
          </ul>
          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href="/contact"
              className="inline-flex items-center rounded-lg bg-brand/10 border border-brand text-brand px-4 py-2.5 text-sm font-semibold hover:bg-brand/20 transition-colors"
            >
              Contact us
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
