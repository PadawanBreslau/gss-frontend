import React, { Component } from "react";
import {
  TurnRight,
  Landscape,
  Castle,
  HighlightOff,
  QueryStats,
  GpsFixed,
} from "@mui/icons-material";
import { Link, Box, Typography, Button, List } from "@mui/material";
import InternalListItem from "./InternalListItem";
import photo from "../images/homepage2.jpg";
import Map from "../images/przebieg.png";

class HomePage extends Component {
  render() {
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
      <Box className="home">
        <Box
          className="about"
          sx={{
            mb: 2,
            backgroundColor: "primary.lighter",
            p: 2,
          }}
        >
          <Typography variant="h2">
            Strona wirtualnego szlaku przez Sudety
          </Typography>
          <Box
            className="gssmap"
            component="img"
            src={photo}
            sx={{
              width: "100%",
              maxWidth: "1050px",
              height: "auto",
              display: "block",
              mx: "auto",
            }}
          />
        </Box>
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
              GPX trasy: start w Czerniawie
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

        <Box>
          <List sx={{ width: "100%", bgcolor: "secondary.lighter" }}>
            <InternalListItem
              icon={<QueryStats />}
              primaryText="Statystyki"
              secondaryText="516km długości, 20,000 metrów podejść, większość najważniejszych szczytów polskich Sudetów"
            />
            <InternalListItem
              icon={<TurnRight />}
              primaryText="Trasa"
              secondaryText="Przebiega w ponad 99% przebiegu po istniejących szlakach turystycznych"
            />
            <InternalListItem
              icon={<Landscape />}
              primaryText="Szczyty"
              secondaryText="Śnieżka, Śnieżnik, Szczeliniec, Jagodna, Wielka Sowa, Włodzicka Góra, Waligóra, Skalnik, Sokoliki, Borówkowa, Smrek, Smrk i wiele, wiele innych"
            />
            <InternalListItem
              icon={<Castle />}
              primaryText="Widoki"
              secondaryText="Pełno widowiskowych miejsc na trasie zarówno dla pasjonatów dziczy, jak i fanów zabytków"
            />
            <InternalListItem
              icon={<HighlightOff />}
              primaryText="Nawierzchnia"
              secondaryText="Asfalty i trasy po równym na trasie zostały ograniczone do minimum. Życie jest za krótkie by po takich chodzić :)"
            />
            <InternalListItem
              icon={<GpsFixed />}
              primaryText="Trackery GPS"
              secondaryText="Chętnym do przejścia całej trasy oferujemy nieodpłatnie trackery GPS"
            />
          </List>
        </Box>
        <Typography variant="h2">Przebieg trasy</Typography>
        <Box
          className="gssmap"
          component="img"
          src={Map}
          sx={{
            width: "100%",
            maxWidth: "1050px",
            height: "auto",
            display: "block",
            mx: "auto",
          }}
        />
      </Box>
    );
  }
}

export default HomePage;
