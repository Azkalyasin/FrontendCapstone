// Komponen form bergaya wireframe: label monospace kapital, kotak bergaris tegas.

const CONTROL =
  'w-full rounded-lg border border-line-strong bg-white px-3 text-sm text-ink placeholder:text-[#94a3b8] transition-shadow focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/15 disabled:cursor-not-allowed disabled:bg-paper-2 aria-[invalid=true]:border-danger';

export function Field({ label, htmlFor, required, hint, error, className = '', children, aside }) {
  return (
    <div className={`w-full ${className}`}>
      {(label || aside) && (
        <div className="mb-1.5 flex items-end justify-between gap-3">
          {label && (
            <label htmlFor={htmlFor} className="label-ui text-ink">
              {label}
              {required && <span className="ml-1 text-danger" aria-hidden="true">*</span>}
            </label>
          )}
          {aside}
        </div>
      )}
      {children}
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-danger" role="alert">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

export function Input({ id, label, required, hint, error, className = '', icon, trailing, prefix, ...props }) {
  return (
    <Field label={label} htmlFor={id} required={required} hint={hint} error={error} className={className}>
      <div className="relative">
        {icon && <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted">{icon}</span>}
        {prefix && <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center tabular-nums text-sm text-muted">{prefix}</span>}
        <input
          id={id}
          required={required}
          aria-invalid={error ? 'true' : undefined}
          className={`${CONTROL} h-11 ${icon ? 'pl-10' : ''} ${prefix ? 'pl-10' : ''} ${trailing ? 'pr-11' : ''}`}
          {...props}
        />
        {trailing && <span className="absolute inset-y-0 right-1.5 flex items-center">{trailing}</span>}
      </div>
    </Field>
  );
}

export function Textarea({ id, label, required, hint, error, className = '', rows = 4, ...props }) {
  return (
    <Field label={label} htmlFor={id} required={required} hint={hint} error={error} className={className}>
      <textarea id={id} rows={rows} required={required} aria-invalid={error ? 'true' : undefined} className={`${CONTROL} resize-y py-2.5 leading-6`} {...props} />
    </Field>
  );
}

export function Select({ id, label, required, hint, error, className = '', options = [], placeholder, ...props }) {
  return (
    <Field label={label} htmlFor={id} required={required} hint={hint} error={error} className={className}>
      <div className="relative">
        <select id={id} required={required} aria-invalid={error ? 'true' : undefined} className={`${CONTROL} h-11 appearance-none pr-10`} {...props}>
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <svg className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </Field>
  );
}

/** Pilihan tunggal berbentuk kartu/tombol (dipakai untuk jenis kelamin & jenis kelas). */
export function ChoiceGroup({ name, label, required, error, options, value, onChange, className = '' }) {
  return (
    <fieldset className={`w-full ${className}`} aria-invalid={error ? 'true' : undefined}>
      <legend className="label-ui mb-1.5 text-ink">
        {label}
        {required && <span className="ml-1 text-danger" aria-hidden="true">*</span>}
      </legend>
      <div className="grid grid-cols-2 gap-2">
        {options.map((o) => {
          const checked = value === o.value;
          return (
            <label
              key={o.value}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 transition-colors ${checked ? 'border-brand bg-brand text-white' : 'border-line-strong bg-white hover:border-brand hover:bg-accent-soft'} ${error && !checked ? 'border-danger' : ''}`}
            >
              <input type="radio" name={name} value={o.value} checked={checked} onChange={() => onChange(o.value)} className="sr-only" />
              <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${checked ? 'border-white' : 'border-line-strong'}`} aria-hidden="true">
                {checked && <span className="h-2 w-2 rounded-full bg-white" />}
              </span>
              <span>
                <span className="block text-sm font-semibold">{o.label}</span>
                {o.hint && <span className={`block text-xs ${checked ? 'text-white/70' : 'text-muted'}`}>{o.hint}</span>}
              </span>
            </label>
          );
        })}
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-danger" role="alert">{error}</p>}
    </fieldset>
  );
}
