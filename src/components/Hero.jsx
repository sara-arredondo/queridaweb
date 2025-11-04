import React from "react";
import { Box, Typography } from "@mui/material";
import { keyframes } from "@emotion/react";

const blink = keyframes`
  0%,49%{opacity:1} 50%,100%{opacity:0}
`;

/** showCursorAt: 'titleStart' | 'titleEnd' | 'line0' | 'line1' | 'line2' | null */
export default function Hero({
  scene = "Ext. Oficina – Día",
  titleTyped = "",
  linesTyped = ["", "", ""],
  showCursorAt = "titleStart",
  indentPx = 200,
}) {
  const Cursor = (
    <Box
      component="span"
      sx={{
        display: "inline-block",
        width: "ch",
        textAlign: "center",
        animation: `${blink} 1s steps(1) infinite`,
        userSelect: "none",
      }}
    >
      _
    </Box>
  );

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
        justifyContent: "center",
        border: "1px solid rgba(0,0,0,.08)",
        boxShadow: "0 0 0 1px rgba(0,0,0,.03) inset",
        bgcolor: "transparent",
        p: 0,
        fontFamily: `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: { xs: 1, md: 1.25 },
          maxWidth: { xs: "72ch", md: "80ch" },
          textAlign: "left",
        }}
      >
        {/* Escena: fija, sin animación */}
        <Typography
          component="p"
          sx={{ m: 0, fontSize: { xs: 14, md: 16 }, letterSpacing: "0.08em", opacity: 0.75 }}
        >
          {scene}
        </Typography>

        {/* Título */}
        <Typography
          component="h1"
          sx={{ m: 0, fontWeight: 700, letterSpacing: "0.01em", lineHeight: 1.05, fontSize: { xs: 34, sm: 44, md: 56, lg: 72 } }}
        >
          {showCursorAt === "titleStart" && Cursor}
          {titleTyped}
          {showCursorAt === "titleEnd" && Cursor}
        </Typography>

        {/* Grupo con sangría real */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: `${indentPx}px 1fr`,
            rowGap: { xs: 0.75, md: 1 },
          }}
        >
          {linesTyped.map((txt, i) => (
            <Typography
              key={i}
              component="span"
              sx={{
                gridColumn: "2",
                display: "block",
                lineHeight: 1.2,
                letterSpacing: "0.01em",
                whiteSpace: i === 1 ? "nowrap" : "normal", // la 2ª no se parte
                fontSize: { xs: 36, sm: 36, md: 44, lg: 44 },
              }}
            >
              {txt}
              {showCursorAt === `line${i}` && Cursor}
            </Typography>
          ))}
        </Box>
      </Box>
    </Box>
  );
}