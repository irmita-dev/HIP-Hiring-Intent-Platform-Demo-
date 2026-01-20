type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
};

export function TextInput(props: Props) {
  return (
    <label className="field">
      <div className="fieldLabel">{props.label}</div>
      <input
        value={props.value}
        placeholder={props.placeholder}
        onChange={(e) => props.onChange(e.target.value)}
        className="input"
      />
    </label>
  );
}