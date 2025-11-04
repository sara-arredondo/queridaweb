import * as React from "react";
import { Box } from "@mui/material";

/**
 * word: string que se ve en el texto
 * Svg:  componente React del SVG (p. ej. <ManifiestoSvg />)
 * onClick: callback SPA (navigate, abrir modal, etc.)
 */
export default function InlineInteractiveSvg({
  word,
  Svg,
  onClick,
  sxWord = {},
  sxWrapper = {},
  svgProps = {},        // {width, height} etc.
}) {
  return (
    <Box
      component="span"
      sx={{
        position: "relative",
        display: "inline-block",
        lineHeight: 1.2,
        "&:hover .iisv-word, &:focus-within .iisv-word": { opacity: 0 },
        "&:hover .iisv-svg,  &:focus-within .iisv-svg": {
          opacity: 1, transform: "translateY(-115%) scale(1)"
        },
      }}
    >
      {/* Palabra original */}
      <Box
        className="iisv-word"
        component="span"
        sx={{ transition: "opacity 140ms ease", ...sxWord }}
      >
        {word}
      </Box>

      {/* SVG superpuesto y clickeable (sin href) */}
      <Box
        className="iisv-svg"
        component="button"
        type="button"
        onClick={onClick}
        sx={{
          position: "absolute",
          left: "50%",
          top: 0,
          transform: "translate(-50%, -90%) scale(0.98)",
          opacity: 0,
          transition: "opacity 140ms ease, transform 160ms ease",
          cursor: "pointer",
          background: "transparent",
          border: 0,
          padding: 0,
          outline: "none",
          "&:focus-visible": { outline: "2px solid #ff3b3b", outlineOffset: 3 },
          ...sxWrapper,
        }}
      >
        {Svg ? <Svg {...svgProps} /> : null}
      </Box>
    </Box>
  );
}