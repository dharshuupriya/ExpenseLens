import { createContext, useState, useEffect } from "react";

export const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState(() => {
    const stored = localStorage.getItem("expenses");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // ✅ Add Expense and deduct from balance
  const addExpense = (expense) => {
    const currentBalance = parseFloat(localStorage.getItem("balance") || 0);
    const newBalance = currentBalance - parseFloat(expense.amount || 0);
    localStorage.setItem("balance", newBalance);
    setExpenses((prev) => [...prev, expense]);
  };

  const editExpense = (index, updatedExpense) => {
    setExpenses((prev) =>
      prev.map((exp, i) => (i === index ? updatedExpense : exp))
    );
  };

  const deleteExpense = (index) => {
    setExpenses((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
        editExpense,
        deleteExpense,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}