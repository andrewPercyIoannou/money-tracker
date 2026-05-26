import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import axios from "axios";
import Summary from "./components/Summary";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Allowance from "./components/Allowance";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MonthlyChart from "./components/MonthlyChart";
import DateReport from "./components/DateReport";

const API = "http://localhost:3000/api";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [allowance, setAllowance] = useState(0);

  async function fetchExpenses() {
    const res = await axios.get(`${API}/expenses`);
    setExpenses(res.data);
  }

  async function fetchAllowance() {
    const res = await axios.get(`${API}/settings`);
    setAllowance(res.data.allowance);
  }

  useEffect(() => {
    fetchExpenses();
    fetchAllowance();
  }, []);

  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <div className="app">
              <Allowance
                allowance={allowance}
                onUpdate={fetchAllowance}
                API={API}
              />
              <Summary expenses={expenses} allowance={allowance} />
              <ExpenseForm onAdd={fetchExpenses} API={API} />
              <ExpenseList
                expenses={expenses}
                onUpdate={fetchExpenses}
                API={API}
              />
            </div>
          }
        />
        <Route path="/chart" element={<MonthlyChart API={API} />} />
        import DateReport from "./components/DateReport";
        <Route path="/date/:date" element={<DateReport API={API} />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
