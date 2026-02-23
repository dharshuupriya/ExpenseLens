import { useEffect, useState, useContext } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
  LinearProgress,
} from "@mui/material";
import DashboardLayout from "../layouts/DashboardLayout";
import { ExpenseContext } from "../context/ExpenseContext";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function BudgetGoals() {
  const { expenses } = useContext(ExpenseContext);
  const [salary, setSalary] = useState(0);
  const [newSalary, setNewSalary] = useState("");
  const [budgetGoals, setBudgetGoals] = useState(() => {
    const stored = localStorage.getItem("budgetGoals");
    return stored ? JSON.parse(stored) : [];
  });
  const [form, setForm] = useState({ category: "", goalAmount: "" });

  useEffect(() => {
    const storedSalary = parseFloat(localStorage.getItem("salary") || 0);
    setSalary(storedSalary);
  }, []);

  // ✅ Ask user for salary if not set
  const handleSaveSalary = () => {
    if (!newSalary || isNaN(newSalary)) {
      alert("Please enter a valid salary amount!");
      return;
    }
    const salaryValue = parseFloat(newSalary);
    localStorage.setItem("salary", salaryValue);
    setSalary(salaryValue);
    setNewSalary("");
    alert("Monthly salary saved successfully!");
  };

  // ✅ Add budget goal
  const handleAddGoal = () => {
    if (!form.category || !form.goalAmount) {
      alert("Please fill out all fields!");
      return;
    }
    const newGoals = [...budgetGoals, form];
    setBudgetGoals(newGoals);
    localStorage.setItem("budgetGoals", JSON.stringify(newGoals));
    setForm({ category: "", goalAmount: "" });
  };

  // ✅ Calculate expenses for each category
  const calculateSpent = (category) => {
    const spent = expenses
      .filter((exp) => exp.category.toLowerCase() === category.toLowerCase())
      .reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);
    return spent;
  };

  const totalExpenses = expenses.reduce(
    (sum, exp) => sum + parseFloat(exp.amount || 0),
    0
  );
  const remaining = salary - totalExpenses;

  const chartData = [
    { name: "Salary", value: salary },
    { name: "Expenses", value: totalExpenses },
    { name: "Remaining", value: remaining < 0 ? 0 : remaining },
  ];
  const COLORS = ["#00C853", "#FF5252", "#2196F3"];

  return (
    <DashboardLayout>
      <Box sx={{ maxWidth: 1000, mx: "auto", p: 2 }}>
        <Typography variant="h5" fontWeight={700} mb={3}>
          Budget Goals & Analytics 💼
        </Typography>

        {/* Salary Input Section */}
        <Paper
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 3,
            backgroundColor: "#f9f9f9",
            boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
          }}
        >
          <Typography variant="h6" mb={2}>
            Enter Monthly Salary 💰
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={8}>
              <TextField
                label="Monthly Salary (₹)"
                fullWidth
                type="number"
                value={newSalary}
                onChange={(e) => setNewSalary(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{ height: "100%" }}
                onClick={handleSaveSalary}
              >
                Save Salary
              </Button>
            </Grid>
          </Grid>

          <Typography variant="body1" sx={{ mt: 2 }}>
            Current Saved Salary: <b>₹{salary}</b>
          </Typography>
        </Paper>

        {/* Chart Section */}
        <Paper sx={{ p: 3, mb: 4, borderRadius: 3 }}>
          <Typography variant="h6" mb={2}>
            Financial Overview 🥧
          </Typography>
          <Box sx={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Box>
        </Paper>

        {/* Add New Goal */}
        <Paper sx={{ p: 3, borderRadius: 3, mb: 4 }}>
          <Typography variant="h6" mb={2}>
            Set New Budget Goal 🎯
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Category (e.g. Food, Travel)"
                fullWidth
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Goal Amount (₹)"
                fullWidth
                type="number"
                value={form.goalAmount}
                onChange={(e) =>
                  setForm({ ...form, goalAmount: e.target.value })
                }
              />
            </Grid>
          </Grid>
          <Button
            variant="contained"
            color="primary"
            sx={{ mt: 3 }}
            onClick={handleAddGoal}
          >
            Save Goal
          </Button>
        </Paper>

        {/* Display Goals */}
        {budgetGoals.length === 0 ? (
          <Typography>No goals added yet.</Typography>
        ) : (
          <Grid container spacing={3}>
            {budgetGoals.map((goal, index) => {
              const spent = calculateSpent(goal.category);
              const progress =
                Math.min((spent / goal.goalAmount) * 100, 100) || 0;
              const overBudget = spent > goal.goalAmount;

              return (
                <Grid item xs={12} sm={6} key={index}>
                  <Paper
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      backgroundColor: overBudget ? "#ffebee" : "#f9f9f9",
                      boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
                    }}
                  >
                    <Typography
                      variant="h6"
                      color={overBudget ? "error" : "primary"}
                    >
                      {goal.category}
                    </Typography>
                    <Typography variant="body2" mb={1}>
                      Goal: ₹{goal.goalAmount}
                    </Typography>
                    <Typography variant="body2" mb={1}>
                      Spent: ₹{spent}
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={progress}
                      sx={{
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: "#e0e0e0",
                        "& .MuiLinearProgress-bar": {
                          backgroundColor: overBudget ? "#f44336" : "#00c853",
                        },
                      }}
                    />
                    <Typography
                      variant="body2"
                      sx={{
                        mt: 1,
                        color: overBudget ? "red" : "text.secondary",
                      }}
                    >
                      {overBudget
                        ? "⚠️ Over Budget!"
                        : `${progress.toFixed(1)}% used`}
                    </Typography>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Box>
    </DashboardLayout>
  );
}