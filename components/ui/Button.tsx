import { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--primary)] text-white shadow-sm hover:bg-[var(--primary-hover)] focus-visible:ring-[var(--primary)] focus-visible:ring-offset-[var(--background)]",
  secondary:
    "border border-[var(--card-border)] bg-[var(--card-elevated)] text-[var(--foreground)] hover:bg-[var(--card-border)]/40 focus-visible:ring-[var(--card-border)] focus-visible:ring-offset-[var(--background)]",
  ghost:
    "text-[var(--primary)] hover:bg-[var(--primary-soft)] focus-visible:ring-[var(--primary)] focus-visible:ring-offset-[var(--background)]",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
