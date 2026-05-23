export default function useTransactionSummary(transactions) {
  const total = transactions.reduce(
    (accumulator, transaction) => accumulator + transaction.amount,
    0
  );

  const income = transactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((accumulator, transaction) => accumulator + transaction.amount, 0);

  const expense = transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((accumulator, transaction) => accumulator + transaction.amount, 0);

  return {
    total,
    income,
    expense,
  };
}