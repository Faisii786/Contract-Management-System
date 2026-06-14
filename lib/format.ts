export function formatDate(value: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString();
}

export function formatSigningMode(value: string | null) {
  if (!value) return "—";
  if (value.toLowerCase() === "sequential") return "One at a time";
  if (value.toLowerCase() === "parallel") return "All at once";
  return value;
}

