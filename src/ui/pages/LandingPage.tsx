import { Link } from "react-router-dom";
import { Shell } from "../components/layout/Shell";
import { HeroIntentPanel } from "../components/landing/HeroIntentPanel";

export function LandingPage() {
  return (
    <Shell>
      <section className="heroSurface reveal">
        <div className="heroGridCentered">
          <div className="kicker reveal">Hiring Intent Platform</div>

          <h1 className="h1 reveal delay1">
            Hiring intent,
            <br />
            enforced.
          </h1>

          <p className="lead heroCopy reveal delay2">
            Fake hiring exists because intent is cheap.
            <br />
            This demo makes intent <strong style={{ color: "var(--fg)", fontWeight: 760 }}>measurable</strong>,{" "}
            <strong style={{ color: "var(--fg)", fontWeight: 760 }}>visible</strong>, and{" "}
            <strong style={{ color: "var(--fg)", fontWeight: 760 }}>enforceable</strong> — without AI.
          </p>

          <div className="heroActions reveal delay3">
            <Link to="/jobs" className="button buttonPrimary">
              Open demo
            </Link>
            <Link to="/jobs/new" className="button">
              Create role
            </Link>
            <Link to="/reset" className="button">
              Reset & seed roles
            </Link>
          </div>

          <div className="row reveal delay4" style={{ justifyContent: "center", flexWrap: "wrap" }}>
            <span className="pill pillAccent">Deterministic score</span>
            <span className="pill">Quota enforced</span>
            <span className="pill">Deadline enforced</span>
            <span className="pill">Outcome required</span>
          </div>

          <div className="heroSecondaryGrid">
            <ul className="featureBullets reveal">
              <li className="featureBullet">
                <span className="bulletDot" aria-hidden="true" />
                <p className="lead">
                  Intent score (0–100) is derived from real constraints: budget clarity, verified owner, deadline,
                  quota, and commitment.
                </p>
              </li>
              <li className="featureBullet">
                <span className="bulletDot" aria-hidden="true" />
                <p className="lead">Quota + deadline freeze roles automatically. Pipelines are bounded by design — no endless interviewing.</p>
              </li>
              <li className="featureBullet">
                <span className="bulletDot" aria-hidden="true" />
                <p className="lead">Frozen roles must resolve: hire, or close with a structured reason that stays visible.</p>
              </li>
            </ul>

            <HeroIntentPanel />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="sectionHeader reveal">
          <div className="kicker">About</div>
          <h2 className="h2" style={{ marginTop: 10 }}>
            Most hiring systems optimize pipelines, not decisions.
          </h2>
          <p className="lead sectionSubtitle">
            Roles can stay open indefinitely, interviews can loop endlessly, and candidates pay the cost of indecision.
            HIP treats time and attention as scarce resources — and enforces outcomes.
          </p>
        </div>

        <div className="grid3 reveal">
          <div className="card cardHover">
            <div className="cardKicker">Signals</div>
            <div className="cardTitle">Make intent visible</div>
            <p className="lead cardBody">
              Budget range, owner email + verification, decision deadline, interview limit, commitment.
            </p>
          </div>

          <div className="card cardHover">
            <div className="cardKicker">Enforcement</div>
            <div className="cardTitle">Freeze on violation</div>
            <p className="lead cardBody">
              If quota is reached or the deadline passes, the role freezes and cannot keep interviewing.
            </p>
          </div>

          <div className="card cardHover">
            <div className="cardKicker">Accountability</div>
            <div className="cardTitle">Outcomes are mandatory</div>
            <p className="lead cardBody">
              Hire, or close with a reason. Closures remain visible so the system can’t hide low intent.
            </p>
          </div>
        </div>

        <div className="grid2 reveal" style={{ marginTop: 14 }}>
          <div className="card">
            <div className="cardKicker">How it works</div>

            <div style={{ marginTop: 14, display: "grid", gap: 14 }}>
              <Step index={1} title="Create a role" text="Add real constraints. The score updates as signals become concrete." />
              <Step index={2} title="Enforcement kicks in" text="Quota and deadline freeze roles automatically. No endless pipelines." />
              <Step index={3} title="Resolve the outcome" text="Hire, or close with a reason. The decision stays visible." />
            </div>
          </div>

          <div className="card">
            <div className="cardKicker">Scope</div>
            <div className="cardTitle">What this is — and is not</div>

            <p className="lead" style={{ marginTop: 10 }}>
              This is not a full hiring platform. It intentionally avoids ATS workflows, automation, notifications,
              and org management.
            </p>

            <p className="lead" style={{ marginTop: 10 }}>
              It is a focused demo showing how enforceable constraints can reduce noise, protect candidate time, and
              make hiring more honest.
            </p>

            <div className="card cardSoft" style={{ marginTop: 16 }}>
              <div className="cardKicker">Start here</div>
              <div className="cardTitle" style={{ fontSize: 18 }}>
                Run the demo in 30 seconds.
              </div>
              <p className="lead" style={{ marginTop: 8 }}>
                Reset seeds roles across low / medium / frozen so the mechanics show immediately.
              </p>

              <div className="row" style={{ marginTop: 14, justifyContent: "flex-start", flexWrap: "wrap" }}>
                <Link to="/reset" className="button">
                  Reset & seed
                </Link>
                <Link to="/jobs" className="button buttonPrimary">
                  Open demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}

function Step(props: { index: number; title: string; text: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "28px 1fr", gap: 14, alignItems: "start" }}>
      <div
        aria-hidden="true"
        style={{
          width: 28,
          height: 28,
          borderRadius: 999,
          background: "var(--accent-soft)",
          border: "1px solid rgba(91, 94, 247, 0.20)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "rgba(39, 42, 120, 0.9)",
          fontWeight: 760,
          fontSize: 12,
        }}
      >
        {props.index}
      </div>

      <div>
        <div style={{ fontWeight: 760, letterSpacing: "-0.01em" }}>{props.title}</div>
        <p className="lead" style={{ marginTop: 6 }}>
          {props.text}
        </p>
      </div>
    </div>
  );
}