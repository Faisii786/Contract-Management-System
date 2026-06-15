function parseDate(value: string | null): Date | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date;
}

export function formatDateOnly(value: string | null) {
  const date = parseDate(value);
  if (!date) return value ? value : "—";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatTimeOnly(value: string | null) {
  const date = parseDate(value);
  if (!date) return "—";
  return date.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatDateTimeLine(value: string | null) {
  const date = parseDate(value);
  if (!date) return value ?? "—";
  const datePart = formatDateOnly(value);
  const timePart = formatTimeOnly(value);
  if (timePart === "—") return datePart;
  return `${datePart} · ${timePart}`;
}

/** @deprecated Use formatDateTimeLine */
export function formatDate(value: string | null) {
  return formatDateTimeLine(value);
}

export function formatSigningMode(value: string | null) {
  if (!value) return "—";
  const normalized = value.toLowerCase();
  if (normalized === "sequential") return "Sequential";
  if (normalized === "parallel") return "Parallel";
  return value;
}
