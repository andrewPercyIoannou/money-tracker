const express = require("express");
const cors = require("cors");
const expensesRouter = require("./routes/expenses");
const settingsRouter = require("./routes/settings");
require("dotenv").config();
const pool = require("./db");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/expenses", expensesRouter);
app.use("/api/settings", settingsRouter);

// test route to check db connection
app.get("/api/test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({ success: true, time: result.rows[0].now });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
