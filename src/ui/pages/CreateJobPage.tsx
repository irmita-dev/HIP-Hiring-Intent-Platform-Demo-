import { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { HiringIntentScore } from "../../domain/scoring/HiringIntentScore";
import { jobsService } from "../composition/jobsService";
import { Shell } from "../components/layout/Shell";
import { TextInput } from "../components/shared/TextInput";
import { NumberInput } from "../components/shared/NumberInput";
import { Toggle } from "../components/shared/Toggle";
import { IntentPreviewCard } from "../components/jobs/IntentPreviewCard";

export function CreateJobPage() {
  const nav = useNavigate();

  const [title, setTitle] = useState("Senior Engineer");

  const [budgetMin, setBudgetMin] = useState("6000");
  const [budgetMax, setBudgetMax] = useState("9000");

  const [hiringOwnerEmail, setHiringOwnerEmail] = useState("owner@acme.com");
  const [hiringOwnerVerified, setHiringOwnerVerified] = useState(false);

  const [decisionDeadlineIso, setDecisionDeadlineIso] = useState("2099-01-01T00:00:00.000Z");

  const [interviewLimit, setInterviewLimit] = useState("3");
  const [depositCommitted, setDepositCommitted] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const intent = useMemo(() => {
    return HiringIntentScore.compute({
      budgetMin: parseOptionalNumber(budgetMin),
      budgetMax: parseOptionalNumber(budgetMax),
      hiringOwnerEmail: hiringOwnerEmail.trim() ? hiringOwnerEmail.trim() : null,
      hiringOwnerVerified,
      decisionDeadline: decisionDeadlineIso.trim() ? new Date(decisionDeadlineIso.trim()) : null,
      interviewLimit: parseOptionalNumber(interviewLimit),
      depositCommitted,
      closurePenalty: 0,
    });
  }, [budgetMin, budgetMax, hiringOwnerEmail, hiringOwnerVerified, decisionDeadlineIso, interviewLimit, depositCommitted]);

  const onSubmit = async () => {
    setError(null);

    const limit = parseRequiredPositiveInt(interviewLimit);
    if (!limit.ok) return setError(limit.error);

    setSubmitting(true);
    try {
      const res = await jobsService.createJob.execute({
        title: title.trim() ? title.trim() : "Untitled role",
        hiringOwnerEmail: hiringOwnerEmail.trim() ? hiringOwnerEmail.trim() : null,
        hiringOwnerVerified,
        budgetMin: parseOptionalNumber(budgetMin),
        budgetMax: parseOptionalNumber(budgetMax),
        decisionDeadlineIso: decisionDeadlineIso.trim() ? decisionDeadlineIso.trim() : null,
        interviewLimit: limit.value,
        depositCommitted,
      });

      nav(`/jobs/${res.jobId}`);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Shell>
      {/* Header */}
      <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
        <div className="stack" style={{ gap: 10, maxWidth: 760 }}>
          <div className="row" style={{ gap: 10, flexWrap: "wrap" }}>
            <span className="pill">Internal</span>
            <span className="pill pillAccent">Create role</span>
          </div>

          <h1 className="h2" style={{ fontSize: 28, letterSpacing: "-0.02em" }}>
            Create role
          </h1>

          <p className="lead">
            Intent updates live as you add real constraints. Constraints are features — they prevent endless pipelines and
            force outcomes.
          </p>
        </div>

        <div className="row" style={{ gap: 10 }}>
          <Link to="/jobs" className="button">
            Cancel
          </Link>

          <button className="button buttonPrimary" onClick={onSubmit} disabled={submitting} aria-disabled={submitting}>
            {submitting ? "Creating…" : "Create"}
          </button>
        </div>
      </div>

      <div className="rule" style={{ margin: "18px 0" }} />

      {/* Main grid */}
      <div
        className="create-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 360px",
          gap: 14,
          alignItems: "start",
        }}
      >
        {/* Left: form */}
        <div className="stack" style={{ gap: 14 }}>
          <div className="card">
            <div className="kicker">Inputs</div>
            <div className="cardTitle">Add constraints</div>
            <p className="lead" style={{ marginTop: 8 }}>
              Use realistic values. In a real product, these are the signals that distinguish “intent” from “noise”.
            </p>

            <div className="rule" style={{ margin: "16px 0" }} />

            <div className="stack">
              <TextInput label="Role title" value={title} onChange={setTitle} placeholder="e.g. Senior Frontend Engineer" />

              <div className="row" style={{ alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: 220 }}>
                  <NumberInput label="Budget min" value={budgetMin} onChange={setBudgetMin} placeholder="e.g. 6000" />
                </div>
                <div style={{ flex: 1, minWidth: 220 }}>
                  <NumberInput label="Budget max" value={budgetMax} onChange={setBudgetMax} placeholder="e.g. 9000" />
                </div>
              </div>

              <TextInput
                label="Hiring owner email"
                value={hiringOwnerEmail}
                onChange={setHiringOwnerEmail}
                placeholder="owner@company.com"
              />

              <Toggle
                label="Hiring owner verified"
                checked={hiringOwnerVerified}
                onChange={setHiringOwnerVerified}
                hint="Simulates a verified decision-maker."
              />

              <TextInput
                label="Decision deadline (ISO)"
                value={decisionDeadlineIso}
                onChange={setDecisionDeadlineIso}
                placeholder="2099-01-01T00:00:00.000Z"
              />

              <NumberInput label="Interview limit" value={interviewLimit} onChange={setInterviewLimit} placeholder="e.g. 3" />

              <Toggle
                label="Financial commitment (deposit)"
                checked={depositCommitted}
                onChange={setDepositCommitted}
                hint="Simulates a meaningful commitment signal."
              />
            </div>
          </div>

          {/* Error (polished) */}
          {error ? (
            <div className="card cardSoft" style={{ borderColor: "rgba(239, 68, 68, 0.22)", background: "rgba(239, 68, 68, 0.04)" }}>
              <div className="kicker">Cannot create</div>
              <div className="cardTitle" style={{ fontSize: 18 }}>
                Fix input values
              </div>
              <p className="lead" style={{ marginTop: 8 }}>
                {error}
              </p>
            </div>
          ) : null}
        </div>

        {/* Right: preview (sticky) */}
        <div className="stack" style={{ gap: 14, position: "sticky", top: 96 }}>
          <div className="card">
            <div className="kicker">Live preview</div>
            <div className="cardTitle">Hiring intent score</div>
            <p className="lead" style={{ marginTop: 8 }}>
              This is what candidates see. Keep it defensible: constraints should be real and enforceable.
            </p>
          </div>

          <IntentPreviewCard score={intent.score} label={intent.label} />

          <div className="card cardSoft">
            <div className="kicker">Tip</div>
            <div className="cardTitle" style={{ fontSize: 18 }}>
              Make it auditable
            </div>
            <p className="lead" style={{ marginTop: 8 }}>
              Verified owner + deadline + interview limit is the minimum set that prevents endless loops.
            </p>
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>
        {`
          @media (max-width: 980px) {
            .create-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </Shell>
  );
}

function parseOptionalNumber(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const n = Number(trimmed);
  if (!Number.isFinite(n)) return null;
  return n;
}

function parseRequiredPositiveInt(value: string): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = value.trim();
  const n = Number(trimmed);

  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    return { ok: false, error: "Interview limit must be an integer." };
  }

  if (n <= 0) {
    return { ok: false, error: "Interview limit must be greater than zero." };
  }

  return { ok: true, value: n };
}