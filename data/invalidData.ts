export const invalidEmails: readonly string[] = [
  '',
  'plainaddress',
  '@missinglocal.com',
  'missing-at-sign.com',
  'user@',
  'user@.com',
  'user@domain',
  'user name@example.com',
  'user@domain..com',
];

export const invalidPasswords: readonly string[] = [
  '',
  '123',
  'abc',
  '       ',
  'pass',
  '1234567',
];

export const invalidAmounts: readonly (string | number)[] = [
  '',
  'abc',
  '12.34.56',
  NaN,
  Infinity,
  -Infinity,
  'NaN',
  '--10',
  '1e999',
];

export const blankStrings: readonly string[] = ['', '   ', '\t', '\n', '  \t  '];
