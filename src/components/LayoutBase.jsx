import * as React from "react";
import { Box, CssBaseline, useTheme, useMediaQuery } from "@mui/material";
import NavbarVertical, { NAV_WIDTH } from "./NavBar";
import { Outlet } from "react-router-dom";

export default function LayoutBase({ menuItems }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "row",
        bgcolor: "#F7F3E8",
      }}
    >
      <CssBaseline />

      {/* NAVBAR */}
      <Box
        sx={{
          width: isMobile ? "auto" : `${NAV_WIDTH}px`,
          flex: isMobile ? "0 0 auto" : "0 0 auto",

          position: isMobile ? "fixed" : "sticky",
          top: 0,
          left: 0,
          height: "100vh",

          zIndex: (theme) => theme.zIndex.drawer + 2,

          bgcolor: isMobile ? "transparent" : "inherit",
        }}
      >
        <NavbarVertical menuItems={menuItems} />
      </Box>

      {/* MAIN */}
      <Box
        component="main"
        sx={{
          flex: "1 1 auto",
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          width: "100%",
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}