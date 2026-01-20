import { IntentBadge } from "../jobs/IntentBadge";

export function HeroIntentPanel() {
  const score = 78;
  const label = "HIGH";

  return (
    <div
      className="card cardHover reveal delay2"
      style={{
        borderRadius: 20,
        background:
          "linear-gradient(to bottom, rgba(255,255,255,0.92), rgba(255,255,255,0.78))",
        boxShadow: "var(--shadow-md)",
      }}
    >
      <div className="kicker">Candidate view preview</div>

      <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline", marginTop: 12 }}>
        <div style={{ fontSize: 44, fontWeight: 820, letterSpacing: "-0.04em", lineHeight: 1 }}>
          {score}
          <span style={{ fontSize: 13, fontWeight: 720, color: "var(--muted)", marginLeft: 10 }}>/ 100</span>
        </div>

        <IntentBadge score={score} label={label} />
      </div>

      <div style={{ marginTop: 12 }}>
        <div
          style={{
            height: 10,
            borderRadius: 999,
            background: "rgba(15, 23, 42, 0.08)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${score}%`,
              height: "100%",
              background: "linear-gradient(90deg, var(--accent), rgba(91,94,247,0.70))",
              borderRadius: 999,
            }}
          />
        </div>

        <div className="row" style={{ justifyContent: "space-between", marginTop: 12, flexWrap: "wrap" }}>
          <span className="pill pillAccent">Quota: 1 / 3</span>
          <span className="pill">Deadline: 10d</span>
          <span className="pill">Owner: verified</span>
        </div>
      </div>

      <div className="rule" style={{ margin: "18px 0" }} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <Signal ok label="Budget range" />
        <Signal ok label="Owner email" />
        <Signal ok label="Owner verified" />
        <Signal ok label="Deadline set" />
        <Signal ok label="Interview limit" />
        <Signal ok label="Deposit committed" />
      </div>

      <div style={{ marginTop: 14 }} className="pill">
        Deterministic signals · No AI
      </div>
    </div>
  );
}

function Signal(props: { ok: boolean; label: string }) {
  return (
    <div className="row" style={{ gap: 10 }}>
      <span
        aria-hidden="true"
        style={{
          width: 10,
          height: 10,
          borderRadius: 999,
          background: props.ok ? "var(--accent)" : "rgba(15, 23, 42, 0.22)",
          boxShadow: props.ok ? "0 0 0 6px var(--accent-weak)" : "none",
        }}
      />
      <span style={{ fontSize: 13, color: props.ok ? "var(--fg)" : "var(--muted)", fontWeight: 620 }}>
        {props.label}
      </span>
    </div>
  );
}