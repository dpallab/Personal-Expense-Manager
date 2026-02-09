
import React, { useState } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import "./CSS/Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();

  const token = Cookies.get("token");
  const verifyToken = token ? JSON.parse(atob(token.split(".")[1])) : null;
  const userName = verifyToken ? verifyToken.name : "";
  const image = verifyToken ? verifyToken.image : "";

  // EXPENSE STATES
  const [amount, setAmount] = useState("");
  const [transactions, setTransactions] = useState([]);

  // WEEKLY RESET LOGIC
  // useEffect(() => {
  //   const lastReset = localStorage.getItem("lastReset");
  //   const now = new Date().getTime();
  //   const oneWeek = 7 * 24 * 60 * 60 * 1000;

  //   if (!lastReset || now - lastReset > oneWeek) {
  //     setTransactions([]);
  //     localStorage.setItem("lastReset", now);
  //   }
  // }, []);

  // ADD TRANSACTION
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount) return;

    const newTransaction = {
      id: Date.now(),
      amount: Number(amount),
    };

    setTransactions([newTransaction, ...transactions]);
    setAmount("");
  };

  // DELETE TRANSACTION
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // CALCULATIONS
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income + expense;

  // LOGOUT
  const logout = () => {
    Cookies.remove("token");
    navigate("/login");
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <h3>Expense Tracker</h3>

        <div className="nav-user">
          <img
            src={`http://localhost:3000/Uploads/${image}`}
            alt="profile"
          />
          <span>{userName}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      {/* DASHBOARD */}
      <div className="dashboard">
        <div className="summary">
          <div className="box save">
            Saving <br /> ₹{income}
          </div>
          <div className="box expense">
            Expense <br /> ₹{Math.abs(expense)}
          </div>
          <div className="box balance">
            Balance <br /> ₹{balance}
          </div>
        </div>

        <form className="input-box" onSubmit={handleSubmit}>
          <input
            type="number"
            placeholder="+ income | - expense"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button>Add</button>
        </form>

        <ul className="list">
          {transactions.map((item) => (
            <li
              key={item.id}
              className={item.amount > 0 ? "plus" : "minus"}
            >
              ₹{item.amount}
              <button onClick={() => deleteTransaction(item.id)}>❌</button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Dashboard;
