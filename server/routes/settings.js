const express = require("express");
const router = express.Router();
const pool = require("../db");

// GET allowance
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM settings WHERE user_id = $1",
      [req.user.id],
    );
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
      "UPDATE settings SET allowance=$1, updated_at=NOW() WHERE user_id=$2 RETURNING *",
      [allowance, req.user.id],
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
