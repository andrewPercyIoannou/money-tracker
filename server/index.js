const express = require("express");
const cors = require("cors");
require("dotenv").config();
const pool = require("./db");

const authRouter = require("./routes/auth");
const expensesRouter = require("./routes/expenses");
const settingsRouter = require("./routes/settings");
const authMiddleware = require("./middleware/auth");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/expenses", authMiddleware, expensesRouter);
app.use("/api/settings", authMiddleware, settingsRouter);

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
