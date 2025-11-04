import * as React from "react";
import { Box, CssBaseline } from "@mui/material";
import { Outlet } from "react-router-dom";
import NavbarVertical, { NAV_WIDTH } from "./NavBar";

export default function LayoutBase() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F7F3E8", color: "#1c1b1b" }}>
      <CssBaseline />
      <NavbarVertical />
      <Box component="main" sx={{ ml: `${NAV_WIDTH}px`, p: 2, minHeight: "100dvh" }}>
        <Outlet />
      </Box>
    </Box>
  );
}