import * as React from "react";
import { Box, CssBaseline } from "@mui/material";
import NavbarVertical, { NAV_WIDTH } from "./NavBar";
import { Outlet } from "react-router-dom";


export default function LayoutBase({ menuItems }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",           // <-- FLEX
        flexDirection: "row",
        bgcolor: "#F7F3E8",
      }}
    >
      <CssBaseline />

      {/* Columna izquierda: navbar de ancho fijo */}
      <Box
        sx={{
          width: `${NAV_WIDTH}px`,
          flex: "0 0 auto",        // no crecer, no encoger
          position: "sticky",      // se queda visible al hacer scroll
          top: 0,
          zIndex: (theme) => theme.zIndex.drawer + 2,
          alignSelf: "stretch",    // alto = contenedor
        }}
      >
        <NavbarVertical menuItems={menuItems} />
      </Box>

      {/* Columna derecha: MAIN ocupa todo el resto */}
      <Box
        component="main"
        sx={{
          flex: "1 1 auto",        // crecer y encoger
          minWidth: 0,             // <-- clave en flex para evitar overflow horizontal   
           display: "flex",            // ⬅️ CLAVE
          flexDirection: "column",    // ⬅️ CLAVE
          minHeight: 0,               // ⬅️ CLAVE
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}