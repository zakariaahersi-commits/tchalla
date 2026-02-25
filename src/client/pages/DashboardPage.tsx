import { useState } from 'react';
import { useApp } from '../state';
import {
  MILESTONES,
  TOTAL_DAYS,
  getCurrentMilestone,
  getNextMilestone,
  getDayActions,
} from '../data';
import type { ChallengeStatus, ProofType } from '../types';
import SpellBook from '../components/SpellBook';

function StatusBadge({ status }: { status: ChallengeStatus }) {
  const labels: Record<ChallengeStatus, string> = {
    active: 'ACTIVE',
    at_risk: 'AT RISK',
    shipped: 'SHIPPED',
    killed: 'KILLED',
    pivoted: 'PIVOTED',
  };
  return <span className={`status-badge status-${status}`}>{labels[status]}</span>;
}

function ProgressBar({ day, total }: { day: number; total: number }) {
  const pct = Math.min((day / total) * 100, 100);
  const milestonePositions = MILESTONES.map((m) => (m.day / total) * 100);

  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div
          className={`progress-fill ${day >= 8 ? 'progress-urgent' : ''}`}
          style={{ width: `${pct}%` }}
        />
        {MILESTONES.map((milestone, i) => (
          <div
            key={milestone.day}
            className={`progress-marker ${milestone.day <= day ? 'marker-passed' : ''} ${milestone.isCritical ? 'marker-critical' : ''}`}
            style={{ left: `${milestonePositions[i]}%` }}
            title={milestone.title}
          />
        ))}
      </div>
      <div className="progress-labels">
        <span>DAY 1</span>
        <span>DAY 5</span>
        <span>DAY 10</span>
      </div>
    </div>
  );
}

function ProofUpload({ onUpload }: { onUpload: (type: ProofType, content: string) => void }) {
  const [type, setType] = useState<ProofType>('text');
  const [content, setContent] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!content.trim()) return;
    onUpload(type, content.trim());
    setContent('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  return (
    <div className="proof-upload">
      <h3>UPLOAD PROOF</h3>
      <div className="proof-type-selector">
        <button
          className={`proof-type ${type === 'text' ? 'active' : ''}`}
          onClick={() => setType('text')}
        >
          Text
        </button>
        <button
          className={`proof-type ${type === 'link' ? 'active' : ''}`}
          onClick={() => setType('link')}
        >
          Link
        </button>
        <button
          className={`proof-type ${type === 'screenshot' ? 'active' : ''}`}
          onClick={() => setType('screenshot')}
        >
          Screenshot URL
        </button>
      </div>
      {type === 'text' ? (
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Describe what you did. Be specific. Paste conversation screenshots, feedback received, or outreach evidence."
          rows={4}
        />
      ) : (
        <input
          type="url"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={
            type === 'link' ? 'https://your-landing-page.com' : 'https://imgur.com/your-screenshot'
          }
        />
      )}
      <button className="btn-proof" onClick={handleSubmit} disabled={!content.trim()}>
        {submitted ? 'PROOF SUBMITTED' : 'SUBMIT PROOF'}
      </button>
    </div>
  );
}

function Leaderboard() {
  const { state } = useApp();
  const allMembers = [...state.cohort];

  if (state.challenge) {
    allMembers.push({
      id: 'you',
      name: 'You',
      idea: state.challenge.idea,
      currentDay: state.challenge.currentDay,
      points: state.challenge.points,
      status: state.challenge.status,
      proofsCount: state.challenge.proofs.length,
    });
  }

  allMembers.sort((a, b) => b.points - a.points);

  return (
    <div className="leaderboard">
      <h3>COHORT LEADERBOARD</h3>
      <div className="leaderboard-list">
        {allMembers.map((member, i) => (
          <div key={member.id} className={`lb-row ${member.id === 'you' ? 'lb-you' : ''}`}>
            <span className="lb-rank">#{i + 1}</span>
            <span className="lb-name">{member.name}</span>
            <span className="lb-idea">
              {member.idea.length > 30 ? member.idea.substring(0, 30) + '...' : member.idea}
            </span>
            <StatusBadge status={member.status} />
            <span className="lb-points">{member.points} pts</span>
            <span className="lb-proofs">{member.proofsCount} proofs</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { state, dispatch } = useApp();
  const { challenge } = state;
  const [showSpellBook, setShowSpellBook] = useState(false);

  if (!challenge) {
    dispatch({ type: 'SET_PAGE', page: 'landing' });
    return null;
  }

  const { currentDay } = challenge;
  const currentMilestone = getCurrentMilestone(currentDay);
  const nextMilestone = getNextMilestone(currentDay);
  const todayActions = getDayActions(currentDay);
  const isFinished =
    challenge.status === 'shipped' ||
    challenge.status === 'killed' ||
    challenge.status === 'pivoted';

  const handleProofUpload = (type: ProofType, content: string) => {
    dispatch({
      type: 'ADD_PROOF',
      proof: {
        id: Math.random().toString(36).substring(2, 10),
        day: currentDay,
        type,
        content,
        timestamp: new Date().toISOString(),
        milestoneDay: currentMilestone?.day ?? currentDay,
      },
    });
  };

  const handleDecision = (decision: 'ship' | 'pivot' | 'kill') => {
    dispatch({ type: 'MAKE_DECISION', decision });
  };

  return (
    <div className="dashboard">
      {/* Top Section: Day Counter + Status */}
      <div className="dash-top">
        <div className="day-counter">
          <div className="day-number">DAY {Math.min(currentDay, TOTAL_DAYS)}</div>
          <div className="day-of">OF {TOTAL_DAYS}</div>
        </div>
        <div className="dash-status-area">
          <StatusBadge status={challenge.status} />
          <div className="dash-points">{challenge.points} PTS</div>
        </div>
      </div>

      {/* Progress Bar */}
      <ProgressBar day={currentDay} total={TOTAL_DAYS} />

      {/* Next Milestone */}
      {nextMilestone && !isFinished && (
        <div className={`next-milestone ${nextMilestone.isCritical ? 'milestone-critical' : ''}`}>
          <span className="nm-label">NEXT MILESTONE</span>
          <span className="nm-title">
            {nextMilestone.subtitle}: {nextMilestone.title}
          </span>
          <span className="nm-days">
            {nextMilestone.day - currentDay} day{nextMilestone.day - currentDay !== 1 ? 's' : ''}{' '}
            away
          </span>
        </div>
      )}

      {/* At Risk Warning */}
      {challenge.status === 'at_risk' && (
        <div className="at-risk-warning">
          <div className="arw-icon">!</div>
          <div className="arw-content">
            <strong>YOU ARE AT RISK</strong>
            <p>
              You&rsquo;ve missed {challenge.missedDays} days. Take action now or your idea gets
              auto-killed.
            </p>
          </div>
        </div>
      )}

      {/* Middle Section: Today's Actions */}
      {!isFinished && (
        <div className="dash-middle">
          <div className="today-actions">
            <h3>
              {currentMilestone && currentMilestone.day === currentDay
                ? `MILESTONE: ${currentMilestone.title}`
                : `TODAY'S ACTIONS`}
            </h3>
            <ul className="action-list">
              {todayActions.map((action) => (
                <li key={action} className="action-item">
                  <span className="action-bullet" />
                  {action}
                </li>
              ))}
            </ul>
            <button className="btn-action" onClick={() => dispatch({ type: 'RECORD_ACTION' })}>
              MARK DAILY ACTION COMPLETE
            </button>
          </div>

          {/* Proof Upload */}
          <ProofUpload onUpload={handleProofUpload} />

          {/* SpellBook Toggle */}
          <button className="btn-spellbook" onClick={() => setShowSpellBook(!showSpellBook)}>
            {showSpellBook ? 'CLOSE SPELLBOOK' : 'OPEN SPELLBOOK'}
          </button>
          {showSpellBook && <SpellBook challenge={challenge} />}
        </div>
      )}

      {/* Decision Section (Day 10+) */}
      {currentDay >= TOTAL_DAYS && !isFinished && (
        <div className="decision-prompt">
          <h2>TIME&rsquo;S UP. DECIDE.</h2>
          <p>
            Your 10 days are over. Based on the feedback and signal you&rsquo;ve collected, make
            your call.
          </p>
          <div className="decision-buttons">
            <button className="btn-ship" onClick={() => handleDecision('ship')}>
              SHIP IT
            </button>
            <button className="btn-pivot" onClick={() => handleDecision('pivot')}>
              PIVOT
            </button>
            <button className="btn-kill" onClick={() => handleDecision('kill')}>
              KILL IT
            </button>
          </div>
        </div>
      )}

      {/* Finished State */}
      {isFinished && (
        <div className={`finished-state finished-${challenge.status}`}>
          <h2>
            {challenge.status === 'shipped' && 'SHIPPED.'}
            {challenge.status === 'killed' && 'KILLED.'}
            {challenge.status === 'pivoted' && 'PIVOTED.'}
          </h2>
          <p className="finished-idea">&ldquo;{challenge.idea}&rdquo;</p>
          <div className="finished-stats">
            <div className="stat">
              <div className="stat-value">{challenge.proofs.length}</div>
              <div className="stat-label">Proofs</div>
            </div>
            <div className="stat">
              <div className="stat-value">{challenge.points}</div>
              <div className="stat-label">Points</div>
            </div>
            <div className="stat">
              <div className="stat-value">{Math.min(challenge.currentDay, TOTAL_DAYS)}</div>
              <div className="stat-label">Days</div>
            </div>
          </div>
          <button className="btn-secondary" onClick={() => dispatch({ type: 'RESET' })}>
            START NEW CHALLENGE
          </button>
        </div>
      )}

      {/* Proof History */}
      {challenge.proofs.length > 0 && (
        <div className="proof-history">
          <h3>PROOF LOG</h3>
          <div className="proof-list">
            {[...challenge.proofs].toReversed().map((proof) => (
              <div key={proof.id} className="proof-entry">
                <div className="proof-meta">
                  <span className="proof-day">Day {proof.day}</span>
                  <span className="proof-type-tag">{proof.type}</span>
                  <span className="proof-time">
                    {new Date(proof.timestamp).toLocaleDateString()}
                  </span>
                </div>
                <div className="proof-content">
                  {proof.type === 'link' ? (
                    <a href={proof.content} target="_blank" rel="noopener noreferrer">
                      {proof.content}
                    </a>
                  ) : (
                    proof.content
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Leaderboard */}
      <Leaderboard />

      {/* Your Idea Summary */}
      <div className="idea-summary">
        <h3>YOUR IDEA</h3>
        <p className="is-idea">{challenge.idea}</p>
        <div className="is-details">
          <div>
            <strong>Target:</strong> {challenge.targetUser}
          </div>
          <div>
            <strong>Pain:</strong> {challenge.painPoint}
          </div>
          <div>
            <strong>Kill Criteria:</strong> {challenge.killCriteria}
          </div>
        </div>
      </div>

      {/* Dev Controls */}
      <div className="dev-controls">
        <div className="dev-label">DEV CONTROLS</div>
        <button className="btn-dev" onClick={() => dispatch({ type: 'ADVANCE_DAY' })}>
          ADVANCE DAY
        </button>
        <button className="btn-dev" onClick={() => dispatch({ type: 'RESET' })}>
          RESET ALL
        </button>
      </div>
    </div>
  );
}
