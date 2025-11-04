import React from "react";
import { Box } from "@mui/material";
import Hero from "./Hero";

export default function HomeContainer() {
  return (
    <Box
      component="main"
      sx={{
        /* Ocupa todo el espacio disponible del layout (columna derecha) */
        flex: 1,
        minWidth: 0,          // evita overflow horizontal en layouts flex
        height: "100vh",      // alto exacto de la ventana
        overflow: "clip",     // sin scroll vertical ni horizontal

        /* Centrado del contenido */
        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        /* Estilo base */
        boxSizing: "border-box",
        bgcolor: "#F7F3E8",
        color: "#1c1b1b",
        fontFamily: `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`,
      }}
    >
      <Hero />
    </Box>
  );
}