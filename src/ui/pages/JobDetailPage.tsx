import { useCallback, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Shell } from "../components/layout/Shell";
import { jobsService } from "../composition/jobsService";
import { useAsync } from "../hooks/useAsync";
import { IntentBadge } from "../components/jobs/IntentBadge";
import { EnforcementBanner } from "../components/jobs/EnforcementBanner";
import { CloseRoleForm } from "../components/jobs/CloseRoleForm";
import type { CloseReasonCode } from "../../domain/job/Job";

export function JobDetailPage() {
  const nav = useNavigate();
  const params = useParams();
  const jobId = params.jobId ?? "";

  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const load = useCallback(() => jobsService.getJobById.execute({ jobId }), [jobId]);
  const state = useAsync(load, [load, reloadKey]);

  const canAct = useMemo(() => {
    if (state.status !== "success") return false;
    return state.data.status === "OPEN" || state.data.status === "FROZEN";
  }, [state.status, state.data]);

  const refresh = () => setReloadKey((x) => x + 1);

  const simulateInterview = async () => {
    setActionError(null);
    setBusy(true);
    try {
      await jobsService.simulateInterview.execute({ jobId });
      refresh();
    } catch (e) {
      setActionError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const markHired = async () => {
    setActionError(null);
    setBusy(true);
    try {
      await jobsService.resolveFrozenJob.execute({ jobId, outcome: { type: "HIRED" } });
      refresh();
    } catch (e) {
      setActionError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const closeRole = async (payload: { reason: CloseReasonCode; details: string }) => {
    setActionError(null);
    setBusy(true);
    try {
      await jobsService.resolveFrozenJob.execute({
        jobId,
        outcome: { type: "CLOSED", reason: payload.reason, details: payload.details },
      });
      refresh();
    } catch (e) {
      setActionError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  if (!jobId) {
    return (
      <Shell>
        <div className="stack" style={{ gap: 12 }}>
          <div className="kicker">Error</div>
          <h1 className="h2" style={{ fontSize: 28, letterSpacing: "-0.02em" }}>
            Invalid job
          </h1>
          <p className="lead">Missing job id.</p>
          <div className="row" style={{ gap: 10 }}>
            <Link to="/jobs" className="button">
              Back to jobs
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
        <div className="stack" style={{ gap: 10, maxWidth: 860 }}>
          <div className="row" style={{ gap: 10, flexWrap: "wrap" }}>
            <span className="pill">Internal</span>
            <span className="pill pillAccent">Role detail</span>
            <span className="pill" style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>
              {jobId}
            </span>
          </div>

          <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
            <h1 className="h2" style={{ fontSize: 28, letterSpacing: "-0.02em", margin: 0 }}>
              Role detail
            </h1>

            {state.status === "success" ? <IntentBadge score={state.data.intent.score} label={state.data.intent.label} /> : null}
          </div>

          <p className="lead">
            This is the enforcement view. You can simulate interviews and resolve frozen roles. Candidates get a read-only view
            designed for transparency.
          </p>
        </div>

        <div className="row" style={{ gap: 10 }}>
          <Link to={`/c/${jobId}`} className="button">
            Candidate view
          </Link>
          <button className="button" onClick={() => nav("/jobs")}>
            Back
          </button>
        </div>
      </div>

      <div className="rule" style={{ margin: "18px 0" }} />

      {state.status === "loading" && <p className="lead">Loading role…</p>}

      {state.status === "error" && (
        <div className="card">
          <div className="kicker">Load failed</div>
          <div className="cardTitle">Role not available</div>
          <p className="lead" style={{ marginTop: 8 }}>
            {state.error.message}
          </p>
        </div>
      )}

      {state.status === "success" && (
        <div className="stack" style={{ gap: 14 }}>
          <EnforcementBanner status={state.data.status} frozenReason={state.data.frozenReason} />

          <div
            className="detail-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 360px",
              gap: 14,
              alignItems: "start",
            }}
          >
            {/* Left: role */}
            <div className="stack" style={{ gap: 14 }}>
              <div className="card">
                <div className="kicker">Role</div>
                <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
                  <div className="stack" style={{ gap: 6 }}>
                    <div className="cardTitle">{state.data.title}</div>
                    <div className="muted" style={{ fontSize: 13 }}>
                      Job ID ·{" "}
                      <span style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>{state.data.jobId}</span>
                    </div>
                  </div>

                  <span className="pill" style={{ fontWeight: 700 }}>
                    Status: {state.data.status}
                  </span>
                </div>

                <div className="rule" style={{ margin: "16px 0" }} />

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <Metric label="Interviews used" value={`${state.data.interviews.used} / ${state.data.interviews.limit}`} />
                  <Metric label="Decision deadline" value={state.data.decisionDeadlineIso ?? "—"} />
                  <Metric label="Owner verified" value={state.data.hiringOwner.verified ? "Yes" : "No"} />
                  <Metric label="Commitment" value={state.data.commitment.depositCommitted ? "Deposit committed" : "None"} />
                </div>

                {state.data.closeReason ? (
                  <>
                    <div className="rule" style={{ margin: "16px 0" }} />

                    <div className="card cardSoft" style={{ padding: 16 }}>
                      <div className="kicker">Closure</div>
                      <div className="cardTitle" style={{ fontSize: 18 }}>
                        {state.data.closeReason.reason}
                      </div>
                      <p className="lead" style={{ marginTop: 8 }}>
                        {state.data.closeReason.details}
                      </p>

                      <div className="pill" style={{ marginTop: 12, width: "fit-content" }}>
                        Intent penalty: {state.data.intentPenalty}
                      </div>
                    </div>
                  </>
                ) : null}
              </div>

              {actionError ? (
                <div
                  className="card cardSoft"
                  style={{
                    borderColor: "rgba(239, 68, 68, 0.22)",
                    background: "rgba(239, 68, 68, 0.04)",
                  }}
                >
                  <div className="kicker">Action failed</div>
                  <div className="cardTitle" style={{ fontSize: 18 }}>
                    Could not complete the action
                  </div>
                  <p className="lead" style={{ marginTop: 8 }}>
                    {actionError}
                  </p>
                </div>
              ) : null}
            </div>

            {/* Right: actions (sticky) */}
            <div className="stack" style={{ gap: 14, position: "sticky", top: 96 }}>
              <div className="card">
                <div className="kicker">Actions</div>
                <div className="cardTitle">Enforcement controls</div>
                <p className="lead" style={{ marginTop: 8 }}>
                  Keep actions minimal. The point is that the system enforces constraints — not that it adds workflow complexity.
                </p>

                <div className="rule" style={{ margin: "16px 0" }} />

                <div className="stack" style={{ gap: 10 }}>
                  <button
                    className="button"
                    onClick={simulateInterview}
                    disabled={busy || state.data.status !== "OPEN"}
                    aria-disabled={busy || state.data.status !== "OPEN"}
                  >
                    {busy && state.data.status === "OPEN" ? "Working…" : "Simulate interview"}
                  </button>

                  <button
                    className="button buttonPrimary"
                    onClick={markHired}
                    disabled={busy || state.data.status !== "FROZEN"}
                    aria-disabled={busy || state.data.status !== "FROZEN"}
                  >
                    {busy && state.data.status === "FROZEN" ? "Working…" : "Mark as hired"}
                  </button>

                  <div className="card cardSoft" style={{ padding: 14 }}>
                    <div className="kicker">Share</div>
                    <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: "-0.01em" }}>Candidate link</div>
                    <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>
                      <span style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>/c/{jobId}</span>
                    </div>
                  </div>
                </div>
              </div>

              {state.data.status === "FROZEN" ? <CloseRoleForm disabled={busy || !canAct} onSubmit={closeRole} /> : null}
            </div>
          </div>

          {/* Responsive */}
          <style>
            {`
              @media (max-width: 980px) {
                .detail-grid {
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

function Metric(props: { label: string; value: string }) {
  return (
    <div className="card cardSoft" style={{ padding: 14 }}>
      <div className="kicker">{props.label}</div>
      <div style={{ marginTop: 6, fontSize: 14, fontWeight: 750, letterSpacing: "-0.01em" }}>{props.value}</div>
    </div>
  );
}