type BadgeVariant = "default" | "success" | "warning" | "info";

function getVariant(status: string | null): BadgeVariant {
  if (!status) return "default";
  const lower = status.toLowerCase();
  if (
    lower.includes("signed") ||
    lower.includes("complete") ||
    lower.includes("uploaded")
  ) {
    return "success";
  }
  if (lower.includes("pending") || lower.includes("waiting")) {
    return "warning";
  }
  if (lower.includes("sent") || lower.includes("progress")) {
    return "info";
  }
  return "default";
}

const styles: Record<BadgeVariant, string> = {
  default: "bg-slate-700/50 text-slate-300",
  success: "bg-[var(--success-soft)] text-[var(--success)]",
  warning: "bg-[var(--warning-soft)] text-[var(--warning)]",
  info: "bg-[var(--primary-soft)] text-[var(--primary)]",
};

export function StatusBadge({ status }: { status: string | null }) {
  if (!status) {
    return <span className="text-slate-600">—</span>;
  }

  const variant = getVariant(status);
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[variant]}`}
    >
      {status}
    </span>
  );
}
