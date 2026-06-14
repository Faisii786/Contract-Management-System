export function Alert({
  type,
  message,
}: {
  type: "success" | "error";
  message: string;
}) {
  const isSuccess = type === "success";

  return (
    <div
      className={`flex items-start gap-3 rounded-lg border px-3 py-2.5 text-sm ${
        isSuccess
          ? "border-emerald-500/30 bg-[var(--success-soft)] text-emerald-300"
          : "border-red-500/30 bg-[var(--error-soft)] text-red-300"
      }`}
    >
      <span
        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
          isSuccess ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
        }`}
      >
        {isSuccess ? "✓" : "!"}
      </span>
      <span className="leading-relaxed">{message}</span>
    </div>
  );
}

export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-12 text-sm text-[var(--muted)] shadow-[var(--shadow-sm)]">
      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[var(--card-border)] border-t-[var(--primary)]" />
      {label}
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--card-border)] bg-[var(--card)] px-6 py-12 text-center shadow-[var(--shadow-sm)]">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--card-elevated)] text-[var(--muted)]">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
      </div>
      <p className="text-sm text-[var(--muted)]">{message}</p>
    </div>
  );
}
