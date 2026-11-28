import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { SERVICE_DIVISIONS } from '@/lib/services';

export default function ServicesPage() {
  return (
    <main>
      {/* Hero */}
      <section className="section-gap relative overflow-hidden py-12 sm:py-16">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[70vw] aspect-square rounded-full bg-brand/5 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none bg-[url(/images/services-collage.svg)] bg-center bg-cover opacity-15"></div>
        <div className="relative">
          <Reveal>
            <div className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-[0.25em] text-brand">Service catalogue &amp; indicative price guide</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-fg">
                Six service divisions
              </h1>
              <p className="text-muted text-base md:text-lg max-w-2xl">
                Custom software &amp; application development, AI solutions &amp; intelligent automation, systems integration,
                digital transformation &amp; consulting, managed technology support and capability development.
                Pricing is a planning guide, not a binding tariff.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Service divisions */}
      <section className="section-gap py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          {SERVICE_DIVISIONS.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.04}>
              <div className="flex flex-col gap-4 rounded-xl border border-line/50 bg-surface/60 p-6 hover:border-brand/30 transition-colors">
                <div className="flex items-start gap-3">
                  <span className="text-2xl font-bold text-brand">0{i + 1}</span>
                  <div className="flex-1">
                    <h2 className="text-lg font-bold text-fg leading-snug">{d.name}</h2>
                    <span className="text-xs uppercase tracking-wider text-muted">{d.engagementModels[0]}</span>
                  </div>
                </div>
                <p className="text-sm text-muted leading-relaxed">{d.summary}</p>
                <ul className="flex flex-col gap-1.5 text-xs text-muted">
                  {d.details.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand/60 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 text-xs">
                  {d.engagementModels.map((m) => (
                    <span key={m} className="rounded-full border border-line px-3 py-1 text-muted">{m}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Indicative price anchors */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-2">Indicative commercial framework (ZAR)</h2>
          <p className="text-muted text-sm mb-6">
            The figures below are internal planning anchors to help prepare a tailored quote. They are not approved
            public prices, guarantees or a commitment to deliver at these rates.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
                  <th className="py-3 pr-6 font-semibold">Engagement</th>
                  <th className="py-3 pr-6 font-semibold">Indicative range</th>
                  <th className="py-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/50">
                <tr className="text-fg">
                  <td className="py-3 pr-6">Discovery / requirements workshop</td>
                  <td className="py-3 pr-6 text-brand font-medium">R3,500 – R12,000</td>
                  <td className="py-3 text-muted">One-off; depends on duration and preparation</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">Process / technology assessment</td>
                  <td className="py-3 pr-6 text-brand font-medium">R8,000 – R35,000</td>
                  <td className="py-3 text-muted">Depends on sites, systems and depth</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">Small business website / landing experience</td>
                  <td className="py-3 pr-6 text-brand font-medium">R12,000 – R45,000</td>
                  <td className="py-3 text-muted">Content, design, integrations and hosting affect price</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">Custom application / workflow MVP</td>
                  <td className="py-3 pr-6 text-brand font-medium">R45,000 – R180,000+</td>
                  <td className="py-3 text-muted">Final scope and integrations determine price</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">API / systems integration</td>
                  <td className="py-3 pr-6 text-brand font-medium">R15,000 – R90,000+</td>
                  <td className="py-3 text-muted">Per integration scope; complexity varies</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">Automation / AI proof of concept</td>
                  <td className="py-3 pr-6 text-brand font-medium">R20,000 – R100,000+</td>
                  <td className="py-3 text-muted">Model, data, security and usage costs assessed separately</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">Managed support retainer</td>
                  <td className="py-3 pr-6 text-brand font-medium">R3,000 – R18,000+ per month</td>
                  <td className="py-3 text-muted">Hours, response targets and systems covered defined in SLA</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">Training session</td>
                  <td className="py-3 pr-6 text-brand font-medium">R2,500 – R8,000</td>
                  <td className="py-3 text-muted">Per session; preparation, duration and group size affect price</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* Engagement notes */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">How we engage</h2>
          <ol className="grid md:grid-cols-2 gap-4 text-sm">
            <li className="rounded-xl border border-line/50 bg-surface/60 p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">1. Understand</span>
              <p className="text-muted mt-1 leading-relaxed">Discovery conversation, requirements and success measures.</p>
            </li>
            <li className="rounded-xl border border-line/50 bg-surface/60 p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">2. Design</span>
              <p className="text-muted mt-1 leading-relaxed">Recommended approach, scope, assumptions, risks and delivery plan.</p>
            </li>
            <li className="rounded-xl border border-line/50 bg-surface/60 p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">3. Deliver</span>
              <p className="text-muted mt-1 leading-relaxed">Agreed milestones, progress communication, testing and customer reviews.</p>
            </li>
            <li className="rounded-xl border border-line/50 bg-surface/60 p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">4. Support</span>
              <p className="text-muted mt-1 leading-relaxed">Handover, documentation, training and optional ongoing support.</p>
            </li>
          </ol>
        </Reveal>
      </section>

      {/* Commercial notes */}
      <section className="section-gap pb-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">Commercial notes</h2>
          <ul className="space-y-2 text-sm text-muted">
            <li>All amounts are indicative South African rand values and must be validated before customer issue.</li>
            <li>VAT treatment is to be confirmed; do not add or omit VAT without checking current registration status and applicable rules.</li>
            <li>Cloud hosting, AI model usage, third-party licences, travel and external services are excluded unless expressly included in a signed quotation.</li>
            <li>Projects should use written scope, milestones, acceptance criteria, change control and payment terms.</li>
            <li>Security, POPIA, data residency, access control and retention requirements are assessed per engagement.</li>
            <li>RazCode remains an active-development product; do not promise production availability or unverified features.</li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center rounded-lg bg-brand/10 border border-brand text-brand px-4 py-2.5 text-sm font-semibold hover:bg-brand/20 transition-colors">
              Request a quote
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
