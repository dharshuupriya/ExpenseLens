import { Box, TextField, Button, Paper, Typography, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/users/login", { email, password });
      const { token, username, email: userEmail, id } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("username", username);
      localStorage.setItem("userEmail", userEmail);
      localStorage.setItem("userId", id);

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.msg || "Invalid credentials");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(180deg, #eef3f8 0%, #c6eaff 100%)",
      }}
    >
      <Paper
        elevation={10}
        sx={{
          p: 5,
          width: 400,
          borderRadius: 4,
          textAlign: "center",
          boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
          backgroundColor: "#fff",
        }}
      >
        <Typography variant="h5" gutterBottom fontWeight={700} color="primary">
          Welcome Back 👋
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <TextField
          label="Email"
          type="email"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 3, py: 1.2, fontWeight: "bold", borderRadius: 2 }}
          onClick={handleLogin}
        >
          Login
        </Button>

        <Typography sx={{ mt: 2 }} variant="body2" color="text.secondary">
          New user?{" "}
          <span
            style={{ color: "#005eff", cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Create an account
          </span>
        </Typography>
      </Paper>
    </Box>
  );
}