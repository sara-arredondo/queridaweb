import * as React from "react";
import { Box } from "@mui/material";
import CardBase from "../components/CardBase";

export default function ProduccionesContainer({ items = [] }) {
  return (
    <Box
      component="section"
      sx={{
        bgcolor: "#F7F3E8",
        color: "#1c1b1b",
        minHeight: "100dvh",          // ocupa toda la ventana
        display: "flex",              // nos permite centrar verticalmente
        alignItems: "center",         // centrar vertical cuando hay espacio
      }}
    >
      <Box
        component="ul"
        sx={{
          m: 0,
          px: { xs: 2, sm: 3, md: 4 },
          width: "100%",
          listStyle: "none",
          display: "grid",
          gap: { xs: 2, md: 3 },
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          py: { xs: 4, md: 6 },       // respiración vertical; no pega al borde al reducir viewport
        }}
      >
        {items.map((p) => (
          <Box component="li" key={p.id} sx={{ listStyle: "none" }}>
            <CardBase
              name={p.name}
              img_portada={p.img_portada}
              year={p.year ?? p.anio}
              tipo={p.tipo}
              etiquetas={p.etiquetas ?? p.tags ?? []}
              alt={p.alt}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
}