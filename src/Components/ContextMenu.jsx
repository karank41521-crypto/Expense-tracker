export default function ContextMenu({
  menuposition,
  setmenuposition,
  setExpense,
  setexpences,
  expense,
  rowId,
  setEditingRowId,
}) {
  if (!menuposition.left) return null;

  return (
    <div className="context-menu" style={menuposition}>
      <div
        onClick={() => {
          const selectedExpense = expense.find((exp) => exp.id === rowId);

          if (!selectedExpense) return;

          const { title, category, amount } = selectedExpense;
          setEditingRowId(rowId)
          setexpences({ title, category, amount });
          setmenuposition({});
          setEditingRowId={setEditingRowId}
        }}
      >
        Edit
      </div>

      <div
        onClick={() => {
          setExpense((prev) => prev.filter((exp) => exp.id !== rowId));
          setmenuposition({});
        }}
      >
        Delete
      </div>
    </div>
  );
}
