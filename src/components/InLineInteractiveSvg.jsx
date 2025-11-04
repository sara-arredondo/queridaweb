// src/components/InLineInteractiveSvg.jsx
import * as React from "react";
import { Box } from "@mui/material";

export default function InlineInteractiveSvg({
  word,
  Svg,                 // si usas svgr
  src,                 // si usas ruta (sin svgr)
  onClick,
  sxWord = {},
  sxWrapper = {},
  svgProps = {},       // { width, height } opcional, se ignoran si medimos
}) {
  const wordRef = React.useRef(null);
  const [size, setSize] = React.useState({ w: 0, h: 0 });

  React.useLayoutEffect(() => {
    if (!wordRef.current) return;

    const el = wordRef.current;
    const update = () => {
      const r = el.getBoundingClientRect();
      // ancho/alto exactos de la palabra en píxeles
      setSize({ w: r.width, h: r.height });
    };

    update();

    // re-medimos en cambios de layout y resize
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <Box
      component="span"
      sx={{
        position: "relative",
        display: "inline-block",
        lineHeight: 1.2,
        // al hover/focus: oculta palabra y muestra botón
        "&:hover .iisv-word, &:focus-within .iisv-word": { opacity: 0 },
        "&:hover .iisv-btn,  &:focus-within .iisv-btn": { opacity: 1 },
        ...sxWrapper,
      }}
    >
      {/* Palabra original (la medimos) */}
      <Box
        ref={wordRef}
        className="iisv-word"
        component="span"
        sx={{
          transition: "opacity 140ms ease",
          // evita que el contenedor cambie de tamaño al ocultar
          visibility: size.w && size.h ? "visible" : "visible",
          ...sxWord,
        }}
      >
        {word}
      </Box>

      {/* Botón superpuesto EXACTAMENTE encima de la palabra */}
      <Box
        className="iisv-btn"
        component="button"
        type="button"
        onClick={onClick}
        sx={{
          position: "absolute",
          left: 0,
          top: 0,
          width: size.w || 0,
          height: size.h || "1em",
          opacity: 0,
          transition: "opacity 140ms ease",
          cursor: "pointer",
          background: "transparent",
          border: 0,
          padding: 0,
          outline: "none",
          zIndex: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          // para accesibilidad teclado
          "&:focus-visible": { outline: "2px solid #ff3b3b", outlineOffset: 3 },
        }}
      >
        {Svg ? (
          <Svg
            // el svg ocupa exactamente el área de la palabra
            style={{ width: "100%", height: "100%" }}
            {...svgProps}
          />
        ) : src ? (
          <img
            src={src}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
            {...svgProps}
          />
        ) : null}
      </Box>
    </Box>
  );
}