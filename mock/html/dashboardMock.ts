/**
 * Shift-left mock HTML for the Dashboard page.
 * Used with: await page.setContent(dashboardMockHTML)
 */
export const dashboardMockHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Expense Tracker — Dashboard</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, sans-serif;
      background: #f4f6f8;
      color: #1a1a2e;
    }
    header {
      background: #1a1a2e;
      color: #fff;
      padding: 1rem 2rem;
    }
    header h1 { margin: 0; font-size: 1.25rem; }
    main { padding: 2rem; max-width: 1200px; margin: 0 auto; }
    section { margin-bottom: 2rem; }
    section h2 { margin: 0 0 1rem; font-size: 1.125rem; }
    .summary-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }
    .card {
      background: #fff;
      border: 1px solid #dde1e7;
      border-radius: 8px;
      padding: 1.5rem;
    }
    [data-testid="text-total-spent"] {
      font-size: 2rem;
      font-weight: 700;
      color: #2563eb;
      margin: 0;
    }
    .chart-placeholder {
      height: 200px;
      background: #eef2ff;
      border: 2px dashed #a5b4fc;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #6366f1;
      font-size: 0.875rem;
    }
    [data-testid="btn-new-transaction"] {
      padding: 0.625rem 1.25rem;
      background: #2563eb;
      color: #fff;
      border: none;
      border-radius: 4px;
      font-size: 0.875rem;
      cursor: pointer;
      margin-bottom: 1rem;
    }
    [data-testid="btn-new-transaction"]:hover { background: #1d4ed8; }
    table {
      width: 100%;
      border-collapse: collapse;
      background: #fff;
      border: 1px solid #dde1e7;
      border-radius: 8px;
      overflow: hidden;
    }
    th, td {
      padding: 0.75rem 1rem;
      text-align: left;
      border-bottom: 1px solid #eef0f3;
    }
    th { background: #f8f9fb; font-size: 0.8125rem; text-transform: uppercase; letter-spacing: 0.05em; }
    tbody tr:last-child td { border-bottom: none; }
    dialog {
      border: 1px solid #dde1e7;
      border-radius: 8px;
      padding: 0;
      width: 100%;
      max-width: 440px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }
    dialog::backdrop { background: rgba(0, 0, 0, 0.4); }
    .modal-body { padding: 1.5rem; }
    .modal-body h2 { margin: 0 0 1.25rem; font-size: 1.125rem; }
    label { display: block; margin-bottom: 0.25rem; font-weight: 600; font-size: 0.875rem; }
    input, select {
      width: 100%;
      padding: 0.5rem 0.75rem;
      margin-bottom: 1rem;
      border: 1px solid #ccd0d5;
      border-radius: 4px;
      font-size: 1rem;
    }
    [data-testid="btn-save-expense"] {
      width: 100%;
      padding: 0.625rem;
      background: #16a34a;
      color: #fff;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
    }
    [data-testid="btn-save-expense"]:hover { background: #15803d; }
  </style>
</head>
<body>
  <header>
    <h1 data-testid="text-heading-app">Expense Tracker</h1>
  </header>

  <main>
    <p data-testid="text-current-month">August 2026</p>
    <p data-testid="text-user-context">Logged in as: user-a@expensetracker.test</p>

    <section aria-label="Summary">
      <div class="summary-grid">
        <article class="card">
          <h2 data-testid="text-heading-total-spent">Total Spent</h2>
          <p data-testid="text-total-spent">$1,247.50</p>
        </article>
        <article class="card">
          <h2 data-testid="text-heading-spending-category">Spending by Category</h2>
          <div class="chart-placeholder" data-testid="text-chart-placeholder">
            Pie Chart Placeholder
          </div>
        </article>
      </div>
    </section>

    <section data-testid="region-recent-transactions" aria-label="Recent transactions" data-max-recent="5">
      <h2 data-testid="text-heading-recent-transactions">Recent Transactions</h2>
      <button type="button" data-testid="btn-new-transaction">New Transaction</button>
      <button type="button" data-testid="btn-view-all">View All</button>

      <table data-testid="table-expenses">
        <thead>
          <tr>
            <th scope="col" data-testid="col-date">Date</th>
            <th scope="col" data-testid="col-description">Description</th>
            <th scope="col" data-testid="col-category">Category</th>
            <th scope="col" data-testid="col-amount">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr data-testid="row-expense">
            <td data-testid="cell-date">2026-07-28</td>
            <td data-testid="cell-description">Grocery run</td>
            <td data-testid="cell-category">Food</td>
            <td data-testid="cell-amount">$85.40</td>
            <td><button type="button" data-testid="btn-edit-expense">Edit</button></td>
          </tr>
          <tr data-testid="row-expense">
            <td data-testid="cell-date">2026-07-25</td>
            <td data-testid="cell-description">Monthly transit pass</td>
            <td data-testid="cell-category">Transport</td>
            <td data-testid="cell-amount">$120.00</td>
            <td><button type="button" data-testid="btn-edit-expense">Edit</button></td>
          </tr>
        </tbody>
      </table>
    </section>
  </main>

  <dialog aria-label="Expense modal" data-testid="dialog-expense">
    <div class="modal-body">
      <h2 data-testid="text-heading-add-expense">Add Expense</h2>
      <form aria-label="Expense form">
        <label for="amount">Amount</label>
        <input
          type="number"
          id="amount"
          data-testid="input-amount"
          placeholder="0.00"
          min="0"
          step="0.01"
        />

        <label for="category">Category</label>
        <select id="category" data-testid="select-category">
          <option value="">Select a category</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Other">Other</option>
        </select>

        <label for="expenseDate">Date</label>
        <input type="date" id="expenseDate" data-testid="input-date" />

        <label for="description">Description</label>
        <input type="text" id="description" data-testid="input-description" placeholder="Optional description" />

        <button type="button" data-testid="btn-save-expense">Save Expense</button>
        <p data-testid="msg-error" role="alert"></p>
      </form>
    </div>
  </dialog>
</body>
</html>
`;
