import { useContext, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import { Delete, Edit, Download } from "@mui/icons-material";
import { CSVLink } from "react-csv";
import DashboardLayout from "../layouts/DashboardLayout";
import { ExpenseContext } from "../context/ExpenseContext";

export default function ExpenseList() {
  const { expenses, editExpense, deleteExpense } = useContext(ExpenseContext);
  const [open, setOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    description: "",
  });

  const handleEditClick = (index) => {
    setSelectedIndex(index);
    setFormData(expenses[index]);
    setOpen(true);
  };

  const handleSave = () => {
    editExpense(selectedIndex, formData);
    setOpen(false);
  };

  return (
    <DashboardLayout>
      <Box sx={{ maxWidth: "1000px", mx: "auto" }}>
        {/* Header with CSV Button */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h5" fontWeight={700}>
            All Expenses 🧾
          </Typography>

          {expenses.length > 0 && (
            <CSVLink
              data={expenses}
              filename={`Expense_Report_${new Date().toLocaleDateString()}.csv`}
              style={{ textDecoration: "none" }}
            >
              <Button
                variant="contained"
                startIcon={<Download />}
                sx={{ backgroundColor: "#00c853" }}
              >
                Download CSV
              </Button>
            </CSVLink>
          )}
        </Box>

        {/* Table */}
        {expenses.length === 0 ? (
          <Typography color="text.secondary">
            No expenses added yet.
          </Typography>
        ) : (
          <TableContainer component={Paper} elevation={3}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#005eff" }}>
                  <TableCell sx={{ color: "#fff" }}>Category</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Description</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Amount (₹)</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {expenses.map((exp, index) => (
                  <TableRow key={index}>
                    <TableCell>{exp.category}</TableCell>
                    <TableCell>{exp.description}</TableCell>
                    <TableCell>{exp.amount}</TableCell>
                    <TableCell>
                      <IconButton
                        color="primary"
                        onClick={() => handleEditClick(index)}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => deleteExpense(index)}
                      >
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* Edit Dialog */}
        <Dialog open={open} onClose={() => setOpen(false)}>
          <DialogTitle>Edit Expense ✏️</DialogTitle>
          <DialogContent
            sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}
          >
            <TextField
              label="Amount (₹)"
              type="number"
              value={formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
              fullWidth
            />
            <TextField
              label="Category"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              fullWidth
            />
            <TextField
              label="Description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              fullWidth
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} variant="contained" color="primary">
              Save Changes
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </DashboardLayout>
  );
}