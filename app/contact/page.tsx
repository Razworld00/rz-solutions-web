import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';
import { COMPANY_ADDRESS_NOTE, COMPANY_VAT_STATUS } from '@/lib/site';

export default function ContactPage() {
  return (
    <main>
      {/* Hero */}
      <section className="section-gap relative overflow-hidden py-12 sm:py-16">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[80vw] aspect-square rounded-full bg-brand/6 blur-3xl pointer-events-none" />
        <div className="relative">
          <Reveal>
            <div className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-[0.25em] text-brand">Lead capture</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-fg">
                Get in touch
              </h1>
              <p className="text-muted text-base md:text-lg max-w-2xl">
                Send an enquiry about services, a project, the RazCode pilot or anything else. Every enquiry is stored
                in our PostgreSQL records.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact form */}
      <section className="section-gap py-10">
        <Reveal>
          <div className="max-w-2xl rounded-xl border border-line/50 bg-surface/60 p-6 sm:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </section>

      {/* Notes */}
      <section className="section-gap pb-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">Before you send</h2>
          <ul className="space-y-2 text-sm text-muted">
            <li>{COMPANY_ADDRESS_NOTE}</li>
            <li>{COMPANY_VAT_STATUS}.</li>
            <li>Response time: initial acknowledgement within two business days — the exact response time depends on the service arrangement.</li>
          </ul>
          <p className="text-sm text-muted mt-3">
            The enquiry form captures your name, organisation, email, phone, service interest and message — it is
            recorded in our database. After you submit, the result on this page is immediate: success or the reason
            it could not be recorded.
          </p>
        </Reveal>
      </section>
    </main>
  );
}
