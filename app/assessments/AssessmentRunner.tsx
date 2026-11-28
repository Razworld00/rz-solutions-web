'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  BUSINESS_AUTOMATION_QUESTIONS,
  AI_READINESS_QUESTIONS,
  businessAutomationResult,
  aiReadinessResult,
  scoreBusinessAutomation,
  scoreAiReadiness,
  type Question,
  type AssessmentSummary,
} from './scoring';

interface ScorecardProps {
  title: string;
  description: string;
  assessmentId: string;
  questions: Question[];
  scoreOf: (levels: number[]) => number;
  resultFor: (score: number) => AssessmentSummary;
}

function Scorecard({ title, description, assessmentId, questions, scoreOf, resultFor }: ScorecardProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [summary, setSummary] = useState<AssessmentSummary | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);

  const answered = questions.filter((q) => typeof answers[q.id] === 'number').length;
  const complete = answered === questions.length;

  function levels(): number[] {
    return questions.map((q) => answers[q.id]);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!complete || busy) return;

    const levelsArr = levels();
    const score = scoreOf(levelsArr);
    const result = resultFor(score);
    const responses: Record<string, number> = {};
    questions.forEach((q, i) => {
      responses[q.id] = levelsArr[i];
    });

    setSaveError(null);
    setSummary(result);
    // Only the first calculation is stored; "View result" just shows it again.
    if (saved) return;

    setBusy(true);
    try {
      const res = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assessment: assessmentId, score, tier: result.tier, responses }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setSaveError(
          data?.error ? String(data.error) : 'We could not save your result to our records — the scorecard result is shown regardless.'
        );
      } else {
        setSaved(true);
      }
    } catch {
      setSaveError('We could not save your result to our records — the scorecard result is shown regardless. Please try again later.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-xl border border-line/50 bg-surface/60 p-6">
      <div>
        <h3 className="text-lg font-bold text-fg">{title}</h3>
        <p className="text-sm text-muted mt-1">{description}</p>
      </div>
      <ol className="space-y-4">
        {questions.map((q) => (
          <li key={q.id} className="space-y-2">
            <p className="text-sm text-fg">{q.text}</p>
            <div className="flex flex-wrap gap-2">
              {q.options.map((o) => {
                const active = answers[q.id] === o.value;
                return (
                  <label
                    key={o.value}
                    className={`cursor-pointer rounded-lg border px-3 py-2 text-sm transition-colors ${
                      active ? 'border-brand/50 bg-brand/10 text-fg' : 'border-line bg-bg-2 text-muted hover:text-fg'
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      value={o.value}
                      checked={active}
                      onChange={() => {
                        setAnswers((a) => ({ ...a, [q.id]: o.value }));
                        setSaved(false);
                      }}
                      className="sr-only"
                    />
                    {o.label}
                  </label>
                );
              })}
            </div>
          </li>
        ))}
      </ol>
      {saveError ? (
        <p role="alert" className="text-sm text-brand-3">{saveError}</p>
      ) : null}
      {!complete ? (
        <p role="status" className="text-sm text-muted">
          Answer all {questions.length} questions to calculate your score ({answered} of {questions.length} answered).
        </p>
      ) : null}
      <button
        type="submit"
        disabled={busy || !complete}
        className="rounded-lg bg-brand/10 border border-brand text-brand px-4 py-2 text-sm font-semibold hover:bg-brand/20 transition-colors disabled:opacity-50"
      >
        {busy ? 'Calculating…' : summary ? 'View result' : 'Calculate score'}
      </button>
      {summary ? (
        <div className="rounded-xl border border-brand/40 bg-brand/5 p-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-3xl font-bold text-fg">
              {summary.score}/{summary.maxScore}
            </span>
            <span className="text-xs uppercase tracking-wider text-muted">Score</span>
            <span className="rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
              {summary.label}
            </span>
          </div>
          <p className="text-sm text-muted mt-2">{summary.summary}</p>
          <h4 className="font-semibold text-fg mt-3">Next steps</h4>
          <ul className="ml-2 mt-1 space-y-1 text-sm text-muted list-disc list-inside">
            {summary.actions.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 mt-4 text-sm text-brand hover:text-brand-dark transition-colors"
          >
            Talk to us about your result →
          </Link>
        </div>
      ) : null}
    </form>
  );
}

export default function AssessmentRunner() {
  const [tab, setTab] = useState<'automation' | 'ai'>('automation');

  const automation = (
    <Scorecard
      key="automation"
      title="Business Automation Readiness Scorecard"
      description="Five questions about your processes, tools and automation. Five answers per question, scored 1–5."
      assessmentId="business-automation-readiness"
      questions={BUSINESS_AUTOMATION_QUESTIONS}
      scoreOf={(levels) => scoreBusinessAutomation(Object.fromEntries(BUSINESS_AUTOMATION_QUESTIONS.map((q, i) => [q.id, levels[i]])))}
      resultFor={businessAutomationResult}
    />
  );
  const ai = (
    <Scorecard
      key="ai"
      title="AI Readiness Self-Assessment"
      description="Six questions about AI adoption in your organisation — automation, governance, skills, measurement and approvals."
      assessmentId="ai-readiness"
      questions={AI_READINESS_QUESTIONS}
      scoreOf={(levels) => scoreAiReadiness(Object.fromEntries(AI_READINESS_QUESTIONS.map((q, i) => [q.id, levels[i]])))}
      resultFor={aiReadinessResult}
    />
  );

  return (
    <div className="space-y-6">
      <div className="flex gap-2 rounded-xl border border-line/50 bg-surface p-1 w-fit">
        <button
          type="button"
          onClick={() => setTab('automation')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${tab === 'automation' ? 'bg-brand/10 text-brand' : 'text-muted hover:text-fg'}`}
        >
          Business Automation Readiness
        </button>
        <button
          type="button"
          onClick={() => setTab('ai')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${tab === 'ai' ? 'bg-brand/10 text-brand' : 'text-muted hover:text-fg'}`}
        >
          AI Readiness
        </button>
      </div>
      {tab === 'automation' ? automation : ai}
    </div>
  );
}
