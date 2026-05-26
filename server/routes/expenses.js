const express = require("express");
const router = express.Router();
const pool = require("../db");

// GET daily spending totals for current month
router.get("/monthly-summary", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        DATE(date) as day,
        SUM(amount) as total
       FROM expenses
       WHERE EXTRACT(MONTH FROM date) = EXTRACT(MONTH FROM NOW())
       AND EXTRACT(YEAR FROM date) = EXTRACT(YEAR FROM NOW())
       GROUP BY DATE(date)
       ORDER BY day ASC`,
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// GET expenses for a specific date
router.get("/by-date", async (req, res) => {
  try {
    const { date } = req.query;
    const result = await pool.query(
      `SELECT * FROM expenses WHERE DATE(date) = $1 ORDER BY created_at ASC`,
      [date],
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all expenses for current month
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM expenses 
 WHERE EXTRACT(MONTH FROM date) = EXTRACT(MONTH FROM NOW())
 AND EXTRACT(YEAR FROM date) = EXTRACT(YEAR FROM NOW())
 ORDER BY date DESC, created_at DESC`,
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST add new expense
router.post("/", async (req, res) => {
  try {
    const { amount, category, description, date } = req.body;
    const result = await pool.query(
      `INSERT INTO expenses (amount, category, description, date) 
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [amount, category, description, date],
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT edit an expense
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, category, description, date } = req.body;
    const result = await pool.query(
      `UPDATE expenses SET amount=$1, category=$2, description=$3, date=$4 
       WHERE id=$5 RETURNING *`,
      [amount, category, description, date, id],
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE an expense
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM expenses WHERE id=$1", [id]);
    res.json({ message: "Expense deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
