export function FormField({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-[var(--foreground)]">
        {label}
      </label>
      {children}
      {hint ? (
        <p className="mt-1 text-[0.6875rem] text-[var(--muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export const inputClassName =
  "w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-2.5 py-1.5 text-xs text-[var(--foreground)] shadow-[var(--shadow-sm)] transition-all placeholder:text-slate-500 focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--input-focus)]";

export const selectClassName =
  "w-full appearance-none rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] py-1.5 pl-2.5 pr-9 text-xs text-[var(--foreground)] shadow-[var(--shadow-sm)] transition-all focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--input-focus)]";

function SelectChevron() {
  return (
    <svg
      className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export function Select({
  className = selectClassName,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select className={className} {...props}>
        {children}
      </select>
      <SelectChevron />
    </div>
  );
}
