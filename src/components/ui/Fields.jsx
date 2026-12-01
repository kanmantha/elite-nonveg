/** Thin labelled wrappers around native form controls. */

export function Field({ label, hint, children, className = '' }) {
  return (
    <label className={`field ${className}`}>
      {label && <span>{label}</span>}
      {children}
      {hint && <small className="subtle">{hint}</small>}
    </label>
  );
}

export function InputField({ label, hint, className = '', ...props }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <input className="input" {...props} />
    </Field>
  );
}

export function SelectField({ label, hint, options = [], className = '', ...props }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <select className="select" {...props}>
        {options.map((option) => {
          const value = typeof option === 'string' ? option : option.value;
          const text = typeof option === 'string' ? option : option.label;
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </select>
    </Field>
  );
}

export function TextAreaField({ label, hint, className = '', ...props }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <textarea className="textarea" {...props} />
    </Field>
  );
}
