type BadgeVariant = "default" | "success" | "warning" | "info" | "danger";

function getVariant(status: string | null): BadgeVariant {
  if (!status) return "default";

  const normalized = status.toLowerCase();

  if (normalized === "completed" || normalized === "signed") {
    return "success";
  }
  if (normalized === "rejected" || normalized === "cancelled" || normalized === "declined") {
    return "danger";
  }
  if (normalized === "expired") {
    return "warning";
  }
  if (normalized === "ready for signature" || normalized === "sent") {
    return "info";
  }
  if (normalized === "draft" || normalized === "waiting" || normalized === "not sent") {
    return "default";
  }
  if (normalized.includes("pending") || normalized.includes("progress")) {
    return "warning";
  }

  return "default";
}

const styles: Record<BadgeVariant, string> = {
  default: "border border-slate-600/40 bg-slate-800/60 text-slate-300",
  success: "border border-emerald-500/25 bg-[var(--success-soft)] text-[var(--success)]",
  warning: "border border-indigo-400/25 bg-[var(--warning-soft)] text-[var(--warning)]",
  info: "border border-blue-500/25 bg-[var(--primary-soft)] text-[#7eb3ff]",
  danger: "border border-red-500/25 bg-[var(--error-soft)] text-[var(--error)]",
};

export function StatusBadge({ status }: { status: string | null }) {
  if (!status) {
    return <span className="text-slate-600">—</span>;
  }

  const variant = getVariant(status);
  return (
    <span
      className={`inline-flex shrink-0 whitespace-nowrap rounded-full border px-2 py-0.5 text-[0.6875rem] font-medium ${styles[variant]}`}
    >
      {status}
    </span>
  );
}
