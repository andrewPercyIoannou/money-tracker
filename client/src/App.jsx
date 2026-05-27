import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import Summary from "./components/Summary";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Allowance from "./components/Allowance";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MonthlyChart from "./components/MonthlyChart";
import DateReport from "./components/DateReport";
import Login from "./components/Login";
import Register from "./components/Register";
import { getToken, isLoggedIn, removeToken } from "./auth";

const API = "http://localhost:3000/api";

axios.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeToken();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

function App() {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());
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
    if (loggedIn) {
      fetchExpenses();
      fetchAllowance();
    }
  }, [loggedIn]);

  function handleLogin() {
    setLoggedIn(true);
  }

  function handleLogout() {
    removeToken();
    setLoggedIn(false);
  }

  return (
    <>
      {loggedIn && <Header onLogout={handleLogout} />}
      <Routes>
        <Route
          path="/login"
          element={<Login API={API} onLogin={handleLogin} />}
        />
        <Route
          path="/register"
          element={<Register API={API} onLogin={handleLogin} />}
        />
        <Route
          path="/"
          element={
            loggedIn ? (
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
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/chart"
          element={
            loggedIn ? <MonthlyChart API={API} /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/date/:date"
          element={
            loggedIn ? <DateReport API={API} /> : <Navigate to="/login" />
          }
        />
      </Routes>
      {loggedIn && <Footer />}
    </>
  );
}

export default App;
