import React from "react";
import { Box, Typography } from "@mui/material";

export default function ProjectMetadata({ project }) {
  if (!project) return null;

  const {
    title,
    releaseYear,
    type,
    status,
    genre,
    country,
    duration,
  } = project;

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        mt: 4,
      }}
    >
      {/* ================= HEADER ================= */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          mb: 4,
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontWeight: 700,
            fontSize: {
              xs: 34,
              md: 48,
            },
            lineHeight: 1,
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          {releaseYear}
        </Typography>
      </Box>

      {/* ================= METADATA ================= */}

      {/* Formato */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          py: 1.5,
          borderTop: "1px solid rgba(0,0,0,.18)",
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontSize: 14,
          }}
        >
          Formato
        </Typography>

        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          {type ?? "—"}
        </Typography>
      </Box>

      {/* Estado */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          py: 1.5,
          borderTop: "1px solid rgba(0,0,0,.18)",
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontSize: 14,
          }}
        >
          Estado
        </Typography>

        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          {status ?? "—"}
        </Typography>
      </Box>

      {/* Género */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          py: 1.5,
          borderTop: "1px solid rgba(0,0,0,.18)",
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontSize: 14,
          }}
        >
          Género
        </Typography>

        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          
            {genre ?? "—"}      
        </Typography>
      </Box>

      {/* País */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          py: 1.5,
          borderTop: "1px solid rgba(0,0,0,.18)",
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontSize: 14,
          }}
        >
          País
        </Typography>

        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          {country ?? "—"}
        </Typography>
      </Box>

      {/* Duración */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          py: 1.5,
          borderTop: "1px solid rgba(0,0,0,.18)",
          borderBottom: "1px solid rgba(0,0,0,.18)",
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontSize: 14,
          }}
        >
          Duración
        </Typography>

        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          {duration ?? "—"}
        </Typography>
      </Box>
    </Box>
  );
}