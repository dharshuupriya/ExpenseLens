import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import Expenses from "./pages/Expenses";
import BudgetGoals from "./pages/BudgetGoals";
import Settings from "./pages/Settings"; 
import Register from "./pages/Register";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add" element={<AddExpense />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/budget" element={<BudgetGoals />} />
        <Route path="/settings" element={<Settings />} /> {/* ✅ add this */}
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;