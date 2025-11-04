import React from "react";
import { Box, Typography } from "@mui/material";

export default function Hero() {
  return (
    <Box
      component="section"
      aria-label="Hero"
      sx={{
        width: { xs: "92%", sm: "88%", md: "80%" },
        height: { xs: "auto", md: "80%" },
        maxWidth: 1200,
        boxSizing: "border-box",

        display: "flex",
        alignItems: "center",
        justifyContent: "left",

        boxShadow: "0 0 0 1px rgba(0,0,0,.03) inset",
        bgcolor: "transparent",

        /* 👉 solo padding izquierdo */
        p: 0,
        pl: { xs: 8, md: 12 },   // ajusta si quieres aún menos/más
        pr: 0,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: { xs: 0.75, md: 1 },
          maxWidth: "140ch",
          textAlign: "left",
        }}
      >

        <Typography
          component="p"
          sx={{
            m: 0,
            fontFamily: `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`,
            fontSize: { xs: 20, sm: 20, md: 24 },
            letterSpacing: "0.08em",
            opacity: 0.75,
          }}
        >
          Ext. Oficina – Día
        </Typography>

        <Typography
          component="h1"
          sx={{
            m: 0,
            fontFamily: `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`,
            fontWeight: 700,
            letterSpacing: "0.01em",
            lineHeight: 1.05,
            fontSize: { xs: 34, sm: 44, md: 56, lg: 72 },
          }}
        >
          Es querida
        </Typography>

        {["la casi amada", "y la que es amada", "intensamente"].map((t) => (
          <Typography
            key={t}
            component="span"
            sx={{
              display: "block",
              pl: "200px",
              fontFamily: `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`,
              fontWeight: 700,
              letterSpacing: "0.01em",
              lineHeight: 1.2,
              fontSize: { xs: 36, sm: 36, md: 44, lg: 44 }, // doble de antes
            }}
          >
            {t}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}