import { useState } from "react";
import type { CloseReasonCode } from "../../../domain/job/Job";

type Props = {
  disabled: boolean;
  onSubmit: (payload: { reason: CloseReasonCode; details: string }) => void;
};

const reasons: Array<{ code: CloseReasonCode; label: string }> = [
  { code: "NO_DECISION", label: "No decision" },
  { code: "BUDGET_NOT_APPROVED", label: "Budget not approved" },
  { code: "HIRING_FREEZE", label: "Hiring freeze" },
  { code: "ROLE_CANCELLED", label: "Role cancelled" },
  { code: "ROLE_FILLED_INTERNAL", label: "Filled internally" },
];

export function CloseRoleForm(props: Props) {
  const [reason, setReason] = useState<CloseReasonCode>("NO_DECISION");
  const [details, setDetails] = useState("Stakeholders did not decide in time.");

  return (
    <div className="card">
      <div className="kicker">Outcome</div>
      <div className="cardTitle" style={{ fontSize: 18 }}>
        Close role
      </div>
      <p className="lead" style={{ marginTop: 8 }}>
        Closing requires a structured reason and concrete details.
      </p>

      <div className="rule" style={{ margin: "16px 0" }} />

      <label className="field">
        <div className="fieldLabel">Reason</div>
        <select
          value={reason}
          onChange={(e) => setReason(e.target.value as CloseReasonCode)}
          disabled={props.disabled}
          className="select"
        >
          {reasons.map((r) => (
            <option key={r.code} value={r.code}>
              {r.label}
            </option>
          ))}
        </select>
      </label>

      <div style={{ height: 12 }} />

      <label className="field">
        <div className="fieldLabel">Details</div>
        <div className="fieldHint">I keep this mandatory because accountability is the point.</div>
        <textarea
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          disabled={props.disabled}
          rows={4}
          className="textarea"
        />
      </label>

      <div style={{ height: 12 }} />

      <button
        className="button"
        onClick={() => props.onSubmit({ reason, details })}
        disabled={props.disabled}
        aria-disabled={props.disabled}
      >
        Close role
      </button>
    </div>
  );
}