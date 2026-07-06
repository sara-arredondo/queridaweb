import React from "react";

import { useState } from "react";
import { Dialog, Box } from "@mui/material";

import { getProjectGallery } from "../../services/imageServices";

export default function ProjectGallery({ project }) {
  if (!project) return null;

  const gallery = getProjectGallery(project.slug);
  const [selectedImage, setSelectedImage] = useState(null);

  if (!gallery || gallery.length === 0) return null;

return (
  <>
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        mx: -1,
        mt: -1,
      }}
    >
      {gallery.map((image, index) => (
        <Box
          key={index}
          sx={{
            width: {
              xs: "100%",
              md: "50%",
            },
            p: 1,
            boxSizing: "border-box",
          }}
        >
          <Box
            component="img"
            src={image}
            alt={`${project.title} ${index + 1}`}
            draggable={false}
            onClick={() => setSelectedImage(image)}
            sx={{
              width: "100%",
              display: "block",
              objectFit: "cover",
              aspectRatio: "16 / 9",
              cursor: "pointer",
            }}
          />
        </Box>
      ))}
    </Box>

    <Dialog
      open={Boolean(selectedImage)}
      onClose={() => setSelectedImage(null)}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: "transparent",
          boxShadow: "none",
          overflow: "hidden",
        },
      }}
    >
      {selectedImage && (
        <Box
          component="img"
          src={selectedImage}
          alt="Imagen ampliada"
          sx={{
            width: "100%",
            maxHeight: "90vh",
            objectFit: "contain",
            display: "block",
          }}
        />
      )}
    </Dialog>
  </>
);
}