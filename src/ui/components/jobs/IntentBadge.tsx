type Props = {
  score: number;
  label: "LOW" | "MEDIUM" | "HIGH";
};

export function IntentBadge(props: Props) {
  const isHigh = props.label === "HIGH";
  const isLow = props.label === "LOW";

  const className = isHigh ? "pill pillAccent" : isLow ? "pill" : "pill";

  return (
    <span className={className} style={{ fontWeight: 740 }}>
      {props.score} · {props.label}
    </span>
  );
}