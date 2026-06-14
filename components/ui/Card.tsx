export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-5 shadow-[var(--shadow-md)] ${className}`}
    >
      {children}
    </div>
  );
}
