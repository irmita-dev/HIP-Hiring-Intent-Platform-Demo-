import { Link, useParams } from "react-router-dom";
import { Shell } from "../components/layout/Shell";
import { jobsService } from "../composition/jobsService";
import { useAsync } from "../hooks/useAsync";
import { IntentBadge } from "../components/jobs/IntentBadge";

export function CandidateViewPage() {
  const params = useParams();
  const jobId = params.jobId ?? "";

  const state = useAsync(() => jobsService.getCandidateJobView.execute({ jobId }), [jobId]);

  if (!jobId) {
    return (
      <Shell>
        <div className="stack">
          <div className="kicker">Public view</div>
          <h1 className="h2">Invalid link</h1>
          <p className="lead">Missing job id.</p>

          <div className="row" style={{ marginTop: 6 }}>
            <Link to="/" className="button buttonPrimary">
              Back home
            </Link>
            <Link to="/jobs" className="button">
              Internal demo
            </Link>
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      {/* Header */}
      <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
        <div className="stack" style={{ gap: 10, maxWidth: 760 }}>
          <div className="row" style={{ gap: 10, flexWrap: "wrap" }}>
            <span className="pill pillAccent">Public · Read-only</span>
            <span className="pill">Transparency view</span>
          </div>

          <h1 className="h2" style={{ fontSize: 28, letterSpacing: "-0.02em" }}>
            Candidate view
          </h1>

          <p className="lead">
            This view is intentionally public and read-only. You can see intent signals and enforcement status{" "}
            <strong style={{ color: "var(--fg)", fontWeight: 760 }}>before investing time</strong>.
          </p>
        </div>

        <div className="row" style={{ gap: 10 }}>
          <Link to="/jobs" className="button">
            Internal demo
          </Link>
          <Link to="/" className="button">
            Home
          </Link>
        </div>
      </div>

      <div className="rule" style={{ margin: "18px 0" }} />

      {/* Loading */}
      {state.status === "loading" && (
        <div className="card cardSoft">
          <div className="kicker">Loading</div>
          <div className="cardTitle" style={{ fontSize: 18 }}>
            Fetching role…
          </div>
          <p className="lead" style={{ marginTop: 8 }}>
            This page is read-only. No tracking, no engagement tricks — just facts.
          </p>
        </div>
      )}

      {/* Error */}
      {state.status === "error" && (
        <div className="card cardShadow">
          <div className="kicker">Not available</div>
          <div className="cardTitle" style={{ fontSize: 20 }}>
            Role not available
          </div>
          <p className="lead" style={{ marginTop: 8 }}>
            {state.error.message}
          </p>

          <div className="row" style={{ marginTop: 14, flexWrap: "wrap" }}>
            <Link to="/" className="button buttonPrimary">
              Back home
            </Link>
            <Link to="/jobs" className="button">
              Open internal demo
            </Link>
          </div>
        </div>
      )}

      {/* Success */}
      {state.status === "success" && (
        <div className="stack" style={{ gap: 14 }}>
          {/* Top summary card */}
          <div className="card cardShadow">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: 14, flexWrap: "wrap" }}>
              <div className="stack" style={{ gap: 6, minWidth: 240 }}>
                <div className="kicker">Public role</div>
                <div style={{ fontSize: 20, fontWeight: 780, letterSpacing: "-0.02em" }}>{state.data.title}</div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>
                  Job ID: <span style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>{state.data.jobId}</span>
                </div>
              </div>

              <div className="row" style={{ gap: 10, alignItems: "center" }}>
                <span className="pill">Candidate view</span>
                <IntentBadge score={state.data.intent.score} label={state.data.intent.label} />
              </div>
            </div>

            <div className="rule" style={{ margin: "16px 0" }} />

            <div className="row" style={{ flexWrap: "wrap", gap: 10 }}>
              <span className="pill">
                Status: <strong style={{ color: "var(--fg)", fontWeight: 760 }}>{state.data.status}</strong>
              </span>
              <span className={`pill ${state.data.frozen ? "pillAccent" : ""}`}>
                Frozen: <strong style={{ color: "var(--fg)", fontWeight: 760 }}>{state.data.frozen ? "Yes" : "No"}</strong>
              </span>
              <span className="pill">
                Frozen reason:{" "}
                <strong style={{ color: "var(--fg)", fontWeight: 760 }}>{state.data.frozenReason ?? "—"}</strong>
              </span>
            </div>
          </div>

          {/* Main layout */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 360px",
              gap: 14,
              alignItems: "start",
            }}
          >
            {/* Left column */}
            <div className="stack" style={{ gap: 14 }}>
              <div className="card">
                <div className="kicker">Signals</div>
                <div className="cardTitle">Deterministic facts</div>
                <p className="lead" style={{ marginTop: 8 }}>
                  I show only deterministic signals because candidates deserve verifiable information — not vibes.
                </p>

                <div className="rule" style={{ margin: "16px 0" }} />

                <div className="stack" style={{ gap: 10 }}>
                  <SignalRow label="Hiring owner verified" value={state.data.hiringOwner.verified ? "Yes" : "No"} />
                  <SignalRow
                    label="Decision deadline"
                    value={state.data.decisionDeadlineIso ? state.data.decisionDeadlineIso : "Not set"}
                  />
                  <SignalRow
                    label="Interview quota"
                    value={`${state.data.interviews.used} used / ${state.data.interviews.limit} limit`}
                  />
                  <SignalRow
                    label="Commitment"
                    value={state.data.commitment.depositCommitted ? "Deposit committed" : "None"}
                  />
                </div>
              </div>

              <div className="card cardSoft">
                <div className="kicker">Why it matters</div>
                <div className="cardTitle">Bounded time, enforced outcomes</div>
                <p className="lead" style={{ marginTop: 8 }}>
                  If a role is frozen, it cannot continue interviewing. It must be resolved with a hire or a closure.
                </p>
              </div>
            </div>

            {/* Right column (sticky) */}
            <div className="stack" style={{ gap: 14, position: "sticky", top: 96 }}>
              <div className="card">
                <div className="kicker">Interpretation</div>
                <div className="cardTitle">What the score implies</div>

                <div className="rule" style={{ margin: "14px 0" }} />

                <div className="stack" style={{ gap: 12 }}>
                  <MeaningRow title="Low intent" text="Missing signals. Expect delays and loops." />
                  <MeaningRow title="Medium intent" text="Some constraints exist. Risk is reduced, not eliminated." />
                  <MeaningRow title="High intent" text="Clear constraints. Decisions are enforced and auditable." />
                </div>
              </div>

              <div className="card">
                <div className="kicker">Share</div>
                <div className="cardTitle">Read-only link</div>
                <p className="lead" style={{ marginTop: 8 }}>
                  This link is intentionally public and immutable.
                </p>

                <div className="rule" style={{ margin: "14px 0" }} />

                <div style={{ fontSize: 12, color: "var(--muted)" }}>
                  URL:{" "}
                  <span style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", color: "var(--fg)" }}>
                    /c/{jobId}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Responsive fallback */}
          <style>
            {`
              @media (max-width: 980px) {
                .candidate-grid {
                  grid-template-columns: 1fr !important;
                }
              }
            `}
          </style>
        </div>
      )}
    </Shell>
  );
}

function SignalRow(props: { label: string; value: string }) {
  return (
    <div className="row" style={{ justifyContent: "space-between", gap: 12 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: "var(--fg)" }}>{props.label}</div>
      <div style={{ fontSize: 13, color: "var(--muted)", textAlign: "right" }}>{props.value}</div>
    </div>
  );
}

function MeaningRow(props: { title: string; text: string }) {
  return (
    <div>
      <div style={{ fontSize: 13, fontWeight: 740, letterSpacing: "-0.01em", color: "var(--fg)" }}>{props.title}</div>
      <div className="lead" style={{ marginTop: 6, fontSize: 14 }}>
        {props.text}
      </div>
    </div>
  );
}