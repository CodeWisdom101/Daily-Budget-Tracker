import { useState } from "react";

export default function useTransactions() {
  const [transactions, setTransactions] = useState([]);

  const normalizeTransaction = (transaction) => {
    const description = String(transaction?.description ?? "").trim();
    const amount = Number(transaction?.amount);

    if (!description || !Number.isFinite(amount)) {
      return null;
    }

    return {
      description,
      amount,
    };
  };

  const addTransaction = (transaction) => {
    const normalizedTransaction = normalizeTransaction(transaction);

    if (!normalizedTransaction) {
      return;
    }

    setTransactions((prevTransactions) => [
      ...prevTransactions,
      normalizedTransaction,
    ]);
  };

  return {
    transactions,
    addTransaction,
  };
}