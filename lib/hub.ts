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
