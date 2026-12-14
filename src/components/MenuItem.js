import { Link as RouterLink } from "react-router-dom";
import { Button, Typography } from "@mui/material";

const MenuItem = ({ url, label }) => {
  return (
    <Button
      variant="contained"
      component={RouterLink}
      to={url}
      sx={{
        mr: { xs: 2, md: 1 },
        mb: { xs: 0.5, md: 0 },
        p: 0.75,
        minWidth: "fit-content",
        textTransform: "none",
      }}
    >
      <Typography variant="h5" color="primary.lighter">
        {label}
      </Typography>
    </Button>
  );
};

export default MenuItem;