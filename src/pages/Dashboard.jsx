import { useEffect, useState, useContext } from "react";
import { Box, Typography, Paper, Grid, TextField, Button } from "@mui/material";
import DashboardLayout from "../layouts/DashboardLayout";
import { ExpenseContext } from "../context/ExpenseContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { sendNotification } from "../utils/notifications";

export default function Dashboard() {
  const { expenses } = useContext(ExpenseContext);
  const [salary, setSalary] = useState(0);
  const [balance, setBalance] = useState(0);
  const [carryOver, setCarryOver] = useState(0);
  const [salaryDate, setSalaryDate] = useState(
    localStorage.getItem("salaryDate") || "5"
  );
  const [month, setMonth] = useState("");

  useEffect(() => {
    setSalary(parseFloat(localStorage.getItem("salary") || 0));
    setBalance(parseFloat(localStorage.getItem("balance") || 0));
    setCarryOver(parseFloat(localStorage.getItem("carryOver") || 0));
    setMonth(localStorage.getItem("salaryMonth") || "N/A");
  }, []);

  // 🟡 Update salary date
  const handleSaveSalaryDate = () => {
    if (!salaryDate || salaryDate < 1 || salaryDate > 31) {
      alert("Enter a valid salary date (1–31)");
      return;
    }
    localStorage.setItem("salaryDate", salaryDate);
    alert(`Salary reminder set for day ${salaryDate} of each month!`);
  };

  // 💡 Low balance alert
  useEffect(() => {
    if (balance > 0 && balance < 50) {
      sendNotification(
        "⚠️ Low Balance Alert!",
        "Your balance has dropped below ₹50. Please check your expenses."
      );
    }
  }, [balance]);

  // 💰 Salary reminder alert
  useEffect(() => {
    const today = new Date();
    const todayDay = today.getDate().toString();
    const todayMonth = today.toLocaleString("default", { month: "short" });

    if (todayDay === salaryDate) {
      sendNotification(
        "💼 Salary Reminder",
        `It's ${todayDay} ${todayMonth}! Remember to add your salary in ExpenseLens.`
      );
    }
  }, [salaryDate]);

  // 📊 Monthly totals for bar chart
  const monthlyTotals = {};
  expenses.forEach((exp) => {
    const date = exp.date ? new Date(exp.date) : null;
    if (date && !isNaN(date)) {
      const key = date.toLocaleString("default", { month: "short" });
      monthlyTotals[key] =
        (monthlyTotals[key] || 0) + parseFloat(exp.amount || 0);
    }
  });

  const chartData = Object.entries(monthlyTotals).map(([month, amount]) => ({
    month,
    amount,
  }));

  const maxExpense = Math.max(...chartData.map((d) => d.amount), 0);

  const totalExpenses = expenses.reduce(
    (sum, exp) => sum + parseFloat(exp.amount || 0),
    0
  );
  const remaining = salary + carryOver - totalExpenses;

  return (
    <DashboardLayout>
      <Box sx={{ p: 2 }}>
        <Typography variant="h5" fontWeight={700} mb={3}>
          Financial Overview 💰 ({month})
        </Typography>

        <Grid container spacing={3}>
          {/* Salary */}
          <Grid item xs={12} md={3}>
            <Paper
              sx={{
                p: 3,
                backgroundColor: "#00c853",
                color: "#fff",
                borderRadius: 3,
                textAlign: "center",
              }}
            >
              <Typography variant="h6">Monthly Salary</Typography>
              <Typography variant="h4" fontWeight={700}>
                ₹{salary.toLocaleString()}
              </Typography>
            </Paper>
          </Grid>

          {/* Expenses */}
          <Grid item xs={12} md={3}>
            <Paper
              sx={{
                p: 3,
                backgroundColor: "#ff5252",
                color: "#fff",
                borderRadius: 3,
                textAlign: "center",
              }}
            >
              <Typography variant="h6">Total Expenses</Typography>
              <Typography variant="h4" fontWeight={700}>
                ₹{totalExpenses.toLocaleString()}
              </Typography>
            </Paper>
          </Grid>

          {/* Remaining */}
          <Grid item xs={12} md={3}>
            <Paper
              sx={{
                p: 3,
                backgroundColor: remaining < 50 ? "#ff7043" : "#2196f3",
                color: "#fff",
                borderRadius: 3,
                textAlign: "center",
              }}
            >
              <Typography variant="h6">Remaining Balance</Typography>
              <Typography variant="h4" fontWeight={700}>
                ₹{remaining.toLocaleString()}
              </Typography>
            </Paper>
          </Grid>

          {/* Carry Over */}
          <Grid item xs={12} md={3}>
            <Paper
              sx={{
                p: 3,
                backgroundColor: "#1e1e2f",
                color: "#fff",
                borderRadius: 3,
                textAlign: "center",
              }}
            >
              <Typography variant="h6">Carry Over</Typography>
              <Typography variant="h4" fontWeight={700} color="#00c853">
                ₹{carryOver.toLocaleString()}
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* 🔔 Salary Reminder Setup */}
        <Paper
          sx={{
            p: 3,
            mt: 4,
            borderRadius: 3,
            backgroundColor: "#f9f9f9",
          }}
        >
          <Typography variant="h6" mb={2}>
            Salary Reminder Setup ⏰
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={8}>
              <TextField
                label="Enter Salary Date (1-31)"
                fullWidth
                type="number"
                value={salaryDate}
                onChange={(e) => setSalaryDate(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Button
                variant="contained"
                fullWidth
                sx={{ height: "100%" }}
                onClick={handleSaveSalaryDate}
              >
                Save Reminder
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {/* 📊 Bar Chart for Monthly Expenses */}
        <Paper
          sx={{
            p: 3,
            mt: 4,
            borderRadius: 3,
            boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
          }}
        >
          <Typography variant="h6" mb={2}>
            Monthly Expense Comparison 📊
          </Typography>
          {chartData.length === 0 ? (
            <Typography>No expense data yet for this year.</Typography>
          ) : (
            <Box sx={{ width: "100%", height: 350 }}>
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => `₹${value.toLocaleString()}`}
                    labelStyle={{ color: "#1976d2" }}
                  />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          entry.amount === maxExpense ? "#ff5252" : "#2196f3"
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Box>
          )}
        </Paper>
      </Box>
    </DashboardLayout>
  );
}