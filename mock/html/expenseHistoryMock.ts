/**
 * Shift-left mock HTML for the Expense History page.
 * Used with: await page.setContent(expenseHistoryMockHTML)
 */
export const expenseHistoryMockHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Expense Tracker — Expense History</title>
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; background: #f4f6f8; color: #1a1a2e; }
    header { background: #1a1a2e; color: #fff; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }
    main { padding: 2rem; max-width: 960px; margin: 0 auto; }
    table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #dde1e7; border-radius: 8px; }
    th, td { padding: 0.75rem 1rem; text-align: left; border-bottom: 1px solid #eef0f3; }
    th { background: #f8f9fb; }
    button { padding: 0.5rem 1rem; border: none; border-radius: 4px; cursor: pointer; background: #2563eb; color: #fff; }
  </style>
</head>
<body>
  <header>
    <h1 data-testid="text-heading-expense-history">Expense History</h1>
    <button type="button" data-testid="btn-back-dashboard">Back to Dashboard</button>
  </header>
  <main>
    <p data-testid="text-pagination">Page 1 of 3</p>
    <table data-testid="table-expenses">
      <thead>
        <tr>
          <th data-testid="col-date">Date</th>
          <th data-testid="col-description">Description</th>
          <th data-testid="col-category">Category</th>
          <th data-testid="col-amount">Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr data-testid="row-expense">
          <td data-testid="cell-date">2026-07-30</td>
          <td data-testid="cell-description">Online shopping</td>
          <td data-testid="cell-category">Shopping</td>
          <td data-testid="cell-amount">$64.99</td>
        </tr>
        <tr data-testid="row-expense">
          <td data-testid="cell-date">2026-07-22</td>
          <td data-testid="cell-description">Electricity bill</td>
          <td data-testid="cell-category">Bills</td>
          <td data-testid="cell-amount">$142.30</td>
        </tr>
      </tbody>
    </table>
  </main>
</body>
</html>
`;
