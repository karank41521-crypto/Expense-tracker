import { useState, useEffect } from "react";
import "./App.css";
import ExpenseForm from "./Components/ExpenseForm";
import ExpenseTable from "./Components/ExpenseTable";
import ExpenseData from "../../ExpenseData";

function App() {
  const [expenses, setexpences] = useState({
    title: "",
    category: "",
    amount: "",
  });
  const [expense, setExpense] = useState(() => {
    const saved = localStorage.getItem("expenseData");
    return saved ? JSON.parse(saved) : ExpenseData;
  });

  useEffect(() => {
    localStorage.setItem("expenseData", JSON.stringify(expense));
  }, [expense]);

  const [EditingRowId, setEditingRowId] = useState("");

  return (
    <main>
      <h1>Track Your Expense</h1>

      <div className="expense-tracker">
        <ExpenseForm
          setExpense={setExpense}
          expenses={expenses}
          setexpences={setexpences}
          EditingRowId={EditingRowId}
          setEditingRowId={setEditingRowId}
        />
        <ExpenseTable
          expense={expense}
          setExpense={setExpense}
          setexpences={setexpences} // 👈 THIS
          setEditingRowId={setEditingRowId}
        />
      </div>
    </main>
  );
}

export default App;
