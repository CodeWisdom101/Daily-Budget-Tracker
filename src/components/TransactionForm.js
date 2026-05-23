import React, { useState } from "react";

export default function TransactionForm({ onAdd }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedDescription = description.trim();
    const numericAmount = Number(amount);

    if (!trimmedDescription || Number.isNaN(numericAmount)) {
      return;
    }

    onAdd({
      description: trimmedDescription,
      amount: numericAmount,
    });

    setDescription("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}