import * as React from "react";
import { Box, Typography } from "@mui/material";
import { useManifiestoGsap } from "../components/ManifiestoGsapController";

/** ---------- helpers UI ---------- */
const PageBox = ({ bg, fg, children }) => (
  <Box
    component="section"
    sx={{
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
    }}
  >
    {children}
  </Box>
);

const Gutter = ({ px, children }) => (
  <Box
    sx={{
      width: "100%",
      height: "100%",
      boxSizing: "border-box",
      px,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {children}
  </Box>
);

// Media imagen pegada al borde y recortada (para el OJO)
const SplitImageHalf = ({
  src,
  alt,
  side = "right", // "right" = anclado al borde derecho de la página (para P1)
  width = 820,
  y = "50%",
  splitPct = 0.3,  // ← posición del corte desde la IZQUIERDA (0–1)
  innerGutter = 24,
  zIndex = 2,
}) => {
  const s = Math.max(0, Math.min(1, splitPct)); // clamp
  const isRight = side === "right";

  // Posiciona para que el punto de corte quede EXACTO en el borde de la página
  // - En P1 (right), el borde derecho toca el punto "1 - s" desde la derecha
  // - En P2 (left), el borde izquierdo toca el punto "s" desde la izquierda
  const offsetPx = isRight ? `-${(1 - s) * width}px` : `-${s * width}px`;

  // Recorta lo que queda fuera del corte
  const clipPath = isRight
    ? `inset(0 ${(1 - s) * 100}% 0 0)` // P1 conserva la parte izquierda (0..s)
    : `inset(0 0 0 ${s * 100}%)`;      // P2 conserva la parte derecha (s..1)

  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      draggable={false}
      sx={{
        position: "absolute",
        top: y,
        transform: "translateY(-50%)",
        width,
        ...(isRight ? { right: offsetPx } : { left: offsetPx }),
        clipPath,
        userSelect: "none",
        pointerEvents: "none",
        zIndex,
      }}
    />
  );
};

const Poem = ({ text, maxW = 560 }) => (
  <Typography
    component="pre"
    sx={{
      m: 0,
      whiteSpace: "pre-wrap",
      fontFamily: '"Courier Prime", ui-monospace, Menlo, Consolas, monospace',
      fontSize: { xs: 12, sm: 14, md: 16 },
      lineHeight: 1.6,
      textAlign: "left",
      maxWidth: maxW,
    }}
  >
    {text}
  </Typography>
);

/** ---------- container principal ---------- */
export default function ManifiestoContainer({
  controller,
  themeColors = {},
  poems = {},
  assets = {},
  page3Node = null,
  sizes = {},
}) {
  const {
    pageCount = 4,
    factor = 1.1,
    friction = 0.9,
    dur = 0.3,
    snap = true,
    snapThreshold = 0.5,
    wheelPaging = true,
    wheelCooldownMs = 320,
  } = controller || {};

  const { bg = "#F7F3E8", fg = "#1c1b1b" } = themeColors || {};
  const { splitWidth = 820, gutterX = { xs: 2, md: 6 } } = sizes || {};

  const { scrollerRef, index } = useManifiestoGsap({
    pageCount,
    factor,
    friction,
    dur,
    snap,
    snapThreshold,
    wheelPaging,
    wheelCooldownMs,
  });

  return (
    <>
      {/* Numeración fija */}
      <Box
        sx={{
          position: "fixed",
          top: 16,
          right: 16,
          zIndex: 50,
          fontFamily: '"Courier Prime", ui-monospace, monospace',
          fontSize: 14,
          letterSpacing: 1,
          opacity: 0.8,
          pointerEvents: "none",
        }}
      >
        {index + 1}/{pageCount}
      </Box>

      {/* Scroller horizontal controlado por GSAP */}
      <Box
        ref={scrollerRef}
        sx={{
          height: "100vh",
          display: "flex",
          flexDirection: "row",
          overflow: "hidden",
        }}
      >
        {/* ============================== PAGE 1 ============================== */}
        <PageBox bg={bg} fg={fg}>
          {/* mitad derecha del OJO */}
          <SplitImageHalf
            src={assets.ojo}
            alt="Ojo (mitad p1)"
            side="right"
            width={splitWidth}
            splitPct={0.30}    
            innerGutter={24} 
            y="56%"
          />

          <Gutter px={gutterX}>
            <Box
              sx={{
                width: "100%",
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                alignItems: "center",
                gap: { xs: 3, md: "5vw" },
              }}
            >
              {/* Corazón completo */}
              <Box sx={{ display: "flex", justifyContent: "center" }}>
                <Box
                  component="img"
                  src={assets.corazon}
                  alt="Corazón"
                  draggable={false}
                  sx={{
                    width: { xs: 180, sm: 240, md: 240, lg: 400 },
                    maxHeight: { xs: "62vh", md: "70vh", lg: "80vh" },

                    objectFit: "contain",
                    userSelect: "none",
                  }}
                />
              </Box>

              {/* Poema p1 */}
              <Box
                sx={{ 
                  display: "flex",
                  justifyContent: "flex-start",
                  justifySelf: "start",
                  ml:{ md: "-2vw" }
                }}>

                <Poem text={poems.p1} />
              </Box>
            </Box>
          </Gutter>
        </PageBox>

        {/* ============================== PAGE 2 ============================== */}
        <PageBox bg={bg} fg={fg}>
          {/* mitad izquierda del OJO */}
          <SplitImageHalf
            src={assets.ojo}
            alt="Ojo (mitad p2)"
            side="left"
            width={splitWidth}
            y="56%"
          />

          <Gutter px={gutterX}>
            <Poem text={poems.p2} maxW={720} />
          </Gutter>
        </PageBox>

        {/* ============================== PAGE 3 ============================== */}

        <PageBox bg={bg} fg={fg}>
          <Gutter px={gutterX}>
            <Poem text={poems.p4} maxW={700} />
          </Gutter>
        </PageBox>

        {/* ============================== PAGE 4 ============================== */}

        <PageBox bg={bg} fg={fg}>
          <Gutter px={gutterX}>
            <Box
              sx={{
                width: { xs: "78vmin", md: "62vmin" },
                height: { xs: "78vmin", md: "62vmin" },
                mx: "auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 2,
                overflow: "hidden",
               
              }}
            >
              {page3Node}
            </Box>
          </Gutter>
        </PageBox>
      </Box>
    </>
  );
}