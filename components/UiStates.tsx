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
      className={`flex items-start gap-2.5 rounded-lg border px-2.5 py-2 text-xs backdrop-blur-sm ${
        isSuccess
          ? "border-emerald-500/30 bg-[var(--success-soft)] text-emerald-300"
          : "border-red-500/30 bg-[var(--error-soft)] text-red-300"
      }`}
    >
      <span
        className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[0.625rem] font-bold ${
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
    <div className="glass-panel rounded-xl px-5 py-10 shadow-[var(--shadow-sm)]" aria-label={label} role="status">
      <div className="mx-auto flex max-w-xs flex-col items-center gap-3">
        <div className="shimmer h-2 w-full rounded-full bg-[var(--card-elevated)]" />
        <div className="shimmer h-2 w-[80%] rounded-full bg-[var(--card-elevated)]" />
        <div className="shimmer h-2 w-[60%] rounded-full bg-[var(--card-elevated)]" />
      </div>
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="glass-panel flex flex-col items-center justify-center rounded-xl border-dashed px-5 py-10 text-center">
      <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--card-elevated)] text-[var(--muted)]">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
      </div>
      <p className="text-xs text-[var(--muted)]">{message}</p>
    </div>
  );
}
