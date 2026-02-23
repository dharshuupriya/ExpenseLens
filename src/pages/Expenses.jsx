import { useContext, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  InputAdornment,
} from "@mui/material";
import DashboardLayout from "../layouts/DashboardLayout";
import { ExpenseContext } from "../context/ExpenseContext";
import SearchIcon from "@mui/icons-material/Search";

export default function Expenses() {
  const { expenses, deleteExpense, editExpense } = useContext(ExpenseContext);
  const [editIndex, setEditIndex] = useState(null);
  const [editedExpense, setEditedExpense] = useState({
    date: "",
    category: "",
    description: "",
    amount: "",
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [monthFilter, setMonthFilter] = useState("");

  // Filtered expenses based on search or month
  const filteredExpenses = expenses.filter((exp) => {
    const query = searchQuery.toLowerCase();
    const matchesQuery =
      exp.category.toLowerCase().includes(query) ||
      exp.description.toLowerCase().includes(query) ||
      exp.date.toLowerCase().includes(query);

    const matchesMonth =
      monthFilter === "" ||
      new Date(exp.date).getMonth() + 1 === parseInt(monthFilter);

    return matchesQuery && matchesMonth;
  });

  const handleEditClick = (index) => {
    setEditIndex(index);
    setEditedExpense(expenses[index]);
  };

  const handleClose = () => setEditIndex(null);

  const handleSave = () => {
    editExpense(editIndex, editedExpense);
    setEditIndex(null);
  };

  return (
    <DashboardLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h5" fontWeight={700} mb={3}>
          Your Expenses 💸
        </Typography>

        {/* Search and Filter Controls */}
        <Grid container spacing={2} mb={3}>
          <Grid item xs={12} sm={8}>
            <TextField
              fullWidth
              label="Search by category, description or date"
              variant="outlined"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="primary" />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              select
              fullWidth
              SelectProps={{ native: true }}
              label="Filter by Month"
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
            >
              <option value="">All Months</option>
              {[
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec",
              ].map((m, i) => (
                <option key={m} value={i + 1}>
                  {m}
                </option>
              ))}
            </TextField>
          </Grid>
        </Grid>

        {/* Table */}
        {filteredExpenses.length === 0 ? (
          <Typography>No expenses found.</Typography>
        ) : (
          <TableContainer
            component={Paper}
            sx={{
              borderRadius: 3,
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
            }}
          >
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#e0f7fa" }}>
                  <TableCell><b>Date</b></TableCell>
                  <TableCell><b>Category</b></TableCell>
                  <TableCell><b>Description</b></TableCell>
                  <TableCell><b>Amount (₹)</b></TableCell>
                  <TableCell align="center"><b>Actions</b></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredExpenses.map((exp, index) => (
                  <TableRow key={index}>
                    <TableCell>{exp.date}</TableCell>
                    <TableCell>{exp.category}</TableCell>
                    <TableCell>{exp.description}</TableCell>
                    <TableCell>{exp.amount}</TableCell>
                    <TableCell align="center">
                      <Button
                        variant="outlined"
                        color="primary"
                        size="small"
                        sx={{ mr: 1 }}
                        onClick={() => handleEditClick(index)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        onClick={() => deleteExpense(index)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* Edit Expense Modal */}
        <Dialog open={editIndex !== null} onClose={handleClose} fullWidth>
          <DialogTitle>Edit Expense</DialogTitle>
          <DialogContent>
            <TextField
              label="Date"
              type="date"
              fullWidth
              margin="dense"
              value={editedExpense.date}
              onChange={(e) =>
                setEditedExpense({ ...editedExpense, date: e.target.value })
              }
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              label="Category"
              fullWidth
              margin="dense"
              value={editedExpense.category}
              onChange={(e) =>
                setEditedExpense({ ...editedExpense, category: e.target.value })
              }
            />
            <TextField
              label="Description"
              fullWidth
              margin="dense"
              value={editedExpense.description}
              onChange={(e) =>
                setEditedExpense({
                  ...editedExpense,
                  description: e.target.value,
                })
              }
            />
            <TextField
              label="Amount"
              type="number"
              fullWidth
              margin="dense"
              value={editedExpense.amount}
              onChange={(e) =>
                setEditedExpense({ ...editedExpense, amount: e.target.value })
              }
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button onClick={handleSave} variant="contained">
              Save Changes
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </DashboardLayout>
  );
}