import React from "react";
import { Box, Typography, Button, Link } from "@mui/material";

const GSSRoute = () => {
  const actionButtonSx = {
    mr: 1,
    mb: 1,
    flex: { xs: "1 1 100%", sm: "0 1 auto" },
    textTransform: "none",
  };

  const actionLinkSx = {
    textDecoration: "none",
    color: "primary.lighter",
  };

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", mb: 2 }}>
      <Button variant="contained" sx={actionButtonSx}>
        <Link
          href="/gss20-full-official-2023.gpx"
          target="_blank"
          rel="noreferrer"
          download
          sx={actionLinkSx}
        >
          <Typography variant="h5" color="primary.lighter">
            GPX trasy: Start w Bardzie
          </Typography>
        </Link>
      </Button>

      <Button variant="contained" sx={actionButtonSx}>
        <Link
          href="/gss20-full-official-2023-reverse.gpx"
          target="_blank"
          rel="noreferrer"
          download
          sx={actionLinkSx}
        >
          <Typography variant="h5" color="primary.lighter">
            GPX trasy: start w Czerniawie
          </Typography>
        </Link>
      </Button>

      <Button variant="contained" sx={actionButtonSx}>
        <Link
          href="https://poltrax.live/gss2"
          target="_blank"
          rel="noreferrer"
          sx={actionLinkSx}
        >
          <Typography variant="h5" color="primary.lighter">
            Interaktywna mapa trasy
          </Typography>
        </Link>
      </Button>
    </Box>
  );
};

export default GSSRoute;
