import React from "react";
import TransactionItem from "./TransactionItem";

export default function TransactionList({ transactions }) {
  return (
    <div className="transaction-list">
      {transactions.map((transaction, index) => (
        <TransactionItem
          key={`${transaction.description}-${transaction.amount}-${index}`}
          transaction={transaction}
        />
      ))}
    </div>
  );
}