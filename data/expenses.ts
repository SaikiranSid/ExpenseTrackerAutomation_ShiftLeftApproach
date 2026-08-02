import { Expense } from '../types/Expense';
import { tomorrow, yesterday } from '../utils/dateUtil';
import { generateAmount, generateDescription, generateExpense } from '../utils/fakerUtil';

export const validExpense: Expense = generateExpense();

export const largeExpense: Expense = generateExpense({
  amount: generateAmount(5000, 10000),
  category: 'Shopping',
  description: generateDescription(),
  date: yesterday(),
});

export const zeroExpense: Expense = generateExpense({
  amount: 0,
  category: 'Other',
  description: generateDescription(),
  date: yesterday(),
});

export const negativeExpense: Expense = generateExpense({
  amount: -Math.abs(generateAmount(1, 500)),
  category: 'Bills',
  description: generateDescription(),
  date: yesterday(),
});

export const futureExpense: Expense = generateExpense({
  amount: generateAmount(),
  category: 'Transport',
  description: generateDescription(),
  date: tomorrow(),
});

export const decimalExpense: Expense = generateExpense({
  amount: Number(generateAmount(1, 999).toFixed(2)),
  category: 'Food',
  description: generateDescription(),
  date: yesterday(),
});
