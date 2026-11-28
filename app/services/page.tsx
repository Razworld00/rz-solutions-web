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
              <div className="group flex flex-col gap-4 overflow-hidden rounded-xl border border-line/50 bg-surface/60 pb-6 hover:border-brand/30 transition-colors">
                <div className="relative h-36 overflow-hidden">
                  <img src={["https://images.unsplash.com/photo-1753715613434-9c7cb58876b9?auto=format&fit=crop&w=1100&q=80","https://images.unsplash.com/photo-1789845043994-0741ead89a50?auto=format&fit=crop&w=1100&q=80","https://images.unsplash.com/photo-1775519520461-6b6e068d9250?auto=format&fit=crop&w=1100&q=80","https://images.unsplash.com/photo-1752614671052-92e18f534db1?auto=format&fit=crop&w=1100&q=80","https://images.unsplash.com/photo-1775519520461-6b6e068d9250?auto=format&fit=crop&w=1100&q=80","https://images.unsplash.com/photo-1719400471588-575b23e27bd7?auto=format&fit=crop&w=1100&q=80"][i]} alt="" loading="lazy" className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1323] via-transparent to-transparent" />
                </div>
                <div className="flex flex-col gap-4 px-6">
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
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Indicative price anchors */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-2">Engagement &amp; pricing</h2>
          <p className="text-muted text-sm mb-6">
            Every engagement is priced around your actual scope, systems and outcomes — not a public rate card.
            Tell us what you need and we will prepare a tailored quotation with clear deliverables, assumptions and terms.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
                  <th className="py-3 pr-6 font-semibold">Engagement</th>
                  <th className="py-3 pr-6 font-semibold">Pricing</th>
                  <th className="py-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/50">
                <tr className="text-fg">
                  <td className="py-3 pr-6">Discovery / requirements workshop</td>
                  <td className="py-3 pr-6"><Link href="/contact" className="font-medium text-brand hover:underline">Contact us for pricing →</Link></td>
                  <td className="py-3 text-muted">One-off; depends on duration and preparation</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">Process / technology assessment</td>
                  <td className="py-3 pr-6"><Link href="/contact" className="font-medium text-brand hover:underline">Contact us for pricing →</Link></td>
                  <td className="py-3 text-muted">Depends on sites, systems and depth</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">Small business website / landing experience</td>
                  <td className="py-3 pr-6"><Link href="/contact" className="font-medium text-brand hover:underline">Contact us for pricing →</Link></td>
                  <td className="py-3 text-muted">Scope depends on content, design, integrations and hosting</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">Custom application / workflow MVP</td>
                  <td className="py-3 pr-6"><Link href="/contact" className="font-medium text-brand hover:underline">Contact us for pricing →</Link></td>
                  <td className="py-3 text-muted">Final scope and integrations define the quote</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">API / systems integration</td>
                  <td className="py-3 pr-6"><Link href="/contact" className="font-medium text-brand hover:underline">Contact us for pricing →</Link></td>
                  <td className="py-3 text-muted">Per integration scope; complexity varies</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">Automation / AI proof of concept</td>
                  <td className="py-3 pr-6"><Link href="/contact" className="font-medium text-brand hover:underline">Contact us for pricing →</Link></td>
                  <td className="py-3 text-muted">Model, data, security and usage costs assessed separately</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">Managed support retainer</td>
                  <td className="py-3 pr-6"><Link href="/contact" className="font-medium text-brand hover:underline">Contact us for pricing →</Link></td>
                  <td className="py-3 text-muted">Hours, response targets and systems covered defined in SLA</td>
                </tr>
                <tr className="text-fg">
                  <td className="py-3 pr-6">Training session</td>
                  <td className="py-3 pr-6"><Link href="/contact" className="font-medium text-brand hover:underline">Contact us for pricing →</Link></td>
                  <td className="py-3 text-muted">Per session; preparation, duration and group size are factored in</td>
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
            <li>Pricing is confirmed in a written quotation after we understand your scope, systems and desired outcomes.</li>
            <li>VAT treatment is confirmed per quotation in line with current registration status and applicable rules.</li>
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
