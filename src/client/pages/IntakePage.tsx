import { useState } from 'react';
import { useApp } from '../state';
import type { Challenge } from '../types';

function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

function generateRefinement(idea: string, target: string, pain: string) {
  return {
    refinedProblem: `${target} struggle with ${pain.toLowerCase()}. "${idea}" provides a direct solution by removing friction and delivering value where existing alternatives fail.`,
    killCriteria: `If fewer than 5 people from the target audience respond positively within 7 days of public exposure, kill the idea. If zero inbound interest after Day 5 post, kill immediately.`,
    speedPlan: [
      'Day 1-2: Lock problem statement and identify 10 potential users',
      'Day 3-4: Create landing page + draft first public post',
      'Day 5: Go live publicly — post + direct outreach to 5+ people',
      'Day 6-7: DM 10+ strangers, collect feedback and objections',
      'Day 8-9: Analyze signal — are people actually interested?',
      'Day 10: Ship, pivot, or kill based on real evidence',
    ],
  };
}

export default function IntakePage() {
  const { dispatch } = useApp();
  const [idea, setIdea] = useState('');
  const [targetUser, setTargetUser] = useState('');
  const [painPoint, setPainPoint] = useState('');
  const [step, setStep] = useState<'input' | 'review'>('input');
  const [refinement, setRefinement] = useState<ReturnType<typeof generateRefinement> | null>(null);

  const canSubmit =
    idea.trim().length > 10 && targetUser.trim().length > 3 && painPoint.trim().length > 5;

  const handleGenerate = () => {
    const result = generateRefinement(idea, targetUser, painPoint);
    setRefinement(result);
    setStep('review');
  };

  const handleStart = () => {
    if (!refinement) return;

    const challenge: Challenge = {
      id: generateId(),
      idea: idea.trim(),
      targetUser: targetUser.trim(),
      painPoint: painPoint.trim(),
      refinedProblem: refinement.refinedProblem,
      killCriteria: refinement.killCriteria,
      speedPlan: refinement.speedPlan,
      status: 'active',
      startDate: new Date().toISOString(),
      currentDay: 1,
      proofs: [],
      points: 0,
      lastActionDate: null,
      missedDays: 0,
      cohortId: 'cohort-' + generateId(),
      decision: null,
      decisionDate: null,
    };

    dispatch({ type: 'CREATE_CHALLENGE', challenge });
  };

  if (step === 'review' && refinement) {
    return (
      <div className="intake">
        <div className="intake-header">
          <div className="intake-step-badge">STEP 2 OF 2</div>
          <h1>YOUR BATTLE PLAN</h1>
          <p className="intake-desc">
            Review your AI-generated execution plan. Bias toward action.
          </p>
        </div>

        <div className="intake-review">
          <div className="review-section">
            <h3>REFINED PROBLEM</h3>
            <p>{refinement.refinedProblem}</p>
          </div>

          <div className="review-section review-kill">
            <h3>KILL CRITERIA</h3>
            <p>{refinement.killCriteria}</p>
          </div>

          <div className="review-section">
            <h3>SPEED-TO-TEST PLAN</h3>
            <ol>
              {refinement.speedPlan.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="intake-actions">
          <button className="btn-secondary" onClick={() => setStep('input')}>
            EDIT INPUTS
          </button>
          <button className="btn-commit" onClick={handleStart}>
            BEGIN DAY 1
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="intake">
      <div className="intake-header">
        <div className="intake-step-badge">STEP 1 OF 2</div>
        <h1>WHAT&rsquo;S THE IDEA?</h1>
        <p className="intake-desc">
          Keep it raw. Keep it simple. You&rsquo;re not writing a pitch deck &mdash; you&rsquo;re
          defining a target.
        </p>
      </div>

      <div className="intake-form">
        <div className="form-group">
          <label htmlFor="idea">Your idea in one paragraph</label>
          <textarea
            id="idea"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="e.g. A tool that helps freelancers send professional invoices in under 60 seconds using AI to auto-fill client details and payment terms."
            rows={4}
            maxLength={500}
          />
          <div className="char-count">{idea.length}/500</div>
        </div>

        <div className="form-group">
          <label htmlFor="target">Who is it for?</label>
          <input
            id="target"
            type="text"
            value={targetUser}
            onChange={(e) => setTargetUser(e.target.value)}
            placeholder="e.g. Solo freelancers who lose time on admin work"
            maxLength={150}
          />
        </div>

        <div className="form-group">
          <label htmlFor="pain">What pain does it solve?</label>
          <input
            id="pain"
            type="text"
            value={painPoint}
            onChange={(e) => setPainPoint(e.target.value)}
            placeholder="e.g. Creating invoices takes too long and feels unprofessional"
            maxLength={200}
          />
        </div>

        <button className="btn-commit" disabled={!canSubmit} onClick={handleGenerate}>
          GENERATE BATTLE PLAN
        </button>

        {!canSubmit && <p className="form-hint">Fill in all fields to continue. Be specific.</p>}
      </div>
    </div>
  );
}
