export interface ServiceDivision {
  id: string;
  name: string;
  summary: string;
  details: string[];
  engagementModels: string[];
  priceRanges: { engagement: string; range: string }[];
}

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'custom-software',
    name: 'Custom Software & Application Development',
    summary:
      'Design, build and modernise the applications your business runs on — web applications, internal tools, workflow platforms, dashboards, APIs and portals.',
    details: [
      'Web applications and portals for customers and staff',
      'Internal business tools and workflow systems',
      'Dashboards and analytics views',
      'APIs and application modernisation',
    ],
    engagementModels: ['Fixed-scope project', 'Time-and-materials engagement'],
    priceRanges: [
      { engagement: 'Discovery / requirements workshop', range: 'R3,500 – R12,000' },
      { engagement: 'Custom application / workflow MVP', range: 'R45,000 – R180,000+' },
    ],
  },
  {
    id: 'ai-automation',
    name: 'AI Solutions & Intelligent Automation',
    summary:
      'Turn manual processes into controlled AI and automation — document processing, AI-assisted workflows, knowledge assistants and agent workflows with approvals.',
    details: [
      'AI-assisted workflows and agent-driven task execution',
      'Document processing and knowledge assistants',
      'Process automation with human approval points',
      'Pilot and proof-of-concept development',
    ],
    engagementModels: ['Discovery + proof of concept + implementation', 'Controlled pilot; commercial availability to be confirmed'],
    priceRanges: [{ engagement: 'Automation / AI proof of concept', range: 'R20,000 – R100,000+' }],
  },
  {
    id: 'systems-integration',
    name: 'Systems Integration & Data Workflows',
    summary:
      'Connect systems and data — APIs, integration projects, reporting pipelines, operational dashboards and data exchange between applications.',
    details: [
      'API integration and system connectivity',
      'Data exchange and reporting pipelines',
      'Operational dashboards',
    ],
    engagementModels: ['Integration project or managed service'],
    priceRanges: [{ engagement: 'API / systems integration', range: 'R15,000 – R90,000+' }],
  },
  {
    id: 'digital-transformation',
    name: 'Digital Transformation & Technology Consulting',
    summary:
      'Assess current processes and guide their digital transformation — process assessment, solution architecture, technology roadmaps and implementation oversight.',
    details: [
      'Process assessment and improvement planning',
      'Technology roadmaps and solution architecture',
      'Requirements and implementation oversight',
    ],
    engagementModels: ['Assessment, advisory or programme support'],
    priceRanges: [{ engagement: 'Process / technology assessment', range: 'R8,000 – R35,000' }],
  },
  {
    id: 'managed-support',
    name: 'Managed Technology Support',
    summary:
      'Protect and maintain your systems — application maintenance, monitoring, troubleshooting, updates, user support and continuous improvement.',
    details: [
      'Application maintenance, monitoring and troubleshooting',
      'Updates, user support and service reporting',
      'Continuous improvement proposals',
    ],
    engagementModels: ['Monthly support retainer'],
    priceRanges: [{ engagement: 'Managed support retainer', range: 'R3,000 – R18,000+ per month' }],
  },
  {
    id: 'training',
    name: 'Training & Capability Development',
    summary:
      'Build capability — practical software, AI productivity, digital tools and system-user training for teams and staff.',
    details: [
      'User training and administrator handover',
      'Technical documentation and knowledge transfer',
      'Tailored training programmes',
    ],
    engagementModels: ['Per session, cohort or tailored programme'],
    priceRanges: [{ engagement: 'Training session', range: 'R2,500 – R8,000' }],
  },
];
