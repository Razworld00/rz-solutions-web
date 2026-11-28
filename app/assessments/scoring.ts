export interface QuestionOption {
  label: string;
  value: number;
}

export interface Question {
  id: string;
  text: string;
  options: QuestionOption[];
}

export interface AssessmentSummary {
  score: number;
  maxScore: number;
  tier: string;
  label: string;
  summary: string;
  actions: string[];
}

// ---------------------------------------------------------------------------
// Business Automation Readiness Scorecard (5 questions × 5 levels, score 5–25)
// ---------------------------------------------------------------------------

const AUTOMATION_LEVELS: QuestionOption[] = [
  { label: 'None — completely manual or informal', value: 1 },
  { label: 'Foundational — basic tools in use', value: 2 },
  { label: 'Adequate — tools in use, but not consistently', value: 3 },
  { label: 'Good — tools in use, most workflows covered', value: 4 },
  { label: 'Optimised — automated and integrated', value: 5 },
];

export const BUSINESS_AUTOMATION_QUESTIONS: Question[] = [
  {
    id: 'manual_processes',
    text: 'How much of the core business work is still done manually (paper, spreadsheets, phone/email)?',
    options: AUTOMATION_LEVELS,
  },
  {
    id: 'automation_tools',
    text: 'How many automation or digital tools do you already use in day-to-day work?',
    options: AUTOMATION_LEVELS,
  },
  {
    id: 'data_consistency',
    text: 'Is the data from your systems (CRM, finance, project tools) consistent and shared across teams?',
    options: AUTOMATION_LEVELS,
  },
  {
    id: 'system_integration',
    text: 'How connected are your systems — can data flow between your applications automatically?',
    options: AUTOMATION_LEVELS,
  },
  {
    id: 'ai_pilots',
    text: 'Do you run AI or automation pilots? Are they reviewed with standard controls?',
    options: AUTOMATION_LEVELS,
  },
];

export function scoreBusinessAutomation(answers: Record<string, number>): number {
  return BUSINESS_AUTOMATION_QUESTIONS.reduce((sum, q) => {
    const v = answers[q.id];
    if (typeof v !== 'number') return sum + 1;
    return sum + Math.min(Math.max(v, 1), 5);
  }, 0);
}

export function businessAutomationResult(score: number): AssessmentSummary {
  if (score <= 12) {
    return {
      score,
      maxScore: 25,
      tier: 'starting',
      label: 'Getting started',
      summary: 'Many of your business processes are still manual or informal. Automation and integration are limited — there is clear room to begin.',
      actions: [
        'Run a discovery and solution assessment with Raznet Solutions.',
        'Map and prioritise the top workflows to automate first.',
        'Pilot automation on one or two well-defined workflows.',
        'Build a systems integration roadmap for your key tools.',
      ],
    };
  }
  if (score <= 20) {
    return {
      score,
      maxScore: 25,
      tier: 'growing',
      label: 'Growing',
      summary: 'Automation tools and AI pilots exist, but your processes are only partially connected — reviews and approvals are still largely manual.',
      actions: [
        'Run an AI proof of concept on a defined process.',
        'Integrate key systems: CRM, ERP, finance and project tools.',
        'Standardise delivery, testing and approvals for automated work.',
        'Set up managed application support for your tools.',
      ],
    };
  }
  return {
    score,
    maxScore: 25,
    tier: 'matured',
    label: 'Matured',
    summary: 'Automation and AI are embedded, with most processes connected, monitored and supported — ready for structured scaling and custom AI workflows.',
    actions: [
      'Engage Raznet Solutions for custom AI workflows and intelligent automation.',
      'Scale further with training, documentation and capability development.',
      'Plan continuous improvement with managed support and review.',
      'Explore API-level integrations and business intelligence dashboards.',
    ],
  };
}

// ---------------------------------------------------------------------------
// AI Readiness Self-Assessment (6 questions × 5 levels, score 0–30)
// ---------------------------------------------------------------------------

const AI_LEVELS: QuestionOption[] = [
  { label: 'No — not adopted yet', value: 0 },
  { label: 'A few pilots — informal', value: 1 },
  { label: 'Some — in use in parts of the business', value: 2 },
  { label: 'Mostly — embedded in most processes', value: 3 },
  { label: 'Generally — across the organisation', value: 4 },
  { label: 'Yes — governed and measured', value: 5 },
];

export const AI_READINESS_QUESTIONS: Question[] = [
  { id: 'ai_tools', text: 'Do you already run AI-enabled tools or pilots in production?', options: AI_LEVELS },
  { id: 'data', text: 'Is your data accessible, clean and shareable between systems for AI use?', options: AI_LEVELS },
  { id: 'governance', text: 'Do you have documented AI, security and POPIA checks before adopting AI use cases?', options: AI_LEVELS },
  { id: 'skills', text: 'Do your people have AI skills and ongoing training?', options: AI_LEVELS },
  { id: 'metrics', text: 'Do you measure AI adoption and outcomes, with goals and periodic review?', options: AI_LEVELS },
  { id: 'review', text: 'Does an approvals and responsible-AI review happen before AI goes live?', options: AI_LEVELS },
];

export function scoreAiReadiness(answers: Record<string, number>): number {
  return AI_READINESS_QUESTIONS.reduce((sum, q) => {
    const v = answers[q.id];
    if (typeof v !== 'number') return sum;
    return sum + Math.min(Math.max(v, 0), 5);
  }, 0);
}

export function aiReadinessResult(score: number): AssessmentSummary {
  if (score < 10) {
    return {
      score,
      maxScore: 30,
      tier: 'foundations',
      label: 'Foundations',
      summary: 'AI adoption is early — most processes are manual or rely on basic tools. AI is a research activity, not yet routine.',
      actions: [
        'Run an AI readiness assessment with Raznet Solutions.',
        'Map the workflows where AI could first be piloted.',
        'Start with training and capability development.',
        'Define a responsible-AI policy and governance checklist.',
      ],
    };
  }
  if (score <= 19) {
    return {
      score,
      maxScore: 30,
      tier: 'growing',
      label: 'Growing',
      summary: 'AI is used selectively in some areas — you have data and pilots, but adoption, governance and measurement need work.',
      actions: [
        'Start an AI proof of concept on a defined workflow.',
        'Set up security, POPIA and responsible-AI review for AI use.',
        'Introduce documentation, approvals and human review points.',
        'Track adoption with KPIs and periodic review.',
      ],
    };
  }
  return {
    score,
    maxScore: 30,
    tier: 'optimised',
    label: 'Optimised',
    summary: 'AI is embedded in workflows with governance, training and measurement in place — ready to scale with structured pilots and managed delivery.',
    actions: [
      'Expand AI pilots with controlled scope and acceptance criteria.',
      'Engage Raznet Solutions for custom AI workflows and agent automation.',
      'Maintain with managed support and regular capability development.',
      'Set up reporting dashboards and business intelligence.',
    ],
  };
}
