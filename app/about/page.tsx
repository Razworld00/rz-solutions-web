import Link from 'next/link';
import Image from 'next/image';
import Reveal from '@/components/Reveal';
import {
  COMPANY_NAME,
  COMPANY_TAGLINE,
  COMPANY_REGISTRATION_NUMBER,
  COMPANY_CIPC_STATUS,
  COMPANY_TYPE,
  COMPANY_REGISTRATION_DATE,
  COMPANY_FIN_YEAR_END,
  COMPANY_DIRECTOR,
  COMPANY_VAT_STATUS,
  COMPANY_ADDRESS_NOTE,
  VISION,
  MISSION,
  CUSTOMER_COMMITMENT,
} from '@/lib/site';

const ApproachSteps = [
  {
    step: '01',
    title: 'Discover',
    body: 'Understand the business challenge, stakeholders, existing systems, data sensitivity and desired outcomes.',
  },
  {
    step: '02',
    title: 'Define',
    body: 'Agree scope, deliverables, acceptance criteria, assumptions, exclusions, responsibilities and commercials.',
  },
  {
    step: '03',
    title: 'Build / integrate',
    body: 'Deliver in managed stages with progress updates, controlled access and documented changes.',
  },
  {
    step: '04',
    title: 'Test and hand over',
    body: 'Validate against agreed criteria, address defects within scope, provide documentation and obtain acceptance.',
  },
  {
    step: '05',
    title: 'Support and improve',
    body: 'Provide support under an agreed service arrangement and identify sensible next improvements.',
  },
];

const WhatWeDo = [
  {
    area: 'Custom software development',
    capability: 'Design and build web applications, desktop applications, APIs, portals, internal business tools and workflow systems.',
  },
  {
    area: 'AI and intelligent automation',
    capability: 'Develop AI-enabled workflows, agent-assisted processes, document handling, knowledge retrieval and controlled automation.',
  },
  {
    area: 'Systems integration',
    capability: 'Connect applications, databases, cloud services and approved third-party platforms through secure, documented integrations.',
  },
  {
    area: 'Digital transformation',
    capability: 'Assess current processes, define requirements, prioritise opportunities and guide implementation and adoption.',
  },
  {
    area: 'Managed application and technology support',
    capability: 'Provide agreed maintenance, troubleshooting, monitoring coordination, updates, service reporting and user support.',
  },
  {
    area: 'Technical training and enablement',
    capability: 'Deliver user training, administrator handover, technical documentation and knowledge-transfer sessions.',
  },
];

function ProfileField({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-xs uppercase tracking-wider text-muted">{label}</dt>
      <dd className="text-fg">{value}</dd>
      {note ? <div className="text-xs text-muted">{note}</div> : null}
    </div>
  );
}

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="section-gap relative overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[80vw] aspect-square rounded-full bg-brand/6 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none bg-[url(/images/about-ai-vision.svg)] bg-center bg-cover opacity-18"></div>
        <div className="relative py-12 sm:py-16">
          <Reveal>
            <div className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-[0.25em] text-brand">Corporate profile & capability statement</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-fg">
                About Raznet Solutions
              </h1>
              <p className="text-muted text-base md:text-lg max-w-2xl">{COMPANY_TAGLINE}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Company overview */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">Who we are</h2>
          <div className="grid md:grid-cols-3 gap-8 text-sm">
            <p className="md:col-span-2 text-muted leading-relaxed">
              {COMPANY_NAME} is a South African technology company focused on practical software engineering,
              artificial intelligence, intelligent automation, systems integration and digital transformation. We work
              with organisations to understand operational challenges and design technology solutions around
              measurable business needs.
            </p>
            <dl className="grid gap-4 text-sm">
              <ProfileField label="Legal name" value={COMPANY_NAME} />
              <ProfileField label="Registration number" value={COMPANY_REGISTRATION_NUMBER} />
              <ProfileField label="Status" value={COMPANY_CIPC_STATUS} />
              <ProfileField label="Registration date" value={COMPANY_REGISTRATION_DATE} />
              <ProfileField label="Financial year-end" value={COMPANY_FIN_YEAR_END} />
              <ProfileField label="Director" value={COMPANY_DIRECTOR} />
              <ProfileField
                label="Address"
                value="To be verified from the official business register — do not use without verification."
              />
              <ProfileField label="VAT status" value={COMPANY_VAT_STATUS} />
            </dl>
          </div>
        </Reveal>
      </section>

      {/* The company behind it — Bathandwa Samfumfana, Director */}
      <section className="section-gap py-16">
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-center">
            <Image
              src="/images/bathandwa.jpeg"
              alt="Bathandwa Samfumfana — Director of Raznet Solutions (Pty) Ltd, corporate portrait"
              width={320}
              height={320}
              className="rounded-xl shadow-xl"
              priority
            />
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-3">The company behind it</h2>
              <h3 className="text-lg font-bold text-brand mb-3">Bathandwa Samfumfana — Director</h3>
              <p className="text-muted leading-relaxed">
                Bathandwa Samfumfana is the Director of Raznet Solutions (Pty) Ltd (CIPC registration number
                2023/674944/07), registered in April 2023. He leads the company in practical software engineering,
                artificial intelligence, intelligent automation and digital transformation — working to help
                organisations design useful digital solutions around measurable business outcomes.
              </p>
              <p className="text-muted mt-3 leading-relaxed">
                With practical innovation and business transformation as the company&apos;s core principles, he leads
                the customer commitment of: understand the business problem, agree measurable outcomes, deliver
                responsibly, and support the solution beyond implementation.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Vision & mission */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">Our vision and mission</h2>
          <div className="space-y-5 text-sm">
            <p className="text-muted leading-relaxed">
              <span className="font-semibold text-brand">Vision:</span> {VISION}
            </p>
            <p className="text-muted leading-relaxed">
              <span className="font-semibold text-brand">Mission:</span> {MISSION}
            </p>
            <p className="text-muted leading-relaxed">
              <span className="font-semibold text-brand">Customer commitment:</span> {CUSTOMER_COMMITMENT}
            </p>
          </div>
        </Reveal>
      </section>

      {/* Approach */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-10">How we deliver</h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ApproachSteps.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.05}>
              <div className="flex gap-4 rounded-xl border border-line/50 bg-surface/60 p-5">
                <span className="text-xl font-bold text-brand">{s.step}</span>
                <div>
                  <h3 className="font-semibold text-fg">{s.title}</h3>
                  <p className="text-sm text-muted mt-1">{s.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What we do */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">What we do</h2>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            {WhatWeDo.map((w, i) => (
              <div key={w.area} className="rounded-xl border border-line/50 bg-surface/60 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand mb-1">0{i + 1}</p>
                <h3 className="font-semibold text-fg mb-1">{w.area}</h3>
                <p className="text-muted leading-relaxed">{w.capability}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Technology & product focus */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">Technology and product focus</h2>
          <div className="grid gap-6 text-sm">
            <div>
              <h3 className="font-semibold text-fg mb-2">RazCode — AI-assisted software engineering</h3>
              <p className="text-muted leading-relaxed">
                RazCode is {COMPANY_NAME}’s flagship product initiative: an AI-assisted coding and software-workflow
                platform being developed for developers and technical teams. Its intended direction includes
                project-aware assistance, multi-step task execution, browser-assisted workflows where authorised,
                task progress visibility and human approval for consequential actions.
              </p>
              <p className="text-muted mt-2 leading-relaxed">
                RazCode is under active development. Product availability, supported features, security controls,
                deployment options and service levels must be confirmed for each proposed pilot. We will only
                represent capabilities as generally available when they have been tested and approved for release.
              </p>
              <Link href="/razcode" className="inline-flex items-center gap-1 text-brand hover:text-brand-dark transition-colors mt-3">
                View the RazCode product page →
              </Link>
            </div>
            <div>
              <h3 className="font-semibold text-fg mb-2">Our capability statement</h3>
              <p className="text-muted leading-relaxed">
                This profile describes the company’s intended service areas and product direction. Specific project
                experience, customer references, certifications, supplier registrations, insurance cover, staff
                qualifications and delivery capacity should be included only where supporting evidence is available.
                Service scope and availability are confirmed during customer discovery.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Why work with us + CTA */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">Why work with Raznet Solutions</h2>
          <ul className="space-y-3 text-sm text-muted">
            <li>Outcome-led engagement: technology is selected to solve a defined business problem.</li>
            <li>Integrated capability: discovery, software delivery, automation, integration and support can be coordinated through one provider.</li>
            <li>Practical AI adoption: agent workflows should include permissions, human review, logging and cost controls appropriate to the use case.</li>
            <li>Flexible delivery: scoped projects, paid pilots and recurring support arrangements can be structured around customer needs.</li>
            <li>Long-term product thinking: repeated customer needs can inform reusable software capabilities, subject to customer IP and contractual rights.</li>
          </ul>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/contact" className="inline-flex items-center rounded-lg bg-brand/10 border border-brand text-brand px-4 py-2.5 text-sm font-semibold hover:bg-brand/20 transition-colors">
              Contact us
            </Link>
            <Link href="/services" className="inline-flex items-center rounded-lg bg-surface border border-line text-fg px-4 py-2.5 text-sm font-semibold hover:border-brand/40 transition-colors">
              See the service catalogue
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Honest placeholders note */}
      <section className="section-gap pb-16">
        <Reveal>
          <p className="text-xs text-muted leading-relaxed">
            {COMPANY_ADDRESS_NOTE}
          </p>
        </Reveal>
      </section>
    </main>
  );
}
