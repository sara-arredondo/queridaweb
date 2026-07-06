import React from "react";
import { Box, Typography } from "@mui/material";

import { getProjectPoster } from "../../services/imageServices";

export default function ProjectPoster({ project }) {
  if (!project) return null;

  const poster = getProjectPoster(project.slug);

  // Si no existe el póster, no mostramos la sección
  if (!poster) return null;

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
      {/* Etiqueta */}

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
          }}
        >
          Poster
        </Typography>
      </Box>

      {/* Imagen */}

      <Box
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 4,
        }}
      >
        <Box
          component="img"
          src={poster}
          alt={`${project.title} Poster`}
          draggable={false}
          sx={{
            width: {
              xs: 220,
              md: 280,
            },
            maxWidth: "100%",
            height: "auto",
            display: "block",
          }}
        />
      </Box>
    </Box>
  );
}