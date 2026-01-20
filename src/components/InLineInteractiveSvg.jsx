import * as React from "react";
import { Box } from "@mui/material";

export default function InlineInteractiveSvg({
  word,
  Svg,
  src,
  onClick,
  sxWord = {},
  sxWrapper = {},
  svgProps = {},
  // NUEVO:
  lockHeight,              // number | undefined  ← fija SOLO la altura del botón
  onMeasure,               // (size:{w,h}) => void  ← reporta tamaño medido (lo usaremos en NOTES)
}) {
  const wordRef = React.useRef(null);
  const [size, setSize] = React.useState({ w: 0, h: 0 });

  React.useLayoutEffect(() => {
    if (!wordRef.current) return;
    const el = wordRef.current;

    const update = () => {
      const r = el.getBoundingClientRect();
      const next = { w: Math.round(r.width), h: Math.round(r.height) };
      setSize(next);
      if (onMeasure && next.w > 0 && next.h > 0) onMeasure(next);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [onMeasure]);

  // Altura efectiva del botón (solo height). El ancho queda auto según el SVG/IMG.
  const H = lockHeight ?? size.h ?? "1em";

  return (
    <Box
      component="span"
      sx={{
        position: "relative",
        display: "inline-block",
        backgroundColor: "transparent",
        lineHeight: 1.2,
        "&:hover .iisv-word, &:focus-within .iisv-word": { opacity: 0 },
        "&:hover .iisv-btn,  &:focus-within .iisv-btn": { opacity: 1 },
        ...sxWrapper,
      }}
    >
      {/* palabra medida */}
      <Box
        ref={wordRef}
        className="iisv-word"
        component="span"
        sx={{ transition: "opacity 140ms ease", ...sxWord }}
      >
        {word}
      </Box>

      {/* botón EXACTAMENTE encima de la palabra.
          height fija; width auto para no deformar */}
      <Box
        className="iisv-btn"
        component="button"
        type="button"
        onClick={onClick}
        sx={{
          position: "absolute",
          left: 0,
          top: 0,
          height: H,
          width: "auto",               // ← no fijamos ancho
          opacity: 0,
          transition: "opacity 140ms ease",
          cursor: "pointer",
          background: "transparent",
          border: 0,
          p: 0,
          outline: "none",
          zIndex: 2,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          "&:focus-visible": { outline: "2px solid #ff3b3b", outlineOffset: 3 },
        }}
      >
        {Svg ? (
          <Svg style={{ height: "100%", width: "auto" }} {...svgProps} />
        ) : src ? (
          <img
            src={src}
            alt=""
            style={{ height: "100%", width: "auto", objectFit: "contain" }}
            {...svgProps}
          />
        ) : null}
      </Box>
    </Box>
  );
}