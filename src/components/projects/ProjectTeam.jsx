import React from "react";
import { Box, Typography } from "@mui/material";

function TeamCard({ title, value, last }) {
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        border: "1px solid rgba(0,0,0,.35)",
        borderRight: {
          xs: "1px solid rgba(0,0,0,.35)",
          md: last ? "1px solid rgba(0,0,0,.35)" : "none",
        },
      }}
    >
      {/* Encabezado */}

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
          {title}
        </Typography>
      </Box>

      {/* Contenido */}

      <Box
        sx={{
          minHeight: 110,
          px: 3,
          py: 4,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontSize: 14,
            textAlign: "center",
            whiteSpace: "pre-line",
            lineHeight: 1.8,
          }}
        >
          {value}
        </Typography>
      </Box>
    </Box>
  );
}

export default function ProjectTeam({ project }) {
  if (!project) return null;

  const {
    screenplay,
    direction,
    production,
  } = project.team ?? {};

  const formatPeople = (people) => {
    if (!people) return "—";

    if (Array.isArray(people)) {
        return people.length ? people.join("\n") : "—";
    }

    return people;
    };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: {
          xs: "column",
          md: "row",
        },
      }}
    >
      <TeamCard
        title="Guion"
        value={formatPeople(screenplay)}
        />

        <TeamCard
        title="Dirección"
        value={formatPeople(direction)}
        />

        <TeamCard
        title="Producción"
        value={formatPeople(production)}
        last
        />
    </Box>
  );
}