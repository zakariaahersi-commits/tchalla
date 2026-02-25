import { useApp } from '../state';
import { CHALLENGE_FEE, TOTAL_DAYS } from '../data';

export default function LandingPage() {
  const { dispatch } = useApp();

  return (
    <div className="landing">
      <div className="landing-hero">
        <div className="landing-badge">10-DAY CHALLENGE</div>
        <h1 className="landing-title">
          SHIP IT
          <br />
          <span className="landing-or">OR</span>
          <br />
          KILL IT.
        </h1>
        <p className="landing-subtitle">
          Stop overthinking. Stop polishing in private.
          <br />
          In {TOTAL_DAYS} days, your idea faces the real world &mdash; or dies with evidence.
        </p>
        <p className="landing-tagline">No limbo. No &ldquo;almost.&rdquo;</p>
      </div>

      <div className="landing-how">
        <h2>HOW IT WORKS</h2>
        <div className="landing-steps">
          <div className="landing-step">
            <div className="step-day">DAY 1</div>
            <div className="step-title">Define the Target</div>
            <div className="step-desc">
              One-sentence problem. Kill criteria set. No research rabbit holes.
            </div>
          </div>
          <div className="landing-step">
            <div className="step-day">DAY 3</div>
            <div className="step-title">Offer Clarity</div>
            <div className="step-desc">
              Value prop locked. Landing page drafted. First post written.
            </div>
          </div>
          <div className="landing-step step-critical">
            <div className="step-day">DAY 5</div>
            <div className="step-title">Public Exposure</div>
            <div className="step-desc">Post publicly. Share with 5+ people. No more hiding.</div>
          </div>
          <div className="landing-step">
            <div className="step-day">DAY 7</div>
            <div className="step-title">Real Outreach</div>
            <div className="step-desc">
              DM strangers. Collect real objections. Get uncomfortable.
            </div>
          </div>
          <div className="landing-step step-final">
            <div className="step-day">DAY 10</div>
            <div className="step-title">Decision</div>
            <div className="step-desc">Ship, pivot, or kill. The system forces closure.</div>
          </div>
        </div>
      </div>

      <div className="landing-rules">
        <h2>THE RULES</h2>
        <ul>
          <li>You join a cohort of 20&ndash;50 challengers</li>
          <li>Your progress is public on the leaderboard</li>
          <li>Miss 2 days? You get an &ldquo;AT RISK&rdquo; warning</li>
          <li>No decision by Day 10? Auto-kill. No mercy.</li>
          <li>Every idea must go public at least once</li>
        </ul>
      </div>

      <div className="landing-quote">
        <blockquote>
          &ldquo;You don&rsquo;t need better ideas.
          <br />
          You need consequences.&rdquo;
        </blockquote>
      </div>

      <div className="landing-cta">
        <button className="btn-commit" onClick={() => dispatch({ type: 'COMMIT' })}>
          START THE CHALLENGE &mdash; ${CHALLENGE_FEE}
        </button>
        <p className="cta-note">One-time fee. One idea. Ten days. No refunds.</p>
      </div>
    </div>
  );
}
