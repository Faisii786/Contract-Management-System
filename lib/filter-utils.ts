export function matchesSearch(
  query: string,
  ...values: (string | number | null | undefined)[]
): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  return values.some((value) => {
    if (value === null || value === undefined) return false;
    return String(value).toLowerCase().includes(normalized);
  });
}
