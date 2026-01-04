import { useState } from "react";
import Input from "./Input";
import Select from "./Select";

export default function ExpenseForm({
  setExpense,
  expenses,
  setexpences,
  EditingRowId,
  setEditingRowId,
}) {
  const [errors, setErrors] = useState({});

  const validation = {
    title: [
      { required: true, message: "Enter the Title" },
      { minlength: 2, message: "Title should be at least 5 characters" },
    ],
    category: [{ required: true, message: "Select your Category" }],
    amount: [{ required: true, message: "Enter the Amount" }],
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    Object.entries(expenses).forEach(([key, value]) => {
      validation[key].some((rule) => {
        if (rule.required && !value) {
          newErrors[key] = rule.message;
          return true;
        }
        if (rule.minlength && value.length < rule.minlength) {
          newErrors[key] = rule.message;
          return true;
        }
        return false;
      });
    });

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    if (EditingRowId) {
      setExpense((prevState) =>
        prevState.map((prevExpense) => {
          if (EditingRowId === prevExpense.id) {
            return { ...expenses, id: EditingRowId };
          }
          return prevExpense;
        })
      );
      setexpences({ title: "", category: "", amount: "" });
      setEditingRowId("");
      return;
    }

    setExpense((prev) => [...prev, { ...expenses, id: crypto.randomUUID() }]);

    setexpences({ title: "", category: "", amount: "" });
    setErrors({});
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <Input
        label={<b>Title</b>}
        id="title"
        value={expenses.title}
        onChange={(e) => setexpences((p) => ({ ...p, title: e.target.value }))}
        error={errors.title}
      />

      <Select
        label={<b>Category</b>}
        id="category"
        value={expenses.category}
        defaultoption="Select Category"
        options={["Grocery", "Clothes", "Bills", "Education", "Medicine"]}
        onChange={(e) =>
          setexpences((p) => ({ ...p, category: e.target.value }))
        }
        error={errors.category}
      />

      <Input
        label={<b>Amount</b>}
        id="amount"
        value={expenses.amount}
        onChange={(e) => {
          const value = e.target.value;

          // ❌ if not a number
          if (!/^\d*$/.test(value)) {
            setErrors((prev) => ({
              ...prev,
              amount: "Please Enter a valid number",
            }));
            return;
          }

          // ✅ valid number
          setErrors((prev) => ({ ...prev, amount: "" }));
          setexpences((p) => ({ ...p, amount: value }));
        }}
        error={errors.amount}
      />

      <button className="add-btn">{EditingRowId ? "Save" : "Add"}</button>
    </form>
  );
}
