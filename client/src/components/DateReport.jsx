import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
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

const CATEGORIES = [
  { name: "food", color: "#36ada3" },
  { name: "home", color: "#121358" },
  { name: "car", color: "#2f578a" },
  { name: "miscellaneous", color: "#232f72" },
  { name: "baby", color: "#7fb3d3" },
];

export default function DateReport({ API }) {
  const { date } = useParams();
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get(`${API}/expenses/by-date?date=${date}`);
      setExpenses(res.data);
    }
    fetchData();
  }, [date]);

  const total = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);

  function getCategoryTotal(category) {
    return expenses
      .filter((e) => e.category === category)
      .reduce((sum, e) => sum + parseFloat(e.amount), 0);
  }

  const barData = CATEGORIES.map(({ name }) => ({
    name,
    total: getCategoryTotal(name),
  })).filter((d) => d.total > 0);

  function buildPieSlices() {
    if (total === 0) return null;
    const cx = 80;
    const cy = 80;
    const r = 70;
    let startAngle = -Math.PI / 2;
    const slices = [];

    CATEGORIES.forEach(({ name, color }) => {
      const value = getCategoryTotal(name);
      if (value === 0) return;
      const slice = (value / total) * 2 * Math.PI;
      const endAngle = startAngle + slice;
      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);
      const largeArc = slice > Math.PI ? 1 : 0;
      slices.push(
        <path
          key={name}
          d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${largeArc} 1 ${x2},${y2} Z`}
          fill={color}
        />,
      );
      startAngle = endAngle;
    });

    return slices;
  }

  return (
    <div className="chart-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>
      <h2>Expenses for {date}</h2>

      {expenses.length === 0 ? (
        <p>No expenses found for this date.</p>
      ) : (
        <>
          <p className="date-total">Total spent: €{total.toFixed(2)}</p>

          <div className="date-report-grid">
            <div>
              <h3>By Category</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e4f0" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fill: "#232f72" }}
                  />
                  <YAxis
                    tickFormatter={(v) => `€${v}`}
                    tick={{ fontSize: 11, fill: "#232f72" }}
                  />
                  <Tooltip formatter={(v) => `€${v.toFixed(2)}`} />
                  <Bar dataKey="total" radius={[6, 6, 0, 0]}>
                    {barData.map((entry) => (
                      <rect
                        key={entry.name}
                        fill={
                          CATEGORIES.find((c) => c.name === entry.name)?.color
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="pie-section">
              <svg width="160" height="160" viewBox="0 0 160 160">
                {total === 0 ? (
                  <circle cx="80" cy="80" r="70" fill="#e0e4f0" />
                ) : (
                  buildPieSlices()
                )}
                <circle cx="80" cy="80" r="35" fill="white" />
              </svg>
              <div className="category-legend">
                {CATEGORIES.filter((c) => getCategoryTotal(c.name) > 0).map(
                  ({ name, color }) => (
                    <div key={name} className="legend-item">
                      <div
                        className="legend-circle"
                        style={{ background: color }}
                      ></div>
                      <span>{name}</span>
                      <span className="legend-percent">
                        {Math.round((getCategoryTotal(name) / total) * 100)}%
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          <div className="date-expense-list">
            <h3>Expenses</h3>
            {expenses.map((e) => (
              <div key={e.id} className="expense-row">
                <span>{e.category}</span>
                <span>{e.description}</span>
                <span>€{parseFloat(e.amount).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
