import Link from 'next/link';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition-[transform,box-shadow,background-color,border-color,color] duration-150 disabled:cursor-not-allowed disabled:opacity-50';

const VARIANTS = {
  primary: 'border-brand bg-brand text-white shadow-sm shadow-brand/20 hover:border-brand-dark hover:bg-brand-dark hover:shadow-md hover:shadow-brand/25 active:translate-y-px',
  outline: 'border-line-strong bg-white text-ink hover:border-brand hover:text-brand active:translate-y-px',
  accent: 'border-accent bg-accent text-brand-dark hover:bg-[#c2d6ff] active:translate-y-px',
  danger: 'border-danger bg-danger text-white hover:bg-[#b91c1c]',
  ghost: 'border-transparent bg-transparent text-ink hover:bg-paper-2',
  inverse: 'border-white bg-white text-brand-dark hover:bg-accent hover:border-accent',
};

const SIZES = {
  sm: 'h-9 px-3.5',
  md: 'h-10 px-4',
  lg: 'h-12 px-6 text-[15px]',
  icon: 'h-8 w-8 p-0',
};

export function buttonClass({ variant = 'primary', size = 'md', className = '' } = {}) {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
}

export function Button({ children, variant = 'primary', size = 'md', type = 'button', className = '', loading = false, disabled, ...props }) {
  return (
    <button type={type} disabled={disabled || loading} className={buttonClass({ variant, size, className })} {...props}>
      {loading && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-r-transparent" aria-hidden="true" />}
      {children}
    </button>
  );
}

export function ButtonLink({ children, href, variant = 'primary', size = 'md', className = '', ...props }) {
  return (
    <Link href={href} className={buttonClass({ variant, size, className })} {...props}>
      {children}
    </Link>
  );
}

/** Tombol ikon kotak kecil untuk kolom aksi tabel. */
export function IconButton({ children, label, tone = 'default', className = '', ...props }) {
  const tones = {
    default: 'border-line-strong text-ink-2 hover:border-brand hover:bg-brand hover:text-white',
    danger: 'border-line-strong text-ink-2 hover:border-danger hover:bg-danger hover:text-white',
  };
  return (
    <button type="button" aria-label={label} title={label} className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border bg-white transition-colors ${tones[tone]} ${className}`} {...props}>
      {children}
    </button>
  );
}
