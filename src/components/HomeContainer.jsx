import React from "react";
import { Box } from "@mui/material";
import HeroTypewriterController from "./HeroTypewriterController";

export default function HomeContainer() {
  return (
    <Box
      component="main"
      sx={{
        flex: 1,
        minWidth: 0,
        height: "100vh",
        overflow: "clip",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        bgcolor: "#F7F3E8",
        color: "#1c1b1b",
        fontFamily: `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`,
      }}
    >
      <HeroTypewriterController />
    </Box>
  );
}