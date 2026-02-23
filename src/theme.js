import { createTheme } from "@mui/material/styles";

const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          primary: { main: "#005eff" },
          secondary: { main: "#00c853" },
          background: { default: "#eef3f8", paper: "#fff" },
        }
      : {
          primary: { main: "#90caf9" },
          secondary: { main: "#80e27e" },
          background: { default: "#121212", paper: "#1e1e1e" },
        }),
  },
  shape: { borderRadius: 12 },
  typography: { fontFamily: "Inter, sans-serif" },
});

export default getDesignTokens;