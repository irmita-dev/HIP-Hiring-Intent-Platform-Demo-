import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Shell } from "../components/layout/Shell";
import { jobsService } from "../composition/jobsService";

export function ResetDemoPage() {
  const nav = useNavigate();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const resetOnly = async () => {
    setError(null);
    setDone(null);
    setBusy(true);
    try {
      jobsService.reset();
      setDone("Demo data cleared.");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const resetAndSeed = async () => {
    setError(null);
    setDone(null);
    setBusy(true);
    try {
      jobsService.reset();
      await jobsService.seedDemo();
      setDone("Seeded 3 roles (low / medium / high frozen).");
      nav("/jobs");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Shell>
      {/* Header */}
      <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
        <div className="stack" style={{ gap: 10, maxWidth: 860 }}>
          <div className="row" style={{ gap: 10, flexWrap: "wrap" }}>
            <span className="pill">Internal</span>
            <span className="pill pillAccent">Reset</span>
          </div>

          <h1 className="h2" style={{ fontSize: 28, letterSpacing: "-0.02em", margin: 0 }}>
            Reset demo
          </h1>

          <p className="lead">
            This demo is meant to be replayable. Reset keeps the narrative clean and the enforcement outcomes predictable.
          </p>
        </div>

        <div className="row" style={{ gap: 10, flexWrap: "wrap" }}>
          <button className="button" onClick={resetOnly} disabled={busy} aria-disabled={busy}>
            {busy ? "Working…" : "Clear data"}
          </button>

          <button className="button buttonPrimary" onClick={resetAndSeed} disabled={busy} aria-disabled={busy}>
            {busy ? "Working…" : "Reset + seed roles"}
          </button>

          <Link to="/jobs" className="button">
            Back to jobs
          </Link>
        </div>
      </div>

      <div className="rule" style={{ margin: "18px 0" }} />

      {/* Feedback */}
      {done ? (
        <div
          className="card cardSoft reveal"
          style={{
            borderColor: "rgba(34, 197, 94, 0.20)",
            background: "rgba(34, 197, 94, 0.05)",
          }}
        >
          <div className="kicker">Done</div>
          <div className="cardTitle" style={{ fontSize: 18 }}>
            Reset completed
          </div>
          <p className="lead" style={{ marginTop: 8 }}>
            {done}
          </p>
        </div>
      ) : null}

      {error ? (
        <div
          className="card cardSoft reveal"
          style={{
            borderColor: "rgba(239, 68, 68, 0.22)",
            background: "rgba(239, 68, 68, 0.04)",
          }}
        >
          <div className="kicker">Failed</div>
          <div className="cardTitle" style={{ fontSize: 18 }}>
            Could not reset
          </div>
          <p className="lead" style={{ marginTop: 8 }}>
            {error}
          </p>
        </div>
      ) : null}

      {/* Next steps */}
      <div className="card reveal">
        <div className="kicker">What to try next</div>
        <div className="cardTitle">A fast walkthrough</div>

        <div className="rule" style={{ margin: "14px 0" }} />

        <div style={{ display: "grid", gap: 12 }}>
          <Step index={1} title="Resolve a frozen role" text="Open a frozen role and force an outcome: hire or close with a reason." />
          <Step index={2} title="Verify transparency" text="Open the candidate view and confirm the signals are visible and read-only." />
          <Step index={3} title="Observe penalties" text="Close a role and see how it reduces trust via an intent penalty." />
        </div>

        <div className="row" style={{ marginTop: 16, gap: 10, flexWrap: "wrap" }}>
          <Link to="/jobs" className="button buttonPrimary">
            Open jobs
          </Link>
          <Link to="/jobs/new" className="button">
            Create a role
          </Link>
        </div>
      </div>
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
        <div style={{ fontWeight: 760, letterSpacing: "-0.01em", color: "var(--fg)" }}>{props.title}</div>
        <p className="lead" style={{ marginTop: 6 }}>
          {props.text}
        </p>
      </div>
    </div>
  );
}