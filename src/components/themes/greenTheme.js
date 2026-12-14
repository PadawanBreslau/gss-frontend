import { createTheme } from "@mui/material";

const softCream = "#F5F5F0";
const warmSand = "#E6D8C3";
const mutedSage = "#7F8C6A";
const darkSage = "#59634A";

const greenTheme = createTheme({
  palette: {
    primary: {
      main: mutedSage,
      mid: mutedSage,
      lighter: "#FFFFFF",
      darker: darkSage,
    },
    darker: {
      main: darkSage,
    },
    secondary: {
      darker: darkSage,
      main: warmSand,
      lighter: softCream,
    },
    teal: {
      main: mutedSage,
      lighter: softCream,
      light: warmSand,
      darker: darkSage,
    },
    background: {
      default: softCream,
      paper: "#FFFFFF",
    },
  },
  typography: {
    fontSize: 12,
    fontFamily: "Georgia",
    fontWeight: 600,
    h1: {
      marginTop: "1rem",
      marginBottom: "1rem",
      fontSize: "3.2rem",
      fontWeight: 600,
    },
    h2: {
      fontSize: "2.4rem",
      fontWeight: 600,
      marginBottom: "2rem",
    },
    h3: {
      marginTop: "1rem",
      marginBottom: "1rem",
      fontSize: "1.9rem",
      fontWeight: 600,
    },
  },
});

export default greenTheme;
