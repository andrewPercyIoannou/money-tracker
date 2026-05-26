import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function DateSearch() {
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const navigate = useNavigate();

  function handleDateChange(e) {
    setSelectedDate(e.target.value);
  }

  function handleSearch() {
    if (selectedDate) {
      navigate(`/date/${selectedDate}`);
      setShowCalendar(false);
    }
  }

  return (
    <div className="date-search">
      <button
        className="search-btn"
        onClick={() => setShowCalendar((prev) => !prev)}
      >
        🗓️
      </button>
      {showCalendar && (
        <div className="calendar-popup">
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            max={new Date().toISOString().split("T")[0]}
          />
          <button onClick={handleSearch}>Go</button>
        </div>
      )}
    </div>
  );
}
