import { AppBar, Toolbar, Typography, Button } from "@mui/material";

export default function Navbar() {
  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          ExpenseLens
        </Typography>
        <Button color="inherit">Dashboard</Button>
        <Button color="inherit">Add Expense</Button>
        <Button color="inherit">Logout</Button>
      </Toolbar>
    </AppBar>
  );
}