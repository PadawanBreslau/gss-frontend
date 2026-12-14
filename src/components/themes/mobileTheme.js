import { createTheme } from "@mui/material";

const softCream = "#F5F5F0";
const warmSand = "#E6D8C3";
const mutedSage = "#7F8C6A";
const darkSage = "#59634A";

const mobileTheme = createTheme({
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
    fontSize: 11,
    h1: {
      fontSize: "1.4rem",
      fontWeight: 600,
    },
    h2: {
      fontSize: "1.2rem",
      fontWeight: 600,
    },
    h3: {
      fontSize: "1rem",
      fontWeight: 600,
    },
    h4: {
      fontSize: ".85rem",
      fontWeight: 600,
    },
    h5: {
      fontSize: ".7rem",
      fontWeight: 600,
    },
    h6: {
      fontSize: ".6rem",
      fontWeight: 600,
    },
    p1: {
      fontSize: ".6rem",
    },
  },
});

export default mobileTheme;
