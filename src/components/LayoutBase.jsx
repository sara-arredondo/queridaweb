import * as React from "react";
import { Box, CssBaseline } from "@mui/material";
import { Outlet } from "react-router-dom";
import NavbarVertical, { NAV_WIDTH } from "./NavBar";

export default function LayoutGeneral() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F7F3E8", color: "#1c1b1b" }}>
      <CssBaseline />
      <NavbarVertical /> {/* usa sus defaults internos */}
      <Box sx={{ ml: `${NAV_WIDTH}px`, p: 2 }}>
        <Outlet />
      </Box>
    </Box>
  );
}