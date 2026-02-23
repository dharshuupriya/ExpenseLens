import { useState, useEffect } from "react";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";
import DashboardLayout from "../layouts/DashboardLayout";

export default function SalarySetup() {
  const [salary, setSalary] = useState("");
  const [carryOver, setCarryOver] = useState(0);

  useEffect(() => {
    const prevBalance = parseFloat(localStorage.getItem("carryOver") || 0);
    setCarryOver(prevBalance);
  }, []);

  const handleSave = () => {
    const currentMonth = new Date().toLocaleString("default", {
      month: "short",
      year: "numeric",
    });
    const totalSalary = parseFloat(salary) + carryOver;

    localStorage.setItem("salary", salary);
    localStorage.setItem("carryOver", carryOver);
    localStorage.setItem("balance", totalSalary);
    localStorage.setItem("salaryMonth", currentMonth);

    alert(`Salary for ${currentMonth} saved successfully!`);
  };

  return (
    <DashboardLayout>
      <Box sx={{ maxWidth: 500, mx: "auto" }}>
        <Paper sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Monthly Salary Setup 💼
          </Typography>

          <Typography variant="body1" mb={2}>
            Previous Month Balance (Carry-Over): ₹{carryOver}
          </Typography>

          <TextField
            label="Enter This Month's Salary (₹)"
            fullWidth
            type="number"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            sx={{ mb: 3 }}
          />

          <Button
            onClick={handleSave}
            variant="contained"
            sx={{ backgroundColor: "#00c853" }}
          >
            Save Salary
          </Button>
        </Paper>
      </Box>
    </DashboardLayout>
  );
}