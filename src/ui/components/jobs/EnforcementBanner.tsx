type Props = {
  status: "OPEN" | "FROZEN" | "HIRED" | "CLOSED";
  frozenReason: "INTERVIEW_QUOTA_EXCEEDED" | "DECISION_DEADLINE_PASSED" | null;
};

export function EnforcementBanner(props: Props) {
  if (props.status === "HIRED") {
    return (
      <div className="card cardSoft reveal" style={{ borderColor: "rgba(34, 197, 94, 0.20)", background: "rgba(34, 197, 94, 0.05)" }}>
        <div className="kicker">Resolved</div>
        <div className="cardTitle" style={{ fontSize: 18 }}>
          Hired
        </div>
        <p className="lead" style={{ marginTop: 8 }}>
          This role has been resolved with a hire.
        </p>
      </div>
    );
  }

  if (props.status === "CLOSED") {
    return (
      <div className="card cardSoft reveal" style={{ borderColor: "rgba(91, 94, 247, 0.18)", background: "rgba(91, 94, 247, 0.05)" }}>
        <div className="kicker">Resolved</div>
        <div className="cardTitle" style={{ fontSize: 18 }}>
          Closed
        </div>
        <p className="lead" style={{ marginTop: 8 }}>
          This role remains visible to preserve accountability.
        </p>
      </div>
    );
  }

  if (props.status === "FROZEN") {
    const reasonText =
      props.frozenReason === "INTERVIEW_QUOTA_EXCEEDED"
        ? "Interview quota reached. Decision is required."
        : "Decision deadline passed. Decision is required.";

    return (
      <div className="card cardSoft reveal" style={{ borderColor: "rgba(245, 158, 11, 0.22)", background: "rgba(245, 158, 11, 0.06)" }}>
        <div className="kicker">Enforced</div>
        <div className="cardTitle" style={{ fontSize: 18 }}>
          Frozen
        </div>
        <p className="lead" style={{ marginTop: 8 }}>
          {reasonText}
        </p>
        <p className="lead" style={{ marginTop: 10 }}>
          No more interviews. Resolve this role: hire or close with a reason.
        </p>
      </div>
    );
  }

  return (
    <div className="card cardSoft reveal">
      <div className="kicker">Active</div>
      <div className="cardTitle" style={{ fontSize: 18 }}>
        Open
      </div>
      <p className="lead" style={{ marginTop: 8 }}>
        This role is open. Quota and deadline will enforce a decision.
      </p>
    </div>
  );
}