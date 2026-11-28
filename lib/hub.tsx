import { useState } from 'react';

export interface HubModule {
  id: string;
  name: string;
  short: string;
  desc: string;
  group: string;
  tag: string;
}

// The Intelligence Hub module directory — mirrored from the canonical
// hub.js module list so the website can show the same catalogue.
export const HUB_MODULES: HubModule[] = [
  { id: 'RazCode-LeadToCustomer', name: 'Lead-to-customer pipeline', short: 'Business development', desc: 'Capture, qualify and progress prospective customers through the sales journey.', group: 'operations', tag: 'Sales' },
  { id: 'RazCode-CustomerOnboarding', name: 'Customer onboarding', short: 'Customer operations', desc: 'Coordinate customer setup, information collection and onboarding milestones.', group: 'operations', tag: 'Onboarding' },
  { id: 'RazCode-BusinessAssessment', name: 'Business assessment', short: 'Process intelligence', desc: 'Assess business needs, identify process gaps and structure improvement opportunities.', group: 'operations', tag: 'Assessment' },
  { id: 'RazCode-ProposalGeneration', name: 'Proposal generation', short: 'Solutions & proposals', desc: 'Prepare structured customer proposals and solution documentation.', group: 'operations', tag: 'Commercial' },
  { id: 'RazCode-ProjectCreation', name: 'Project creation', short: 'Project delivery', desc: 'Set up projects, delivery information and implementation structures.', group: 'operations', tag: 'Projects' },
  { id: 'RazCode-FinanceCommercial', name: 'Finance & commercial', short: 'Commercial management', desc: 'Manage commercial information, costing and financial administration.', group: 'operations', tag: 'Finance' },
  { id: 'RazCode-AIOperationsCentre', name: 'AI operations centre', short: 'AI & agent operations', desc: 'Access the AI operations workspace and its agent management capabilities.', group: 'intelligence', tag: 'AI operations' },
  { id: 'RazCode-BIReporting', name: 'BI reporting', short: 'Business intelligence', desc: 'Explore business reporting, analytics and performance insights.', group: 'intelligence', tag: 'Analytics' },
  { id: 'RazCode-DocumentManagement', name: 'Document management', short: 'Knowledge centre', desc: 'Organise business documents and knowledge resources.', group: 'intelligence', tag: 'Documents' },
  { id: 'RazCode-CustomerSupport', name: 'Customer support', short: 'Customer experience', desc: 'Coordinate customer support activity and service requests.', group: 'customer', tag: 'Support' },
  { id: 'RazCode-CustomerPortal', name: 'Customer portal', short: 'Customer experience', desc: 'Open the customer-facing portal application.', group: 'customer', tag: 'Portal' },
  { id: 'RazCode-ManagedServiceReview', name: 'Managed-service review', short: 'Managed services', desc: 'Review ongoing service delivery and customer account performance.', group: 'customer', tag: 'Service review' },
  { id: 'RazCode-RenewalRetention', name: 'Renewal & retention', short: 'Customer lifecycle', desc: 'Manage renewal preparation and customer retention workflows.', group: 'customer', tag: 'Retention' },
  { id: 'RazCode-FinanceHandoff', name: 'Finance handoff', short: 'Delivery governance', desc: 'Coordinate financial handover information between delivery and finance.', group: 'governance', tag: 'Handoff' },
  { id: 'RazCode-ProjectMilestoneTracker', name: 'Project milestone tracker', short: 'Delivery governance', desc: 'Track project milestones and delivery progress.', group: 'governance', tag: 'Milestones' },
  { id: 'RazCode-TestingAcceptance', name: 'Testing & acceptance', short: 'Quality assurance', desc: 'Manage testing, validation and customer acceptance activities.', group: 'governance', tag: 'QA' },
  { id: 'RazCode-SecurityPOPIA', name: 'Security & POPIA', short: 'Security governance', desc: 'Access the security and privacy governance workspace.', group: 'governance', tag: 'Governance' },
];

export const HUB_GROUPS: { id: string; label: string; count: number }[] = [
  { id: 'all', label: 'All modules', count: HUB_MODULES.length },
  { id: 'operations', label: 'Operations', count: HUB_MODULES.filter((m) => m.group === 'operations').length },
  { id: 'intelligence', label: 'Automation & Intelligence', count: HUB_MODULES.filter((m) => m.group === 'intelligence').length },
  { id: 'customer', label: 'Customer Experience', count: HUB_MODULES.filter((m) => m.group === 'customer').length },
  { id: 'governance', label: 'Governance & Delivery', count: HUB_MODULES.filter((m) => m.group === 'governance').length },
];

/** Interactive module grid for the Intelligence Hub showcase page. */
export default function ModuleGrid({ q, group, setQ, setGroup }: {
  q: string;
  group: string;
  setQ: (v: string) => void;
  setGroup: (v: string) => void;
}) {
  const query = q.trim().toLowerCase();
  const filtered = HUB_MODULES.filter((m) => {
    if (group !== 'all' && m.group !== group) return false;
    if (!query) return true;
    return (
      m.name.toLowerCase().includes(query) ||
      m.short.toLowerCase().includes(query) ||
      m.desc.toLowerCase().includes(query) ||
      m.tag.toLowerCase().includes(query)
    );
  });
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {HUB_GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGroup(g.id)}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${group === g.id
              ? 'bg-brand/10 border-brand text-brand'
              : 'border-line text-muted hover:text-fg hover:border-line/70'}`}
          >
            {g.label} ({g.count})
          </button>
        ))}
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search modules…"
          className="ml-auto min-w-40 rounded-lg border border-line bg-surface px-3 py-1.5 text-sm text-fg placeholder:text-muted focus:outline-none focus:border-brand"
          aria-label="Search hub modules"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-xl border border-line/50 bg-surface/60 px-4 py-8 text-center text-sm text-muted">
            No modules match your search.
          </div>
        ) : (
          filtered.map((m) => (
            <div key={m.id} className="rounded-xl border border-line/50 bg-surface/60 p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-fg">{m.name}</h3>
                <span className="rounded-full border border-line px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted">{m.tag}</span>
              </div>
              <p className="text-sm text-muted mt-1">{m.short}</p>
              <p className="text-xs text-muted mt-2 leading-relaxed">{m.desc}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export { useState as HubUseState } from 'react';
