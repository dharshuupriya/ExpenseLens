import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import {
  Dashboard,
  AddCard,
  TableChart,
  AccountBalanceWallet,
  Logout,
  Settings,
} from "@mui/icons-material";
import { Link, useLocation } from "react-router-dom";

const drawerWidth = 240;

export default function DashboardLayout({ children }) {
  const location = useLocation();

  const username = localStorage.getItem("username") || "User";
  const email = localStorage.getItem("userEmail") || "";

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  // Helper to highlight active tab
  const isActive = (path) => location.pathname === path;

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        width: "100vw",
        backgroundColor: "#eef3f8",
      }}
    >
      {/* Sidebar Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            backgroundColor: "#1e1e2f",
            color: "#fff",
            borderRight: 0,
          },
        }}
      >
        {/* Brand Title */}
        <Toolbar>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              mx: "auto",
              color: "#00c853",
              letterSpacing: 0.5,
            }}
          >
            ExpenseLens
          </Typography>
        </Toolbar>

        {/* Sidebar Links */}
        <List>
          {/* Dashboard */}
          <ListItem
            button
            component={Link}
            to="/dashboard"
            selected={isActive("/dashboard")}
            sx={{
              backgroundColor: isActive("/dashboard") ? "#2e2e42" : "transparent",
            }}
          >
            <ListItemIcon>
              <Dashboard sx={{ color: "#00c853" }} />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItem>

          {/* Add Expense */}
          <ListItem
            button
            component={Link}
            to="/add"
            selected={isActive("/add")}
            sx={{
              backgroundColor: isActive("/add") ? "#2e2e42" : "transparent",
            }}
          >
            <ListItemIcon>
              <AddCard sx={{ color: "#00c853" }} />
            </ListItemIcon>
            <ListItemText primary="Add Expense" />
          </ListItem>

          {/* View Expenses */}
          <ListItem
            button
            component={Link}
            to="/expenses"
            selected={isActive("/expenses")}
            sx={{
              backgroundColor: isActive("/expenses") ? "#2e2e42" : "transparent",
            }}
          >
            <ListItemIcon>
              <TableChart sx={{ color: "#00c853" }} />
            </ListItemIcon>
            <ListItemText primary="View Expenses" />
          </ListItem>

          {/* Budget Goals */}
          <ListItem
            button
            component={Link}
            to="/budget"
            selected={isActive("/budget")}
            sx={{
              backgroundColor: isActive("/budget") ? "#2e2e42" : "transparent",
            }}
          >
            <ListItemIcon>
              <AccountBalanceWallet sx={{ color: "#00c853" }} />
            </ListItemIcon>
            <ListItemText primary="Budget Goals" />
          </ListItem>

          {/* Settings */}
          <ListItem
            button
            component={Link}
            to="/settings"
            selected={isActive("/settings")}
            sx={{
              backgroundColor: isActive("/settings") ? "#2e2e42" : "transparent",
            }}
          >
            <ListItemIcon>
              <Settings sx={{ color: "#00c853" }} />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItem>

          {/* Logout */}
          <ListItem button onClick={handleLogout}>
            <ListItemIcon>
              <Logout sx={{ color: "#ff5252" }} />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          backgroundColor: "#eef3f8",
          minHeight: "100vh",
          color: "#000",
        }}
      >
        {/* Top Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            pb: 1,
            borderBottom: "2px solid #dcdcdc",
          }}
        >
          <Typography variant="h5" fontWeight={700} color="primary">
            {getPageTitle(location.pathname)}
          </Typography>

          {/* Profile Info */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box>
              <Typography
                variant="body1"
                sx={{ fontWeight: 700, color: "#1a237e" }}
              >
                {username}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", fontSize: 13 }}
              >
                {email}
              </Typography>
            </Box>

            <Box
              component="img"
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="profile"
              sx={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                border: "2px solid #00c853",
              }}
            />
          </Box>
        </Box>

        {/* Page Body */}
        {children}
      </Box>
    </Box>
  );
}

/* Helper function to show dynamic page title */
function getPageTitle(path) {
  switch (path) {
    case "/dashboard":
      return "Dashboard Overview";
    case "/add":
      return "Add New Expense";
    case "/expenses":
      return "Your Expenses";
    case "/budget":
      return "Budget Goals & Analytics";
    case "/settings":
      return "App Settings";
    default:
      return "ExpenseLens";
  }
}