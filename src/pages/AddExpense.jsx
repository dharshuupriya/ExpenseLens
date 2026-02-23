import { useState, useContext } from "react";
import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  MenuItem,
  Alert,
} from "@mui/material";
import DashboardLayout from "../layouts/DashboardLayout";
import { ExpenseContext } from "../context/ExpenseContext";

export default function AddExpense() {
  const { addExpense } = useContext(ExpenseContext);
  const [formData, setFormData] = useState({
    category: "",
    otherCategory: "",
    description: "",
    amount: "",
    date: "",
  });
  const [success, setSuccess] = useState("");

  const categories = [
    "Food",
    "Transportation",
    "Groceries",
    "Entertainment",
    "Bills",
    "Shopping",
    "Education",
    "Other",
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // handle "Other" category name
    const finalCategory =
      formData.category === "Other" && formData.otherCategory
        ? formData.otherCategory
        : formData.category;

    if (!finalCategory || !formData.amount || !formData.date) {
      alert("Please fill in all required fields!");
      return;
    }

    addExpense({
      ...formData,
      category: finalCategory,
    });

    // Clear fields after submit
    setFormData({
      category: "",
      otherCategory: "",
      description: "",
      amount: "",
      date: "",
    });

    setSuccess("Expense added successfully!");
    setTimeout(() => setSuccess(""), 2000);
  };

  return (
    <DashboardLayout>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh",
          background: "linear-gradient(180deg, #eef3f8 0%, #c6eaff 100%)",
        }}
      >
        <Paper
          elevation={10}
          sx={{
            p: 5,
            width: 450,
            borderRadius: 4,
            textAlign: "center",
            boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
            backgroundColor: "#fff",
          }}
        >
          <Typography variant="h5" fontWeight={700} color="primary" mb={2}>
            Add New Expense 💸
          </Typography>

          {success && <Alert severity="success">{success}</Alert>}

          <form onSubmit={handleSubmit}>
            <TextField
              select
              label="Category"
              name="category"
              fullWidth
              margin="normal"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categories.map((cat, index) => (
                <MenuItem key={index} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </TextField>

            {/* ✅ Show extra field if category = Other */}
            {formData.category === "Other" && (
              <TextField
                label="Please specify (e.g., Book, Online Course Fee)"
                name="otherCategory"
                fullWidth
                margin="normal"
                value={formData.otherCategory}
                onChange={handleChange}
                required
              />
            )}

            <TextField
              label="Description"
              name="description"
              fullWidth
              margin="normal"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter details (optional)"
            />

            <TextField
              label="Amount (₹)"
              name="amount"
              type="number"
              fullWidth
              margin="normal"
              value={formData.amount}
              onChange={handleChange}
              required
            />

            <TextField
              label="Date"
              name="date"
              type="date"
              fullWidth
              margin="normal"
              value={formData.date}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              required
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 3, py: 1.2, fontWeight: "bold", borderRadius: 2 }}
            >
              Add Expense
            </Button>
          </form>
        </Paper>
      </Box>
    </DashboardLayout>
  );
}
