import { useState } from "react";
import axios from "axios";

export default function ExpenseList({ expenses, onUpdate, API }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [collapsed, setCollapsed] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const recentExpenses = expenses.slice(0, 3);

  function startEdit(expense) {
    setEditingId(expense.id);
    setEditForm({
      amount: expense.amount,
      category: expense.category,
      description: expense.description,
      date: expense.date.split("T")[0],
    });
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSave(id) {
    await axios.put(`${API}/expenses/${id}`, editForm);
    setEditingId(null);
    onUpdate();
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?",
    );
    if (!confirmed) return;
    await axios.delete(`${API}/expenses/${id}`);
    onUpdate();
  }

  function renderExpense(expense) {
    return (
      <div key={expense.id} className="expense-item">
        {editingId === expense.id ? (
          <div className="edit-form">
            <input
              type="number"
              name="amount"
              value={editForm.amount}
              onChange={handleChange}
            />
            <select
              name="category"
              value={editForm.category}
              onChange={handleChange}
            >
              <option value="food">Food</option>
              <option value="home">Home</option>
              <option value="car">Car</option>
              <option value="miscellaneous">Miscellaneous</option>
              <option value="baby">Baby stuff</option>
            </select>
            <input
              type="text"
              name="description"
              value={editForm.description}
              onChange={handleChange}
            />
            <input
              type="date"
              name="date"
              value={editForm.date}
              onChange={handleChange}
            />
            <button onClick={() => handleSave(expense.id)}>Save</button>
            <button onClick={() => setEditingId(null)}>Cancel</button>
          </div>
        ) : (
          <div className="expense-row">
            <span>{expense.date.split("T")[0]}</span>
            <span>{expense.category}</span>
            <span>{expense.description}</span>
            <span>€{parseFloat(expense.amount).toFixed(2)}</span>
            <button onClick={() => startEdit(expense)}>Edit</button>
            <button onClick={() => handleDelete(expense.id)}>Delete</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="expense-list">
        <div
          className="expense-list-header"
          onClick={() => setCollapsed((prev) => !prev)}
        >
          <h2>This Month's Expenses</h2>
          <span>{collapsed ? "▼" : "▲"}</span>
        </div>

        {!collapsed && (
          <>
            {expenses.length === 0 && <p>No expenses yet.</p>}
            {recentExpenses.map(renderExpense)}
            {expenses.length > 5 && (
              <button className="see-all-btn" onClick={() => setShowAll(true)}>
                See all {expenses.length} expenses for this month
              </button>
            )}
          </>
        )}
      </div>

      {showAll && (
        <div className="modal-overlay" onClick={() => setShowAll(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>All Expenses</h2>
              <button className="modal-close" onClick={() => setShowAll(false)}>
                ✕
              </button>
            </div>
            <div className="modal-body">{expenses.map(renderExpense)}</div>
          </div>
        </div>
      )}
    </>
  );
}
