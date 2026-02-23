import { Card, CardContent, Typography, Stack, Box } from "@mui/material";
import { MonetizationOn } from "@mui/icons-material";

export default function ExpenseCard({ expense }) {
  return (
    <Card
      sx={{
        minWidth: 200,
        m: 1.5,
        p: 1,
        borderRadius: 3,
        background: "linear-gradient(135deg, #ffffff, #e8f0fe)",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        transition: "transform 0.2s ease",
        "&:hover": { transform: "translateY(-5px)", boxShadow: "0 6px 14px rgba(0,0,0,0.15)" },
      }}
    >
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="h6" color="primary" fontWeight={700}>
              ₹{expense.amount}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {expense.category}
            </Typography>
          </Box>
          <MonetizationOn sx={{ color: "secondary.main", fontSize: 36 }} />
        </Stack>
        <Typography variant="caption" color="text.secondary">
          {new Date(expense.date).toLocaleDateString()}
        </Typography>
      </CardContent>
    </Card>
  );
}