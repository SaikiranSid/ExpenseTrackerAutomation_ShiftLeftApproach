const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function formatISODate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function today(): string {
  return formatISODate(new Date());
}

export function yesterday(): string {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return formatISODate(date);
}

export function tomorrow(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return formatISODate(date);
}

export function currentMonth(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${now.getFullYear()}-${month}`;
}

export function lastMonth(): string {
  const now = new Date();
  now.setMonth(now.getMonth() - 1);
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${now.getFullYear()}-${month}`;
}

export function isValidISODate(value: string): boolean {
  return ISO_DATE_PATTERN.test(value);
}
