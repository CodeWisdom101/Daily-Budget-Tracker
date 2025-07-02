import React, { useState, useEffect } from "react";
import "./styles.css";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const result = transactions.filter((tx) =>
      tx.description.toLowerCase().includes(debouncedQuery.toLowerCase())
    );
    setFiltered(result);
  }, [debouncedQuery, transactions]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!description || isNaN(amount)) return;
    const newTx = { description, amount: parseFloat(amount) };
    setTransactions((prev) => [...prev, newTx]);
    setDescription("");
    setAmount("");
  };

  const total = transactions.reduce((acc, t) => acc + t.amount, 0);
  const income = transactions.filter((t) => t.amount > 0).reduce((acc, t) => acc + t.amount, 0);
  const expense = transactions.filter((t) => t.amount < 0).reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="container">
      <h1>Daily Budget Tracker</h1>

      <form onSubmit={handleAdd} className="add-form">
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <input
        className="search-bar"
        type="text"
        placeholder="Search transactions..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="transaction-list">
        {filtered.map((tx, index) => (
          <div
            key={index}
            className={`item ${tx.amount >= 0 ? "income" : "expense"}`}
          >
            <span>{tx.description}</span>
            <span>${tx.amount}</span>
          </div>
        ))}
      </div>

      <div className="summary">
        <h3>Total: ${total}</h3>
        <p>Income: ${income}</p>
        <p>Expenses: ${Math.abs(expense)}</p>
      </div>
    </div>
  );
}