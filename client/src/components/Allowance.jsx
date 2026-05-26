import { useState } from "react";

import axios from "axios";

export default function Allowance({ allowance, onUpdate, API }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    await axios.put(`${API}/settings`, { allowance: value });
    onUpdate();
    setEditing(false);
    setValue("");
  }

  return (
    <div className="allowance">
      <h2>Monthly Allowance: €{allowance}</h2>
      {editing ? (
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            placeholder="Enter new allowance"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setEditing(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <button onClick={() => setEditing(true)}>Edit Allowance</button>
      )}
    </div>
  );
}
