import React from "react";

export default function TransactionItem({ transaction }) {
  return (
    <div
      className={`item ${transaction.amount >= 0 ? "income" : "expense"}`}
    >
      <span>{transaction.description}</span>
      <span>${transaction.amount}</span>
    </div>
  );
}