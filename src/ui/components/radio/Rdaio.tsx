interface RadioOption {
  label: string;
  value: string;
}

interface RadioProps {
  label: string;
  value: string;
  options: RadioOption[];
  onChange: (value: string) => void;
}

export default function Radio({
  label,
  value,
  options,
  onChange,
}: RadioProps) {
  return (
    <div className="form-field">
      <p>{label}</p>
      {options.map((option) => (
        <label key={option.value}>
          <input
            type="radio"
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}
