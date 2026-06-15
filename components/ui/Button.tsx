import { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "border border-blue-400/20 bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white shadow-[var(--glow-primary)] hover:from-[#1d4ed8] hover:to-[#2563eb] focus-visible:ring-[var(--primary)] focus-visible:ring-offset-[var(--background)]",
  secondary:
    "border border-[var(--card-border)] bg-[var(--card-elevated)]/80 text-[var(--foreground)] backdrop-blur-sm hover:border-[var(--primary)]/30 hover:bg-[var(--primary-soft)] focus-visible:ring-[var(--card-border)] focus-visible:ring-offset-[var(--background)]",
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
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
