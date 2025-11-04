import React from "react";
import { Box, Typography } from "@mui/material";
import { keyframes } from "@emotion/react";

const blink = keyframes`
  0%,49% { opacity: 1; }
  50%,100% { opacity: 0; }
`;

/**
 * Presentacional puro (sin lógica).
 * Props:
 * - scene: string (texto fijo arriba)
 * - titleFull: string (título completo para reservar ancho)
 * - titleTyped: string (progreso del tipeo del título)
 * - linesTyped: [l0, l1, l2] (progreso del tipeo de cada línea)
 * - cursorAt: "title" | "line0" | "line1" | "line2" | null
 * - indentPx: número de píxeles de sangría para las 3 líneas (default 200)
 * - outerRef: ref que se ancla al <section> (lo usa el controller p/ IntersectionObserver)
 */
export default function Hero({
  scene = "Ext. Oficina – Día",
  titleFull = "Es querida",
  titleTyped = "",
  linesTyped = ["", "", ""],
  cursorAt = "title",
  indentPx = 200,
  outerRef = null,
}) {
  const mono = `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`;

  return (
    <Box
      ref={outerRef}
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
        border: "none",
        boxShadow: "0 0 0 1px rgba(0,0,0,.03) inset",
        bgcolor: "transparent",
        p: 0,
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
        {/* Escena (FONTEADA) */}
        <Typography
          component="p"
          sx={{
            m: 0,
            fontFamily: mono,
            fontSize: { xs: 14, md: 16 },
            letterSpacing: "0.08em",
            opacity: 0.75,
          }}
        >
          {scene}
        </Typography>

        {/* Título (FONTEADO) */}
        <Box
          sx={{
            position: "relative",
            minWidth: `${titleFull.length}ch`,
            whiteSpace: "nowrap",
            lineHeight: 1.05,
            fontWeight: 700,
            letterSpacing: "0.01em",
            fontSize: { xs: 34, sm: 44, md: 56, lg: 72 },
            fontFamily: mono,
          }}
        >
          <Box component="span">{titleTyped}</Box>
          <Box component="span" sx={{ visibility: "hidden" }}>
            {titleFull.slice(titleTyped.length)}
          </Box>
          {cursorAt === "title" && (
            <Box
              sx={{
                position: "absolute",
                left: `${titleTyped.length}ch`,
                top: 0,
                width: "ch",
                display: "inline-block",
                animation: `${blink} 1s steps(1) infinite`,
                userSelect: "none",
                fontFamily: mono,
              }}
            >
              _
            </Box>
          )}
        </Box>

        {/* Líneas (FONTEADAS) */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: `${indentPx}px 1fr`,
            rowGap: { xs: 0.75, md: 1 },
          }}
        >
          {["line0", "line1", "line2"].map((key, i) => (
            <Typography
              key={key}
              component="span"
              sx={{
                gridColumn: "2",
                display: "block",
                whiteSpace: i === 1 ? "nowrap" : "normal",
                lineHeight: 1.2,
                fontWeight: 700,
                letterSpacing: "0.01em",
                fontSize: { xs: 36, sm: 36, md: 44, lg: 44 },
                position: "relative",
                fontFamily: mono,
              }}
            >
              {linesTyped[i] || ""}
              {cursorAt === key && (
                <Box
                  sx={{
                    position: "absolute",
                    left: `${(linesTyped[i] || "").length}ch`,
                    top: 0,
                    width: "ch",
                    display: "inline-block",
                    animation: `${blink} 1s steps(1) infinite`,
                    userSelect: "none",
                    fontFamily: mono,
                  }}
                >
                  _
                </Box>
              )}
            </Typography>
          ))}
        </Box>
      </Box>
    </Box>
  );
}