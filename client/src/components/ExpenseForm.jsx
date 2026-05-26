import { useState } from "react";
import axios from "axios";

export default function ExpenseForm({ onAdd, API }) {
  const [form, setForm] = useState({
    amount: "",
    category: "food",
    description: "",
    date: new Date().toISOString().split("T")[0],
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await axios.post(`${API}/expenses`, form);
    onAdd();
    setForm({
      amount: "",
      category: "food",
      description: "",
      date: new Date().toISOString().split("T")[0],
    });
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={form.amount}
        onChange={handleChange}
        required
      />
      <select name="category" value={form.category} onChange={handleChange}>
        <option value="food">Food</option>
        <option value="home">Home</option>
        <option value="car">Car</option>
        <option value="miscellaneous">Miscellaneous</option>
        <option value="baby">Baby stuff</option>
      </select>
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />
      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        required
      />
      <button type="submit">Add Expense</button>
    </form>
  );
}
