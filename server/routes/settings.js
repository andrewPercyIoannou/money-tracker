const express = require("express");
const router = express.Router();
const pool = require("../db");

// GET allowance
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM settings WHERE id=1");
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update allowance
router.put("/", async (req, res) => {
  try {
    const { allowance } = req.body;
    const result = await pool.query(
      "UPDATE settings SET allowance=$1, updated_at=NOW() WHERE id=1 RETURNING *",
      [allowance],
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
