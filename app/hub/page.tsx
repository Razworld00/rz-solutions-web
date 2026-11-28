'use client';

import { useState } from 'react';
import Reveal from '@/components/Reveal';
import HubModuleGrid from '@/components/HubModuleGrid';

export default function HubPage() {
  const [q, setQ] = useState('');
  const [group, setGroup] = useState('all');

  return (
    <main>
      {/* Hero */}
      <section className="section-gap relative overflow-hidden py-12 sm:py-16">
        <div className="pointer-events-none absolute inset-0 opacity-20"><img src="https://images.unsplash.com/photo-1775519520461-6b6e068d9250?auto=format&fit=crop&w=1800&q=80" alt="" className="h-full w-full object-cover" fetchPriority="high" /><div className="absolute inset-0 bg-gradient-to-r from-[#070d1a] via-[#070d1a]/70 to-[#070d1a]/20" /></div>
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[80vw] aspect-square rounded-full bg-brand/6 blur-3xl pointer-events-none" />
        <div className="relative">
          <Reveal>
            <div className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-[0.25em] text-brand">Raznet Intelligence Hub</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-fg">
                One connected workspace
              </h1>
              <p className="text-muted text-base md:text-lg max-w-2xl">
                The Raznet Intelligence Hub is a separate internal operations platform. Your business workflows
                brought together — business development, customer onboarding, process intelligence, proposals,
                project management, finance and governance, AI operations, document centre and more.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Separateness note */}
      <section className="section-gap">
        <Reveal>
          <div className="rounded-xl border border-line/50 bg-surface/60 p-5 text-sm text-muted space-y-2">
            <p className="text-fg font-semibold">Separate internal platform — not part of this corporate website.</p>
            <p>
              The Hub is deployed for internal use by Raznet Solutions teams. It is not integrated with, hosted by, or
              managed through this public corporate website — both systems remain independent, and each is owned by
              its own platform.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Module grid */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-2">17 modules</h2>
          <p className="text-muted mb-8">
            Every application of the workspace, categorised by function. The Hub does not invent live business KPIs —
            these describe the applications and their capabilities.
          </p>
        </Reveal>
        <HubModuleGrid q={q} setQ={setQ} setGroup={setGroup} group={group} />
      </section>

      {/* How it works */}
      <section className="section-gap py-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">How the Hub works</h2>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <p className="text-muted leading-relaxed">
              A central dashboard with navigation, module directory, search, responsive layout and a module launcher.
              Each module loads in an embedded frame and can be opened standalone.
            </p>
            <p className="text-muted leading-relaxed">
              Existing applications remain independent and keep their own data behaviour. The Hub shell does not itself
              create shared authentication, cross-module data synchronisation, central audit logging or tenant
              isolation — those require supported APIs and server-side integration.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Status & access */}
      <section className="section-gap pb-16">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-fg mb-6">Status & access</h2>
          <p className="text-sm text-muted mb-4">
            This internal platform is not exposed through the corporate website. To discuss access to the Hub, contact
            Raznet Solutions through the <a className="text-brand hover:underline" href="/contact">corporate contact
            form</a> — the Hub source and deployment remain with Raznet Systems, and your corporate website deployment
            does not affect it.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/contact"
              className="inline-flex items-center rounded-lg bg-brand/10 border border-brand text-brand px-4 py-2.5 text-sm font-semibold hover:bg-brand/20 transition-colors"
            >
              Contact us about the Hub
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
