export function parseNumber(raw: string): number | null {
  const value = Number(raw.replace(",", "."));
  if (Number.isNaN(value)) {
    return null;
  }
  return value;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(
    value,
  );
}
