const MONTH_NAMES: Record<string, number> = {
  "01": 0,
  "02": 1,
  "03": 2,
  "04": 3,
  "05": 4,
  "06": 5,
  "07": 6,
  "08": 7,
  "09": 8,
  "10": 9,
  "11": 10,
  "12": 11,
};

function parsePeriodValue(value: string): Date | null {
  const monthYear = /^(\d{2})\.(\d{4})$/.exec(value);
  if (monthYear) {
    return new Date(Number(monthYear[2]), MONTH_NAMES[monthYear[1]] ?? 0, 1);
  }

  const yearOnly = /^(\d{4})$/.exec(value);
  if (yearOnly) {
    return new Date(Number(yearOnly[1]), 0, 1);
  }

  return null;
}

/** Human-readable tenure such as `11m` or `1y 2m`. */
export function formatEmploymentDuration(start: string, end?: string): string | null {
  const startDate = parsePeriodValue(start);
  if (!startDate) return null;

  const endDate = end ? parsePeriodValue(end) : new Date();
  if (!endDate) return null;

  let months =
    (endDate.getFullYear() - startDate.getFullYear()) * 12 +
    (endDate.getMonth() - startDate.getMonth());
  if (months < 0) return null;
  if (!end && months === 0) months = 1;

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (years > 0 && remainingMonths > 0) {
    return `${years}y ${remainingMonths}m`;
  }
  if (years > 0) {
    return `${years}y`;
  }
  return `${Math.max(remainingMonths, 1)}m`;
}