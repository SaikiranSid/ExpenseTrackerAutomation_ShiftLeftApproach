export const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Shopping',
  'Bills',
  'Entertainment',
  'Healthcare',
  'Other',
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export function randomCategory(): ExpenseCategory {
  const index = randomIndex(EXPENSE_CATEGORIES.length);
  return EXPENSE_CATEGORIES[index];
}

export function randomNumber(min = 1, max = 1000): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomIndex(length: number): number {
  if (length <= 0) {
    throw new RangeError('length must be greater than 0');
  }
  return Math.floor(Math.random() * length);
}
