type Props = {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  hint?: string;
};

export function Toggle(props: Props) {
  return (
    <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: 14 }}>
      <div className="stack" style={{ gap: 6 }}>
        <div className="fieldLabel" style={{ margin: 0 }}>
          {props.label}
        </div>
        {props.hint ? <div className="fieldHint">{props.hint}</div> : null}
      </div>

      <button
        type="button"
        className={`switch ${props.checked ? "switchOn" : ""}`}
        onClick={() => props.onChange(!props.checked)}
        aria-pressed={props.checked}
      >
        <span className="switchThumb" />
      </button>
    </div>
  );
}