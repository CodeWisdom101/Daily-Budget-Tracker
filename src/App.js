import React, { useEffect, useMemo, useState } from "react";
import "./styles.css";
import BudgetSummary from "./components/BudgetSummary";
import SearchBar from "./components/SearchBar";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import useDebouncedValue from "./hooks/useDebouncedValue";
import useTransactions from "./hooks/useTransactions";
import useTransactionSummary from "./hooks/useTransactionSummary";

export default function App() {
  const { transactions, addTransaction } = useTransactions();
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 300);
  const { total, income, expense } = useTransactionSummary(transactions);

  const { filteredTransactions, filterDurationMs } = useMemo(() => {
    const normalizedQuery = String(debouncedQuery).toLowerCase();
    const startTime = performance.now();
    const nextTransactions = transactions.filter((tx) =>
      String(tx?.description ?? "").toLowerCase().includes(normalizedQuery)
    );
    const endTime = performance.now();

    return {
      filteredTransactions: nextTransactions,
      filterDurationMs: endTime - startTime,
    };
  }, [debouncedQuery, transactions]);

  useEffect(() => {
    console.debug("Search filter performance", {
      query: debouncedQuery,
      resultCount: filteredTransactions.length,
      durationMs: Number(filterDurationMs.toFixed(3)),
    });
  }, [debouncedQuery, filterDurationMs, filteredTransactions.length]);

  return (
    <div className="container">
      <h1>Daily Budget Tracker</h1>

      <TransactionForm onAdd={addTransaction} />
      <SearchBar value={query} onChange={setQuery} />
      <TransactionList transactions={filteredTransactions} />
      <BudgetSummary total={total} income={income} expense={expense} />
    </div>
  );
}