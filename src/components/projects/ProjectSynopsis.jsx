import React from "react";
import { Box, Typography } from "@mui/material";

export default function ProjectSynopsis({ project }) {
  if (!project) return null;

  const { synopsis } = project;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: {
          xs: "column",
          md: "row",
        },
        width: "100%",
        border: "1px solid rgba(0,0,0,.35)",
      }}
    >
      {/* Columna izquierda */}

      <Box
        sx={{
          width: {
            xs: "100%",
            md: 320,
          },
          flexShrink: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 4,
          borderBottom: {
            xs: "1px solid rgba(0,0,0,.35)",
            md: "none",
          },
          borderRight: {
            xs: "none",
            md: "1px solid rgba(0,0,0,.35)",
          },
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontWeight: 700,
            fontSize: 16,
            textAlign: "center",
          }}
        >
          Sinopsis
        </Typography>
      </Box>

      {/* Columna derecha */}

      <Box
        sx={{
          flex: 1,
          p: 4,
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontSize: 14,
            lineHeight: 1.7,
            whiteSpace: "pre-line",
          }}
        >
          {synopsis ?? "—"}
        </Typography>
      </Box>
    </Box>
  );
}