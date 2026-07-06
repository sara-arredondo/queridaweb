import React from "react";
import { Box } from "@mui/material";

import { getProjectCover } from "../../services/imageServices";

export default function ProjectHero({ project }) {
  if (!project) return null;

  const { title, slug } = project;

  const cover = getProjectCover(slug);

  return (
    <Box
      sx={{
        width: "100%",
      }}
    >
      <Box
        sx={{
          width: "100%",
          height: {
            xs: 220,
            md: 520,
          },
          bgcolor: "#DDD6C7",
          overflow: "hidden",
        }}
      >
        {cover && (
          <Box
            component="img"
            src={cover}
            alt={title}
            draggable={false}
            loading="eager"
            sx={{
              width: "100%",
              height: "100%",
              display: "block",
              objectFit: "cover",
            }}
          />
        )}
      </Box>
    </Box>
  );
}