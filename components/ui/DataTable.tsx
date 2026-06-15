export function DataTable({
  children,
  count,
  label,
}: {
  children: React.ReactNode;
  count?: number;
  label?: string;
}) {
  return (
    <div className="glass-panel overflow-hidden rounded-xl">
      {label ? (
        <div className="flex items-center justify-between border-b border-[var(--card-border)] bg-[var(--table-head)] px-3 py-2">
          <span className="text-xs font-semibold text-[var(--foreground)]">
            {label}
          </span>
          {count !== undefined ? (
            <span className="rounded-full border border-[var(--primary)]/20 bg-[var(--primary-soft)] px-2 py-0.5 text-[0.6875rem] font-medium text-[#7eb3ff]">
              {count} {count === 1 ? "record" : "records"}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}

export function Table({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <table className={`min-w-full text-xs ${className}`}>{children}</table>
  );
}

export function TableHead({ children }: { children: React.ReactNode }) {
  return (
    <thead className="border-b border-[var(--card-border)] bg-[var(--table-head)]">
      {children}
    </thead>
  );
}

export function TableHeaderCell({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-3 py-2 text-left text-[0.6875rem] font-semibold uppercase tracking-wide text-[var(--muted)]">
      {children}
    </th>
  );
}

export function TableBody({ children }: { children: React.ReactNode }) {
  return (
    <tbody className="divide-y divide-[var(--table-divider)]">{children}</tbody>
  );
}

export function TableRow({ children }: { children: React.ReactNode }) {
  return (
    <tr className="transition-colors hover:bg-[var(--table-row-hover)]">
      {children}
    </tr>
  );
}

export function TableCell({
  children,
  className = "",
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={`px-3 py-2 text-xs text-slate-300 ${className}`} {...props}>
      {children}
    </td>
  );
}
