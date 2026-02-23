import { useContext, useState } from "react";
import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import DashboardLayout from "../layouts/DashboardLayout";
import { ExpenseContext } from "../context/ExpenseContext";

export default function AddExpense() {
  const { addExpense } = useContext(ExpenseContext);
  const [form, setForm] = useState({ category: "", description: "", amount: "", date: "", bill: "" });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setForm({ ...form, bill: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    const updated = { ...form, id: Date.now() };
    addExpense(updated);

    // update balance
    const currentBalance = parseFloat(localStorage.getItem("balance") || 0);
    localStorage.setItem("balance", currentBalance - parseFloat(form.amount));

    alert("Expense added successfully!");
  };

  return (
    <DashboardLayout>
      <Box sx={{ maxWidth: 600, mx: "auto" }}>
        <Paper sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h5" fontWeight={700} mb={2}>
            Add Expense 🧾
          </Typography>
          <TextField label="Category" fullWidth margin="normal" onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <TextField label="Description" fullWidth margin="normal" onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <TextField label="Amount (₹)" fullWidth type="number" margin="normal" onChange={(e) => setForm({ ...form, amount: e.target.value })} />
          <TextField label="Date" type="date" fullWidth margin="normal" InputLabelProps={{ shrink: true }} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <Button variant="outlined" component="label" sx={{ mt: 2 }}>
            Upload Bill
            <input type="file" hidden accept="image/*" onChange={handleFileChange} />
          </Button>
          <Button variant="contained" color="primary" sx={{ mt: 3 }} onClick={handleSubmit}>
            Add Expense
          </Button>
        </Paper>
      </Box>
    </DashboardLayout>
  );
}