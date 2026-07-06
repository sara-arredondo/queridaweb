import React from "react";
import { Box, CircularProgress } from "@mui/material";
import { useParams } from "react-router-dom";

import { useProjects } from "../context/ProjectsContext";

import ProjectHero from "../components/projects/ProjectHero";
import ProjectMetadata from "../components/projects/ProjectMetadata";
import ProjectTeam from "../components/projects/ProjectTeam";
import ProjectSynopsis from "../components/projects/ProjectSynopsis";
import ProjectAwards from "../components/projects/ProjectAwards";
import ProjectPoster from "../components/projects/ProjectPoster";
import ProjectGallery from "../components/projects/ProjectGallery";

import Loader from "../components/Loader";

export default function ProjectDetail() {

  const { slug } = useParams();

  const {
    projects,
    loading,
    error,
  } = useProjects();

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (loading) {
  return <Loader />;
}

  if (error) return <Box>Error al cargar el proyecto.</Box>;

  if (!project) return <Box>Proyecto no encontrado.</Box>;

return (
  <Box
    sx={{
      width: "100%",
      maxWidth: 1200,
      mx: "auto",
      px: {
        xs: 3,
        md: 8,
      },
      py: {
        xs: 4,
        md: 6,
      },
      display: "flex",
      flexDirection: "column",
    }}
  >
    <ProjectHero project={project} />

    <Box
      sx={{
        mt: {
          xs: 6,
          md: 6,
        },
      }}
    >
      <ProjectMetadata project={project} />
    </Box>

    <Box
      sx={{
        mt: {
          xs: 6,
          md: 8,
        },
      }}
    >
      <ProjectTeam project={project} />
    </Box>

    <Box
      sx={{
        mt: {
          xs: 3,
          md: 0,
        },
      }}
    >
      <ProjectSynopsis project={project} />
    </Box>

    <Box
      sx={{
        mt: {
          xs: 6,
          md: 0,
        },
      }}
    >
      <ProjectAwards project={project} />
    </Box>

    <Box
      sx={{
        mt: {
          xs: 6,
          md: 0,
        },
      }}
    >
      <ProjectPoster project={project} />
    </Box>

    <Box
      sx={{
        mt: {
          xs: 6,
          md: 8,
        },
      }}
    >
      <ProjectGallery project={project} />
    </Box>
  </Box>
);
}