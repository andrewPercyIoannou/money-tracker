import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function MonthlyChart({ API }) {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetch() {
      const res = await axios.get(`${API}/expenses/monthly-summary`);
      const formatted = res.data.map((row) => ({
        day: row.day.split("T")[0].split("-")[2],
        total: parseFloat(row.total),
      }));
      setData(formatted);
    }
    fetch();
  }, []);

  return (
    <div className="chart-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>
      <h2>This Month's Spending</h2>
      {data.length === 0 ? (
        <p>No expenses this month yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={data}
            margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e4f0" />
            <XAxis
              dataKey="day"
              label={{
                value: "Day of month",
                position: "insideBottom",
                offset: -10,
              }}
              tick={{ fontSize: 12, fill: "#232f72" }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#232f72" }}
              tickFormatter={(v) => `€${v}`}
            />
            <Tooltip formatter={(value) => `€${value.toFixed(2)}`} />
            <Bar dataKey="total" fill="#36ada3" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
