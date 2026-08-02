import { User } from '../types/User';
import { generateUser, generateValidPassword } from '../utils/fakerUtil';

export const validUser: User = generateUser();

export const adminUser: User = generateUser({
  email: 'admin@expensetracker.test',
  password: generateValidPassword(),
});

export const lockedUser: User = generateUser({
  email: 'locked@expensetracker.test',
  password: generateValidPassword(),
});

export const guestUser: User = generateUser({
  email: 'guest@expensetracker.test',
  password: generateValidPassword(),
});
