import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Switch,
  Button,
  Grid,
  FormControlLabel,
} from "@mui/material";
import DashboardLayout from "../layouts/DashboardLayout";
import { sendNotification } from "../utils/notifications";

export default function Settings() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    localStorage.getItem("notificationsEnabled") === "true"
  );
  const [salaryDate, setSalaryDate] = useState(
    localStorage.getItem("salaryDate") || "5"
  );
  const [lowBalanceLimit, setLowBalanceLimit] = useState(
    localStorage.getItem("lowBalanceLimit") || "50"
  );

  useEffect(() => {
    localStorage.setItem("notificationsEnabled", notificationsEnabled);
    localStorage.setItem("salaryDate", salaryDate);
    localStorage.setItem("lowBalanceLimit", lowBalanceLimit);
  }, [notificationsEnabled, salaryDate, lowBalanceLimit]);

  const handleSave = () => {
    localStorage.setItem("notificationsEnabled", notificationsEnabled);
    localStorage.setItem("salaryDate", salaryDate);
    localStorage.setItem("lowBalanceLimit", lowBalanceLimit);

    if (notificationsEnabled) {
      sendNotification(
        "✅ Settings Saved",
        "Your preferences have been updated successfully."
      );
    } else {
      alert("Settings saved! Notifications are turned off.");
    }
  };

  return (
    <DashboardLayout>
      <Box sx={{ maxWidth: 700, mx: "auto", p: 3 }}>
        <Typography variant="h5" fontWeight={700} mb={3}>
          App Settings ⚙️
        </Typography>

        <Paper
          sx={{
            p: 4,
            borderRadius: 3,
            boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
          }}
        >
          {/* Notifications */}
          <Box mb={3}>
            <Typography variant="h6" gutterBottom>
              Notifications 🔔
            </Typography>
            <FormControlLabel
              control={
                <Switch
                  checked={notificationsEnabled}
                  onChange={(e) => setNotificationsEnabled(e.target.checked)}
                  color="primary"
                />
              }
              label={
                notificationsEnabled
                  ? "Notifications Enabled"
                  : "Notifications Disabled"
              }
            />
          </Box>

          {/* Salary Reminder Date */}
          <Box mb={3}>
            <Typography variant="h6" gutterBottom>
              Salary Reminder Date 💰
            </Typography>
            <TextField
              type="number"
              label="Enter salary date (1–31)"
              fullWidth
              value={salaryDate}
              onChange={(e) => setSalaryDate(e.target.value)}
            />
          </Box>

          {/* Low Balance Limit */}
          <Box mb={3}>
            <Typography variant="h6" gutterBottom>
              Low Balance Alert ⚠️
            </Typography>
            <TextField
              type="number"
              label="Enter alert threshold (₹)"
              fullWidth
              value={lowBalanceLimit}
              onChange={(e) => setLowBalanceLimit(e.target.value)}
            />
            <Typography
              variant="body2"
              sx={{ mt: 1, color: "text.secondary" }}
            >
              You’ll get an alert if your balance falls below this value.
            </Typography>
          </Box>

          {/* Save Button */}
          <Grid container justifyContent="center" mt={3}>
            <Button
              variant="contained"
              color="primary"
              sx={{ px: 5, py: 1.5 }}
              onClick={handleSave}
            >
              Save Settings
            </Button>
          </Grid>
        </Paper>
      </Box>
    </DashboardLayout>
  );
}