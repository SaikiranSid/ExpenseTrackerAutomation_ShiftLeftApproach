export const REGISTRATION_ERROR_MESSAGES = {
  EMAIL_EXISTS: 'An account with this email already exists.',
  REQUIRED_FIELDS: 'All mandatory fields are required.',
  INVALID_EMAIL: 'Please enter a valid email address.',
  PASSWORD_MIN_LENGTH: 'Password must be at least 8 characters.',
  PASSWORD_UPPERCASE: 'Password must contain at least one uppercase letter.',
  PASSWORD_NUMBER: 'Password must contain at least one number.',
  PASSWORD_SPECIAL: 'Password must contain at least one special character.',
  PASSWORD_MISMATCH: 'Passwords do not match.',
} as const;

export const LOGIN_ERROR_MESSAGES = {
  INVALID_PASSWORD: 'Invalid password. Please try again.',
  INVALID_EMAIL: 'Please enter a valid email address.',
  BLANK_EMAIL: 'Email is required.',
  BLANK_PASSWORD: 'Password is required.',
  BLANK_CREDENTIALS: 'Email and password are required.',
  ACCOUNT_LOCKED: 'Account locked for 15 minutes due to too many failed attempts.',
  SESSION_EXPIRED: 'Your session has expired. Please sign in again.',
  RESET_LINK_SENT: 'Password reset instructions sent to your email.',
} as const;

export const EXPENSE_ERROR_MESSAGES = {
  AMOUNT_GREATER_THAN_ZERO: 'Amount must be greater than 0.',
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  SERVER_ERROR: 'Something went wrong. Please try again later.',
} as const;
