import { faker } from '@faker-js/faker';
import { Expense } from '../types/Expense';
import { User } from '../types/User';
import { formatISODate, today } from './dateUtil';
import { randomCategory, randomNumber } from './randomUtil';

export function generateEmail(): string {
  return faker.internet.email().toLowerCase();
}

export function generateValidPassword(): string {
  return faker.internet.password({
    length: 12,
    memorable: false,
  });
}

export function generateDescription(): string {
  return faker.commerce.productDescription();
}

export function generateAmount(min = 1, max = 500): number {
  return faker.number.float({ min, max, fractionDigits: 2 });
}

export function generateFutureDate(): string {
  return formatISODate(faker.date.future());
}

export function generatePastDate(): string {
  return formatISODate(faker.date.past());
}

export function generateTodayDate(): string {
  return today();
}

export function generateUser(overrides: Partial<User> = {}): User {
  const firstName = overrides.firstName ?? faker.person.firstName();
  const lastName = overrides.lastName ?? faker.person.lastName();

  return {
    firstName,
    lastName,
    email: overrides.email ?? faker.internet.email({ firstName, lastName }).toLowerCase(),
    password: overrides.password ?? generateValidPassword(),
  };
}

export function generateExpense(overrides: Partial<Expense> = {}): Expense {
  return {
    amount: overrides.amount ?? generateAmount(),
    category: overrides.category ?? randomCategory(),
    description: overrides.description ?? generateDescription(),
    date: overrides.date ?? generatePastDate(),
  };
}
