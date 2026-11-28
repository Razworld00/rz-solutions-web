// Unit tests for the interactive assessment scoring logic (app/assessments/scoring.ts).
// Usage: node --experimental-strip-types scripts/test-scoring.mjs
import assert from 'node:assert/strict';
import {
  BUSINESS_AUTOMATION_QUESTIONS,
  AI_READINESS_QUESTIONS,
  businessAutomationResult,
  aiReadinessResult,
  scoreBusinessAutomation,
  scoreAiReadiness,
} from '../app/assessments/scoring.ts';

function answersFrom(questions, level) {
  return Object.fromEntries(questions.map((q) => [q.id, level]));
}

// Business automation scorecard (5 questions × 1–5 = 5–25)
const bDefault = answersFrom(BUSINESS_AUTOMATION_QUESTIONS, 3);
assert.equal(BUSINESS_AUTOMATION_QUESTIONS.length, 5);
assert.equal(scoreBusinessAutomation(bDefault), 15);
assert.equal(businessAutomationResult(15).tier, 'growing');
assert.equal(businessAutomationResult(6).tier, 'starting');
assert.equal(businessAutomationResult(12).tier, 'starting');
assert.equal(businessAutomationResult(13).tier, 'growing');
assert.equal(businessAutomationResult(25).tier, 'matured');
assert.equal(businessAutomationResult(24).tier, 'matured');
assert.equal(businessAutomationResult(businessAutomationResult(3).score).tier, 'starting');

const bLow = answersFrom(BUSINESS_AUTOMATION_QUESTIONS, 1);
assert.equal(scoreBusinessAutomation(bLow), 5);
assert.equal(businessAutomationResult(5).tier, 'starting');

// Out-of-range answers clamp into 1..5; missing → 1.
const bMixed = Object.assign({}, bDefault, { manual_processes: 0, automation_tools: 9, data_consistency: undefined });
assert.equal(scoreBusinessAutomation(bMixed), 1 + 5 + 1 + 3 + 3);

// AI readiness scorecard (6 questions × 0–5 = 0–30)
const aDefault = answersFrom(AI_READINESS_QUESTIONS, 3);
assert.equal(AI_READINESS_QUESTIONS.length, 6);
assert.equal(scoreAiReadiness(aDefault), 18);
assert.equal(aiReadinessResult(18).tier, 'growing');
assert.equal(aiReadinessResult(9).tier, 'foundations');
assert.equal(aiReadinessResult(10).tier, 'growing');
assert.equal(aiReadinessResult(19).tier, 'growing');
assert.equal(aiReadinessResult(20).tier, 'optimised');
assert.equal(aiReadinessResult(30).tier, 'optimised');

const aLow = answersFrom(AI_READINESS_QUESTIONS, 0);
assert.equal(scoreAiReadiness(aLow), 0);
assert.equal(aiReadinessResult(0).tier, 'foundations');

console.log('test-scoring: OK');
