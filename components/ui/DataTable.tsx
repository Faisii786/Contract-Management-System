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
    <div className="overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)] shadow-[var(--shadow-md)]">
      {label ? (
        <div className="flex items-center justify-between border-b border-[var(--card-border)] bg-[var(--table-head)] px-4 py-3">
          <span className="text-sm font-semibold text-[var(--foreground)]">
            {label}
          </span>
          {count !== undefined ? (
            <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--primary)]">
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
    <table className={`min-w-full text-sm ${className}`}>{children}</table>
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
    <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--muted)]">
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
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <td className={`px-4 py-3 text-sm text-slate-300 ${className}`}>
      {children}
    </td>
  );
}
