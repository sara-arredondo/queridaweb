import React from "react";
import { Box, Typography } from "@mui/material";
import { keyframes } from "@emotion/react";
import { wrapInteractive } from "./wrapInteractive";

const blink = keyframes`
  0%,49% { opacity: 1; }
  50%,100% { opacity: 0; }
`;

export default function Hero({
  scene = "Ext. Oficina – Día",
  titleFull = "Es querida",
  titleTyped = "",
  linesTyped = ["", "", ""],
  cursorAt = "title",
  indentPx = 200,
  outerRef = null,
  // targets interactivos
  titleTargets = [],        // [{ key, src|Svg, onClick }]
  lineTargets = [[], [], []]// por cada línea
}) {
  const mono = `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`;

  // Altura de referencia tomada del botón de la LÍNEA 3 (NOTES)
  const [notesH, setNotesH] = React.useState(null);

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
        {/* Escena fija */}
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

        {/* Título */}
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
          {/* Parte ya tipeada con sustituciones (MANIFIESTO mantiene su tamaño) */}
          <Box component="span" sx={{ fontFamily: mono }}>
            {wrapInteractive(titleTyped, titleTargets, {
              sxWord: { fontFamily: mono },
              sxWrapper: { fontFamily: mono },
              // no pasamos lockHeight aquí → tamaño natural del botón del título
            })}
          </Box>

          {/* Resto invisible para mantener el ancho del título */}
          <Box component="span" sx={{ visibility: "hidden" }}>
            {titleFull.slice(titleTyped.length)}
          </Box>

          {/* Cursor en el título */}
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

        {/* Líneas con sangría + botones interactivos */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: `${indentPx}px 1fr`,
            rowGap: { xs: 0.75, md: 1 },
          }}
        >
          {[0, 1, 2].map((i) => (
            <Typography
              key={`line-${i}`}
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
              {wrapInteractive(
                linesTyped[i] || "",
                lineTargets[i] || [],
                // Shared props por línea:
                i === 2
                  ? {
                      // LÍNEA 3 (NOTES): medimos aquí y guardamos la altura
                      onMeasure: (sz) => {
                        if (sz?.h && sz.h !== notesH) setNotesH(sz.h);
                      },
                      sxWord: { fontFamily: mono },
                      sxWrapper: { fontFamily: mono },
                    }
                  : {
                      // LÍNEAS 1 y 2: fijamos SOLO la altura para igualar a NOTES
                      lockHeight: notesH ?? undefined,
                      sxWord: { fontFamily: mono },
                      sxWrapper: { fontFamily: mono },
                    }
              )}

              {/* Cursor en líneas */}
              {cursorAt === `line${i}` && (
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