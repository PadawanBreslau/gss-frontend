import { Box, Typography, Link } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";


const Breadcrumb = ({ parent, parentUrl, name }) => {
  const baseCrumbSx = {
    fontSize: "typography.fontSize",
    color: "primary.dark",
    fontWeight: 500,
    textTransform: "uppercase",
    textDecoration: "none",
  };

  return (
    <Box sx={{ mb: 2, ml: 1, display: "flex", flexWrap: "wrap", gap: 0.5 }}>
      <Link
       component={RouterLink}
        to="/info"
        sx={(theme) => ({
          ...baseCrumbSx,
          [theme.breakpoints.down("md")]: {
            fontSize: ".7rem",
          },
        })}
      >
        Baza Wiedzy /
      </Link>
      {parent && (
        <Link
          component={RouterLink}
          to={parentUrl}
          sx={(theme) => ({
            ...baseCrumbSx,
            [theme.breakpoints.down("md")]: {
              fontSize: ".7rem",
            },
          })}
        >
          {" "}
          {parent} /
        </Link>
      )}
      <Typography
        component="span"
        sx={(theme) => ({
          ...baseCrumbSx,
            [theme.breakpoints.down("md")]: {
              fontSize: ".7rem",
            },
        })}
      >
        {" "}
        {name}
      </Typography>
    </Box>
  );
};

export default Breadcrumb;
