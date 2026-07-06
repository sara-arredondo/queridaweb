import React from "react";
import {
  Box,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";

export default function ProjectAwards({ project }) {
  if (!project) return null;

  const recognitions = project.recognitions ?? [];

  if (recognitions.length === 0) return null;

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  if (isMobile) {
    return (
      <Box
        sx={{
          width: "100%",
          border: "1px solid rgba(0,0,0,.35)",
        }}
      >
        {/* Header */}

        <Box
          sx={{
            py: 1.5,
            borderBottom: "1px solid rgba(0,0,0,.35)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: '"Courier Prime", monospace',
              fontWeight: 700,
              fontSize: 16,
            }}
          >
            Premios
          </Typography>
        </Box>

        {recognitions.map((award, index) => (
          <Box
            key={award.id}
            sx={{
              display: "flex",
              borderBottom:
                index === recognitions.length - 1
                  ? "none"
                  : "1px solid rgba(0,0,0,.35)",
            }}
          >
            {/* Año */}

            <Box
              sx={{
                width: 90,
                flexShrink: 0,
                p: 3,
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Courier Prime", monospace',
                  fontSize: 14,
                }}
              >
                {award.year}
              </Typography>
            </Box>

            {/* Premio */}

            <Box
              sx={{
                flex: 1,
                p: 3,
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Courier Prime", monospace',
                  fontSize: 14,
                  lineHeight: 1.6,
                  whiteSpace: "pre-line",
                }}
              >
                {award.title}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        width: "100%",
        border: "1px solid rgba(0,0,0,.35)",
      }}
    >
      {/* Columna izquierda */}

      <Box
        sx={{
          width: 320,
          flexShrink: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderRight: "1px solid rgba(0,0,0,.35)",
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          Premios
        </Typography>
      </Box>

      {/* Columna derecha */}

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {recognitions.map((award, index) => (
          <Box
            key={award.id}
            sx={{
              display: "flex",
              minHeight: 90,
              borderBottom:
                index === recognitions.length - 1
                  ? "none"
                  : "1px solid rgba(0,0,0,.35)",
            }}
          >
            {/* Año */}

            <Box
              sx={{
                width: 120,
                flexShrink: 0,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderRight: "1px solid rgba(0,0,0,.35)",
                p: 2,
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Courier Prime", monospace',
                  fontSize: 14,
                }}
              >
                {award.year}
              </Typography>
            </Box>

            {/* Premio */}

            <Box
              sx={{
                flex: 1,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                p: 3,
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Courier Prime", monospace',
                  fontSize: 14,
                  textAlign: "center",
                  lineHeight: 1.6,
                  whiteSpace: "pre-line",
                }}
              >
                {award.title}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}