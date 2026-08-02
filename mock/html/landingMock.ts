/**
 * Shift-left mock HTML for the Landing page.
 * Used with: await page.setContent(landingMockHTML)
 */
export const landingMockHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Expense Tracker — Landing</title>
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; background: #f4f6f8; color: #1a1a2e; }
    main { max-width: 960px; margin: 0 auto; padding: 4rem 2rem; text-align: center; }
    h1 { font-size: 2rem; margin-bottom: 1rem; }
    p { color: #475569; margin-bottom: 2rem; }
    .actions { display: flex; gap: 1rem; justify-content: center; }
    button {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
    }
    [data-testid="btn-get-started"] { background: #2563eb; color: #fff; }
    [data-testid="btn-sign-in"] { background: #fff; color: #2563eb; border: 1px solid #2563eb; }
  </style>
</head>
<body>
  <main>
    <h1 data-testid="text-heading-landing">Expense Tracker</h1>
    <p data-testid="text-landing-tagline">Track spending with clarity and confidence.</p>
    <div class="actions">
      <button type="button" data-testid="btn-get-started">Get Started</button>
      <button type="button" data-testid="btn-sign-in">Sign In</button>
    </div>
  </main>
</body>
</html>
`;
