import * as React from "react";
import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import gsap from "gsap";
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

// Imagen recortada (SOLO DESKTOP)
const SplitImageHalf = ({
  src,
  alt,
  side = "right",
  width = 820,
  y = "50%",
  splitPct = 0.3,
  zIndex = 2,
}) => {
  const s = Math.max(0, Math.min(1, splitPct));
  const isRight = side === "right";

  const offsetPx = isRight
    ? `-${(1 - s) * width}px`
    : `-${s * width}px`;

  const clipPath = isRight
    ? `inset(0 ${(1 - s) * 100}% 0 0)`
    : `inset(0 0 0 ${s * 100}%)`;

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

const Poem = ({ text, maxW = 560, fontSize = { xs: 12, sm: 14, md: 16 } }) => (
  <Typography
    component="pre"
    sx={{
      m: 0,
      whiteSpace: "pre-wrap",
      fontFamily: '"Courier Prime", ui-monospace, Menlo, Consolas, monospace',
      fontSize,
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
  page3NodeMobile = null,
  sizes = {},
}) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const mobileText = poems.p5;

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

  // Animación de entrada del texto estático (mobile)
  const poemRef = React.useRef(null);
  React.useEffect(() => {
    if (!(isMobile && mobileText) || !poemRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        poemRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 1.1, ease: "power2.out", delay: 0.15 }
      );
    });

    return () => ctx.revert();
  }, [isMobile, mobileText]);

  if (isMobile && mobileText) {

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: bg,
        color: fg,
        py: 6,
        // Alineado con el padding-left del rail del menú (NavBar: pl: 2)
        pl: 3,
      }}
    >

      {/* TEXTO CONTINUO MOBILE (con animación de entrada) */}
      <Box ref={poemRef} sx={{ opacity: 0 }}>
        <Poem
          text={mobileText}
          maxW={720}
          fontSize={{ xs: 14, sm: 16, md: 16 }}
        />
      </Box>

      {/* ANIMACIÓN FINAL (GSAP-driven, funciona con el dedo vía Pointer Events) */}
      {(page3NodeMobile || page3Node) && (
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: "55vh",
            overflow: "hidden",
            touchAction: "none",
            my: 4,
          }}
        >
          {page3NodeMobile || page3Node}
        </Box>
      )}

    </Box>
  );
}

  return (
    <>
      {/* Numeración */}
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

      {/* Scroller */}
      <Box
        ref={isMobile ? null : scrollerRef}
        sx={{
          height: "100vh",
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          overflowX: "hidden",
          overflowY: isMobile ? "auto" : "hidden",
        }}
      >
        {/* ================= PAGE 1 ================= */}
        <PageBox bg={bg} fg={fg}>
          {!isMobile && (
            <SplitImageHalf
              src={assets.ojo}
              alt="Ojo mitad derecha"
              side="right"
              width={splitWidth}
              splitPct={0.3}
              y="56%"
            />
          )}

          <Gutter px={gutterX}>
            <Box
              sx={{
                width: "100%",
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: { xs: 3, md: "5vw" },
                alignItems: "center",
              }}
            >
              {isMobile && (
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Box
                    component="img"
                    src={assets.ojo}
                    alt="Ojo completo"
                    sx={{
                      width: "85%",
                      maxWidth: 420,
                      objectFit: "contain",
                    }}
                  />
                </Box>
              )}

              <Box sx={{ display: "flex", justifyContent: "center" }}>
                <Box
                  component="img"
                  src={assets.corazon}
                  alt="Corazón"
                  draggable={false}
                  sx={{
                    width: { xs: 180, sm: 240, md: 240, lg: 400 },
                    maxHeight: { xs: "62vh", md: "70vh" },
                    objectFit: "contain",
                  }}
                />
              </Box>

              <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
                <Poem text={poems.p1} />
              </Box>
            </Box>
          </Gutter>
        </PageBox>

        {/* ================= PAGE 2 ================= */}
        <PageBox bg={bg} fg={fg}>
          {!isMobile && (
            <SplitImageHalf
              src={assets.ojo}
              alt="Ojo mitad izquierda"
              side="left"
              width={splitWidth}
              y="56%"
            />
          )}

          <Gutter px={gutterX}>
            <Poem text={poems.p2} maxW={720} />
          </Gutter>
        </PageBox>

        {/* ================= PAGE 3 ================= */}
        <PageBox bg={bg} fg={fg}>
          <Gutter px={gutterX}>
            <Poem text={poems.p4} maxW={700} />
          </Gutter>
        </PageBox>

        {/* ================= PAGE 4 ================= */}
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