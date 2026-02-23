import { Paper, Typography, Box } from "@mui/material";
import { Lightbulb } from "@mui/icons-material";

export default function InsightsPanel({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const food = expenses
    .filter((e) => e.category.toLowerCase() === "food")
    .reduce((s, e) => s + e.amount, 0);
  const transport = expenses
    .filter((e) => e.category.toLowerCase() === "transport")
    .reduce((s, e) => s + e.amount, 0);

  const insights = [
    `💸 You spent a total of ₹${total.toLocaleString()} this week.`,
    food > transport
      ? "🍔 Food spending is higher than Transport."
      : "🚗 Transport spending is catching up.",
    total > 3000
      ? "⚠️ You crossed your weekly budget target!"
      : "✅ You're within your spending goal!",
  ];

  return (
    <Paper
      elevation={6}
      sx={{
        p: 3,
        mt: 3,
        borderRadius: 4,
        backgroundColor: "#f1f8e9", // soft solid green
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        color: "#1b5e20",
      }}
    >
      <Box display="flex" alignItems="center" mb={1}>
        <Lightbulb sx={{ color: "#00c853", mr: 1 }} />
        <Typography variant="h6" fontWeight={700} color="#33691e">
          Smart Insights 💡
        </Typography>
      </Box>

      {insights.map((msg, i) => (
        <Typography
          key={i}
          variant="body1"
          sx={{
            mt: 1,
            fontSize: "0.95rem",
            color: "#2e7d32",
            fontWeight: 500,
          }}
        >
          {msg}
        </Typography>
      ))}
    </Paper>
  );
}