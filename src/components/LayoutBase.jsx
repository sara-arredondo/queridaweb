import * as React from "react";
import { Box, CssBaseline, useTheme, useMediaQuery } from "@mui/material";
import NavBarContainer from "./NavBarContainer";
import { NAV_WIDTH } from "./NavBar";
import { Outlet } from "react-router-dom";

export default function LayoutBase({ menuItems }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [menuOpen, setMenuOpen] = React.useState(false);
  const [filterOpen, setFilterOpen] = React.useState(false);

  const handleToggleMenu = () => setMenuOpen(v => !v);
  const handleCloseMenu = () => setMenuOpen(false);

  const handleToggleFilter = () => setFilterOpen(v => !v);
  const handleCloseFilter = () => setFilterOpen(false);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        bgcolor: "#F7F3E8",
      }}
    >
      <CssBaseline />

      {/* NAVBAR */}
      <Box
        sx={{
          width: isMobile ? 0 : `${NAV_WIDTH}px`,
          flex: isMobile ? "0 0 0" : "0 0 auto",

          position: isMobile ? "fixed" : "sticky",
          top: 0,
          left: 0,
          height: "100vh",

          zIndex: (theme) => theme.zIndex.drawer + 2,
          bgcolor: isMobile ? "transparent" : "inherit",
        }}
      >
        <NavBarContainer
          isOpen={menuOpen}
          onToggle={handleToggleMenu}
          onClose={handleCloseMenu}
          menuItems={menuItems}
          logoPath="/"
          logoAlt="Logo"
        />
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
        <Outlet context={{ isMenuOpen: menuOpen }}/>
      </Box>
    </Box>
  );
}