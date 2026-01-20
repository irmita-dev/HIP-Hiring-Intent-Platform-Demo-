import { Link } from "react-router-dom";
import { IntentBadge } from "./IntentBadge";

type Props = {
  jobId: string;
  title: string;
  status: "OPEN" | "FROZEN" | "HIRED" | "CLOSED";
  intent: { score: number; label: "LOW" | "MEDIUM" | "HIGH" };
};

export function JobCard(props: Props) {
  return (
    <Link
      to={`/jobs/${props.jobId}`}
      className="card cardHover"
      style={{ display: "block" }}
      aria-label={`Open role ${props.title}`}
    >
      <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
        <div className="stack" style={{ gap: 6 }}>
          <div style={{ fontSize: 14, fontWeight: 760, letterSpacing: "-0.01em" }}>{props.title}</div>
          <div className="muted" style={{ fontSize: 12 }}>
            <span className="mono">{props.jobId}</span>
          </div>
        </div>

        <IntentBadge score={props.intent.score} label={props.intent.label} />
      </div>

      <div className="row" style={{ marginTop: 12, flexWrap: "wrap", gap: 10 }}>
        <span className={`pill ${props.status === "FROZEN" ? "pillAccent" : ""}`}>Status: {props.status}</span>
        <span className="pill">Internal</span>
      </div>

      <p className="lead" style={{ marginTop: 12, fontSize: 14 }}>
        Open detail to enforce quota, deadline, and outcome.
      </p>
    </Link>
  );
}