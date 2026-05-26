import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Summary({ expenses, allowance }) {
  const total = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
  const remaining = parseFloat(allowance) - total;
  const [showBanner, setShowBanner] = useState(false);
  const navigate = useNavigate();

  const categories = [
    { name: "food", color: "#36ada3" },
    { name: "home", color: "#080b96" },
    { name: "car", color: "#081019" },
    { name: "miscellaneous", color: "#6d7ee3" },
    { name: "baby", color: "#b2d1e4" },
  ];

  function getCategoryTotal(category) {
    return expenses
      .filter((e) => e.category === category)
      .reduce((sum, e) => sum + parseFloat(e.amount), 0);
  }

  useEffect(() => {
    if (allowance > 0 && remaining <= 0) {
      setShowBanner(true);
    } else {
      setShowBanner(false);
    }
  }, [remaining, allowance]);

  function buildPieSlices() {
    if (total === 0) return null;
    const cx = 80;
    const cy = 80;
    const r = 70;
    let startAngle = -Math.PI / 2;
    const slices = [];

    categories.forEach(({ name, color }) => {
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
    <div className="summary">
      {showBanner && (
        <div className="warning-banner">
          <span>⚠️ You have reached or exceeded your monthly allowance!</span>
          <button onClick={() => setShowBanner(false)}>✕</button>
        </div>
      )}

      <div className="summary-totals">
        <div>
          <h3>Total Spent</h3>
          <p>€{total.toFixed(2)}</p>
        </div>
        <div>
          <h3>Remaining</h3>
          <p style={{ color: remaining < 0 ? "red" : "green" }}>
            €{remaining.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="summary-categories">
        {categories.map(({ name }) => (
          <div key={name} className="category-card">
            <h4>{name}</h4>
            <p>€{getCategoryTotal(name).toFixed(2)}</p>
          </div>
        ))}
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
          {categories.map(({ name, color }) => (
            <div key={name} className="legend-item">
              <div
                className="legend-circle"
                style={{ background: color }}
              ></div>
              <span>{name}</span>
              <span className="legend-percent">
                {total === 0
                  ? "0"
                  : Math.round((getCategoryTotal(name) / total) * 100)}
                %
              </span>
            </div>
          ))}
        </div>
        <button className="chart-link" onClick={() => navigate("/chart")}>
          View Monthly Chart →
        </button>
      </div>
    </div>
  );
}
