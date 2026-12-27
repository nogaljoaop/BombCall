// Grupo de botões de escolha única.
interface Props<T extends string> {
  label: string;
  value: T;
  options: { value: T; text: string; className?: string }[];
  onChange: (v: T) => void;
  className?: string;
}

export default function Segmented<T extends string>({ label, value, options, onChange, className = "" }: Props<T>) {
  return (
    <div role="group" aria-label={label} className={`segmented ${className}`}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} className={o.className} onClick={() => onChange(o.value)}>
          {o.text}
        </button>
      ))}
    </div>
  );
}

/** Escolha de lado, usada no playbook e no registro do round. */
export const SIDES = [
  { value: "TR" as const, text: "TR", className: "side-TR" },
  { value: "CT" as const, text: "CT", className: "side-CT" },
];
