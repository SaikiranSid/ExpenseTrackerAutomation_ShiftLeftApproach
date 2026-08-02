/**
 * Shift-left mock HTML for the Login page.
 * Used with: await page.setContent(loginMockHTML)
 */
export const loginMockHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Expense Tracker — Login</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, sans-serif;
      background: #f4f6f8;
      color: #1a1a2e;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    main {
      background: #fff;
      border: 1px solid #dde1e7;
      border-radius: 8px;
      padding: 2rem;
      width: 100%;
      max-width: 400px;
    }
    h1 { margin: 0 0 1.5rem; font-size: 1.5rem; }
    label { display: block; margin-bottom: 0.25rem; font-weight: 600; font-size: 0.875rem; }
    input {
      width: 100%;
      padding: 0.5rem 0.75rem;
      margin-bottom: 1rem;
      border: 1px solid #ccd0d5;
      border-radius: 4px;
      font-size: 1rem;
    }
    button {
      width: 100%;
      padding: 0.625rem;
      background: #2563eb;
      color: #fff;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
    }
    button:hover { background: #1d4ed8; }
    [data-testid="btn-forgot-password"] {
      width: 100%;
      margin-top: 0.75rem;
      background: transparent;
      color: #2563eb;
      border: none;
      font-size: 0.875rem;
      cursor: pointer;
    }
    [data-testid="msg-error"] {
      margin-top: 1rem;
      padding: 0.5rem 0.75rem;
      background: #fef2f2;
      color: #b91c1c;
      border: 1px solid #fecaca;
      border-radius: 4px;
      font-size: 0.875rem;
    }
    [data-testid="msg-error"]:empty { display: none; }
  </style>
</head>
<body>
  <main>
    <h1 data-testid="text-heading-sign-in">Sign In</h1>
    <form aria-label="Login form">
      <label for="email">Email</label>
      <input
        type="email"
        id="email"
        data-testid="input-email"
        placeholder="you@example.com"
        autocomplete="email"
      />

      <label for="password">Password</label>
      <input
        type="password"
        id="password"
        data-testid="input-password"
        placeholder="Enter your password"
        autocomplete="current-password"
      />

      <button type="button" data-testid="btn-login">Login</button>
      <button type="button" data-testid="btn-forgot-password">Forgot Password?</button>

      <p data-testid="msg-error" role="alert" aria-live="polite"></p>
    </form>
  </main>
</body>
</html>
`;
