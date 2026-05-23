import React from "react";

export default function BudgetSummary({ total, income, expense }) {
  return (
    <div className="summary">
      <h3>Total: ${total}</h3>
      <p>Income: ${income}</p>
      <p>Expenses: ${Math.abs(expense)}</p>
    </div>
  );
}