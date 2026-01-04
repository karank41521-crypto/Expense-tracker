import React, { useState } from "react";
import { Usefilter } from "./Hooks/Usefilter";
import ContextMenu from "./ContextMenu";

export default function ExpenseTable({
  expense,
  setExpense,
  setexpences,
  setEditingRowId,
}) {
  const [rowId, setrowID] = useState("");
  const [menuposition, setmenuposition] = useState({});
  const [clearSort, setclearSort] = useState(() => () => {});
  const [filteredData, setQuery] = Usefilter(expense, (data) => data.category);

  const totalAmount = filteredData.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  return (
    <>
      <ContextMenu
        rowId={rowId}
        expense={expense}
        setExpense={setExpense}
        setexpences={setexpences}
        menuposition={menuposition}
        setmenuposition={setmenuposition}
        setEditingRowId={setEditingRowId}
      />

      <table
        className="expense-table"
        onClick={() => {
          if (menuposition.left) {
            setmenuposition({});
          }
        }}
      >
        <thead>
          <tr>
            <th>Title</th>
            <th>
              <select onChange={(e) => setQuery(e.target.value.toLowerCase())}>
                <option value="">All</option>
                <option value="grocery">Grocery</option>
                <option value="clothes">Clothes</option>
                <option value="bills">Bills</option>
                <option value="education">Education</option>
                <option value="medicine">Medicine</option>
              </select>
            </th>
            <th className="amount-column">
              <div>
                <span>Amount</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  viewBox="0 0 384 512"
                  className="arrow up-arrow"
                  onClick={() => {
                    setclearSort(() => (a, b) => a.amount - b.amount);
                    console.log("Ascending Order is sorted");
                  }}
                >
                  <title>Ascending</title>
                  <path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  viewBox="0 0 384 512"
                  className="arrow down-arrow"
                  onClick={() => {
                    setclearSort(() => (a, b) => b.amount - a.amount);
                    console.log("Descending Order is sorted");
                  }}
                >
                  <title>Descending</title>
                  <path d="M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8 224 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" />
                </svg>
              </div>
            </th>
          </tr>
        </thead>

        <tbody>
          {filteredData.sort(clearSort).map((item) => (
            <tr
              key={item.id}
              onContextMenu={(e) => {
                e.preventDefault();
                setmenuposition({ left: e.clientX + 4, top: e.clientY + 4 });
                setrowID(item.id);
              }}
            >
              <td>{item.title}</td>
              <td>{item.category}</td>
              <td>₹{item.amount}</td>
            </tr>
          ))}

          <tr>
            <th>Total</th>
            <th
              className="Clear-Sort"
              onClick={() => {
                setclearSort(() => {});
                console.log("Clear sorted");
              }}
            >
              Clear Sort
            </th>
            <th>₹{totalAmount}</th>
          </tr>
        </tbody>
      </table>
    </>
  );
}
