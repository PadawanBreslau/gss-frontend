import React, { Component } from "react";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";
import Logo from "./Logo";

class Header extends Component {
  render() {
    const marginTop = this.props.isMobile ? 1 : 3;
    return (
      <Box
        className="header"
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          flexWrap: this.props.isMobile ? "wrap" : "nowrap",
          pt: 1,
        }}
      >
        <Link to="/">
          <Logo isMobile={this.props.isMobile}/>
        </Link>
        <Box
          className="menu"
          sx={(theme) =>({
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            mt: marginTop,
            ml: 2,
            rowGap: { xs: 1.5, md: 0.75 },
            [theme.breakpoints.down("md")]: { ml: 0, mt: 1, width: "100%" },
          })}
        >
          {this.props.children}
        </Box>
      </Box>
    );
  }
}

export default Header;
