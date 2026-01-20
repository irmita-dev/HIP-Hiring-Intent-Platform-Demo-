import type { HiringIntentLabel } from "../../../domain/scoring/HiringIntentScore";

type Props = {
  score: number;
  label: HiringIntentLabel;
};

export function IntentPreviewCard(props: Props) {
  return (
    <div className="card cardShadow">
      <div className="kicker">Live preview</div>
      <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
        <div className="stack" style={{ gap: 6 }}>
          <div className="cardTitle" style={{ marginTop: 0 }}>
            Hiring intent
          </div>
          <div className="muted" style={{ fontSize: 13 }}>
            Deterministic signals · No AI
          </div>
        </div>

        <span className={`pill ${props.label === "HIGH" ? "pillAccent" : ""}`} style={{ fontWeight: 740 }}>
          {props.score} · {props.label}
        </span>
      </div>

      <p className="lead" style={{ marginTop: 12, fontSize: 14 }}>
        Higher intent requires budget range, a verified hiring owner, a decision deadline, a bounded interview quota, and a simulated
        commitment.
      </p>
    </div>
  );
}