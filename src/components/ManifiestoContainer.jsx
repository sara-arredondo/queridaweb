import * as React from "react";
import { Box } from "@mui/material";
import { useManifiestoGsap } from "../components/ManifiestoGsapController.jsx";

export default function ManifiestoContainer({
  controller,
  themeColors = {},
}) {
  const {
    pageCount = 4,
    factor = 1.5,
    friction = 0.9,
    dur = 0.3,
    snap = true,
    snapThreshold = 0.5, 
    wheelPaging = true,
    wheelCooldownMs = 320,

  } = controller || {};

  const { bg = "#F7F3E8", fg = "#1c1b1b" } = themeColors || {};

  const { scrollerRef, index } = useManifiestoGsap({
    pageCount,
    factor,
    friction,
    dur,
    snap,
    snapThreshold,
    wheelPaging,
    wheelCooldownMs
  });

  const pageSx = {
    flex: "0 0 100%",
    width: "100%",
    height: "100vh",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    bgcolor: bg,
    color: fg,
    // sin padding de momento; lo agregamos en el paso 2 con wrappers
  };

  const labelSx = {
    fontFamily: '"Courier Prime", ui-monospace, Menlo, Consolas, monospace',
    fontSize: { xs: 18, md: 24 },
    letterSpacing: 1,
    opacity: 0.7,
  };

  return (
    <>
      {/* Numeración fija (arriba-derecha) */}
      <Box
        sx={{
          position: "fixed",
          top: 8,
          right: 12,
          zIndex: 50,
          fontFamily: '"Courier Prime", ui-monospace, monospace',
          fontSize: 12,
          letterSpacing: 1,
          opacity: 0.8,
          pointerEvents: "none",
        }}
      >
        {index + 1}/{pageCount}
      </Box>

      {/* Scroller horizontal controlado por GSAP (inercia) */}
      <Box
        ref={scrollerRef}
        sx={{
          height: "100vh",
          display: "flex",
          flexDirection: "row",
          overflow: "hidden", // el hook mueve scrollLeft
        }}
      >
        {/* PAGE 1 */}
        <Box component="section" sx={pageSx}>
          <Box sx={labelSx}>PAGE 1 — (vacía)</Box>
        </Box>

        {/* PAGE 2 */}
        <Box component="section" sx={pageSx}>
          <Box sx={labelSx}>PAGE 2 — (vacía)</Box>
        </Box>

        {/* PAGE 3 */}
        <Box component="section" sx={pageSx}>
          <Box sx={labelSx}>PAGE 3 — (vacía)</Box>
        </Box>

        {/* PAGE 4 */}
        <Box component="section" sx={pageSx}>
          <Box sx={labelSx}>PAGE 4 — (vacía)</Box>
        </Box>
      </Box>
    </>
  );
}