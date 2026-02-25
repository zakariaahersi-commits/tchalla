import { useApp } from '../state';

export default function DecisionPage() {
  const { state, dispatch } = useApp();
  const { challenge } = state;

  if (!challenge || !challenge.decision) {
    return (
      <div className="decision-page">
        <h1>NO DECISION YET</h1>
        <button
          className="btn-secondary"
          onClick={() => dispatch({ type: 'SET_PAGE', page: 'dashboard' })}
        >
          BACK TO DASHBOARD
        </button>
      </div>
    );
  }

  const decisionLabels = {
    ship: { title: 'SHIPPED', emoji: '', class: 'shipped' },
    pivot: { title: 'PIVOTED', emoji: '', class: 'pivoted' },
    kill: { title: 'KILLED', emoji: '', class: 'killed' },
  };

  const { title, class: statusClass } = decisionLabels[challenge.decision];

  return (
    <div className="decision-page">
      <div className={`decision-result decision-${statusClass}`}>
        <div className={`decision-badge badge-${statusClass}`}>{title}</div>
        <h1 className="decision-idea">&ldquo;{challenge.idea}&rdquo;</h1>

        {challenge.decision === 'ship' && (
          <div className="decision-message">
            <h2>Your idea survived 10 days of real-world exposure.</h2>
            <p>
              You posted publicly. You DM&rsquo;d strangers. You collected real feedback. And you
              decided the signal was strong enough to keep going.
            </p>
            <p className="decision-next">
              <strong>What&rsquo;s next:</strong> Build the MVP. Keep shipping. Keep distributing.
              The hardest part is behind you &mdash; you proved you can execute.
            </p>
          </div>
        )}

        {challenge.decision === 'pivot' && (
          <div className="decision-message">
            <h2>You found signal &mdash; but not where you expected.</h2>
            <p>
              The feedback told you something. Your idea has potential, but the angle, audience, or
              approach needs to change. That&rsquo;s not failure &mdash; that&rsquo;s intelligence.
            </p>
            <p className="decision-next">
              <strong>What&rsquo;s next:</strong> Start a new challenge with the refined idea. Use
              what you learned. Ship faster this time.
            </p>
          </div>
        )}

        {challenge.decision === 'kill' && (
          <div className="decision-message">
            <h2>You killed it with evidence. That&rsquo;s a win.</h2>
            <p>
              Most people hold onto dead ideas for months &mdash; even years. You tested yours in 10
              days and made a clear call. You saved yourself from building something nobody wants.
            </p>
            <p className="decision-next">
              <strong>What&rsquo;s next:</strong> Start a new challenge. You now know the process.
              Your next idea will be sharper.
            </p>
          </div>
        )}

        <div className="decision-stats">
          <div className="stat">
            <div className="stat-value">{Math.min(challenge.currentDay, 10)}</div>
            <div className="stat-label">Days Active</div>
          </div>
          <div className="stat">
            <div className="stat-value">{challenge.proofs.length}</div>
            <div className="stat-label">Proofs Submitted</div>
          </div>
          <div className="stat">
            <div className="stat-value">{challenge.points}</div>
            <div className="stat-label">Points Earned</div>
          </div>
        </div>

        {challenge.proofs.length > 0 && (
          <div className="decision-proofs">
            <h3>YOUR PROOF LOG</h3>
            <div className="proof-timeline">
              {challenge.proofs.map((proof) => (
                <div key={proof.id} className="proof-timeline-item">
                  <div className="ptl-day">Day {proof.day}</div>
                  <div className="ptl-content">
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

        <div className="decision-cta">
          <button className="btn-commit" onClick={() => dispatch({ type: 'RESET' })}>
            START A NEW CHALLENGE
          </button>
        </div>
      </div>
    </div>
  );
}
