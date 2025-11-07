import * as React from "react";
import { Box, Typography, ThemeProvider, ScopedCssBaseline } from "@mui/material";
// (quitado import { NAV_WIDTH } ... porque no se usa)
import ManifiestoGsapController from "../components/ManifiestoGsapController.jsx";
import { theme } from "../styles/theme";

// Assets
import Ojo from "../assets/ojo.svg";
import Rayon from "../assets/rayon.svg";
import Corazon from "../assets/corazon.svg";

/* ---------- helpers UI (presentación) ---------- */

function Page({ children }) {
  return (
    <Box
      component="section"
      sx={{
        flex: "0 0 100%",       // cada “página” ocupa el ancho del main
        width: "100%",
        height: "100%",
        scrollSnapAlign: "start",
        scrollSnapStop: "always",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: 2, md: 6 },
        boxSizing: "border-box",
      }}
    >
      {children}
    </Box>
  );
}

// Imagen que “cruza” el borde entre páginas
function SplitImageHalf({ src, alt, side = "right", width = 420, y = "50%" }) {
  const half = width / 2;
  const isRight = side === "right";
  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      sx={{
        position: "absolute",
        top: y,
        transform: "translateY(-50%)",
        width: `${width}px`,
        ...(isRight ? { right: `-${half}px` } : { left: `-${half}px` }),
        pointerEvents: "none",
        userSelect: "none",
      }}
    />
  );
}

function NavButton({ dir = "next", onClick }) {
  const isNext = dir === "next";
  return (
    <Box
      role="button"
      tabIndex={0}
      aria-label={isNext ? "Siguiente" : "Anterior"}
      onClick={onClick}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick?.()}
      sx={{
        width: 40,
        height: 40,
        borderRadius: "999px",
        border: "1px solid rgba(0,0,0,.35)",
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
        bgcolor: "rgba(255,255,255,.5)",
        backdropFilter: "blur(4px)",
        "&:hover": { bgcolor: "rgba(255,255,255,.8)" },
        userSelect: "none",
      }}
    >
      <Box
        sx={{
          width: 14,
          height: 14,
          borderTop: "2px solid #1c1b1b",
          borderRight: "2px solid #1c1b1b",
          transform: isNext ? "rotate(45deg)" : "rotate(-135deg)",
          ml: isNext ? 0 : "2px",
          mr: isNext ? "2px" : 0,
        }}
      />
    </Box>
  );
}

/* ---------- VISTA (montada por el router) ---------- */

export default function Manifiesto() {
  const MONO = `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`;

  // PÁGINA 1 — corazón + poema completo (primer bloque)
  const page1 = (
    <Box
      key="p1"
      sx={{ position: "relative", width: "100%", height: "100%", display: "grid", placeItems: "center" }}
    >
      {/* Corazón (no partido) a la izquierda */}
      <Box
        component="img"
        src={Corazon}
        alt="Corazón"
        sx={{
          position: "absolute",
          left: { xs: "6%", md: "10%" },
          top: "50%",
          transform: "translateY(-50%)",
          height: { xs: "38vh", md: "48vh" },
          maxWidth: "40vw",
          objectFit: "contain",
          pointerEvents: "none",
          userSelect: "none",
        }}
      />

      {/* Poema página 1 */}
      <Box sx={{ maxWidth: 850, textAlign: "left", lineHeight: 1.5 }}>
        <Typography component="pre" sx={{ m: 0, fontSize: { xs: 20, md: 22 }, whiteSpace: "pre-wrap" }}>
          {`          
            Querer es un verbo con dobleces.
            No tan liso,
                    no tan plano
                        como suena.
            Cuando el cielo está nublado
                              hay quien dice:
                    «Quiere llover»,
            aunque no tenga el menor sentido,
                    porque solo las locas
                        quieren correr bajo la lluvia.
            Quiere la que desea,
                    la que tiene la voluntad de lograr algo
                    y la que quiere pasivamente desde lejos.
            La que pretende:
                        quiere.
            La que procura:
                        quiere.
            La que oculta: 
                        quiere.
            `}
        </Typography>
      </Box>
    </Box>
  );

  // PÁGINA 2 — continuación + ojo izquierda + rayón derecha
  const page2 = (
    <Box
      key="p2"
      sx={{ position: "relative", width: "100%", height: "100%", display: "grid", placeItems: "center" }}
    >
      <Box sx={{ maxWidth: 780, textAlign: "left", lineHeight: 1.5 }}>
        <Typography component="pre" sx={{ m: 0, fontSize: { xs: 22, md: 24 }, whiteSpace: "pre-wrap" }}>
{`          La que provoca quiere un golpe ajeno. 
          La que pasa por una pena de amor quiere llorar,
          pero no quiere eso, por supuesto.
          Nada es querido por la austera. 
          Todo, por la ambiciosa.
          La mujer amable: 
                        ¡tan querida!  
          Pero también  
              la del comentario mal intencionado:
                        ¡tan querida!
`}
        </Typography>
      </Box>

      {/* Ojo entrando por la izquierda */}
      <SplitImageHalf src={Ojo} alt="Ojo (entra por la izquierda)" side="left" width={850} />
      {/* Rayón saliendo a la derecha */}
      <SplitImageHalf src={Rayon} alt="Rayón (sale a la derecha)" side="right" width={500} />
    </Box>
  );

  // PÁGINA 3 — placeholder Three.js
  const page3 = (
    <Box
      key="p3"
      sx={{ position: "relative", width: "100%", height: "100%", display: "grid", placeItems: "center" }}
    >
      <Box
        sx={{
          width: { xs: "88%", md: "72%" },
          height: { xs: "72%", md: "72%" },
          bgcolor: "rgba(0,0,0,.06)",
          border: "1px solid rgba(0,0,0,.08)",
          display: "grid",
          placeItems: "center",
        }}
      >
        <Typography sx={{ fontSize: { xs: 14, md: 18 }, opacity: 0.8, textAlign: "center" }}>
          Aquí irá el círculo de palabras interactivo (Three.js).
        </Typography>
      </Box>
    </Box>
  );

  // PÁGINA 4 — cierre del poema
  const page4 = (
    <Box
      key="p4"
      sx={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "grid",
        placeItems: "center",
      }}
    >
      <Box
        sx={{
          maxWidth: 640,
          width: "min(90%, 640px)",
          textAlign: "left",
          mx: "auto",
        }}
      >
        <Typography component="pre" sx={{ m: 0, fontSize: { xs: 22, md: 24 }, whiteSpace: "pre-wrap" }}>
{`Es querida la puta
y la novia
y la esposa
y la monja
y la madre
y la hija.
Y la tristeza
y la alegría.
Es querida la casi amada
y la que es amada intensamente.
Querida: somos.
Pero nos reconocemos encartadas en esa posición.`}
        </Typography>
      </Box>
    </Box>
  );

  const pages = [page1, page2, page3, page4];

  return (
   <ThemeProvider theme={theme}>
      <ScopedCssBaseline enableColorScheme>
        {/* Ajusta factor/friction si quieres más/menos inercia */}
        <ManifiestoGsapController pageCount={pages.length} factor={1.35} friction={0.93} dur={0.42}>
          {({ scrollerRef, index, next, prev, pageCount }) => (
            <>
              {/* Capa que scrollea horizontalmente */}
              <Box
                ref={scrollerRef}
                sx={{
                  position: "relative",
                  width: "100%",
                  height: "100dvh",
                  bgcolor: "#F7F3E8",
                  color: "#1c1b1b",
                  overflowX: "auto",
                  overflowY: "hidden",
                  overscrollBehaviorX: "contain",
                  overscrollBehaviorY: "none",
                  scrollbarWidth: "none",
                  "&::-webkit-scrollbar": { display: "none" },
                  // MUY IMPORTANTE: que el snap lo controle el controlador de inercia
                  scrollSnapType: "none",
                }}
              >
                {/* Pista horizontal */}
                <Box
                  sx={{
                    height: "100%",
                    width: "max-content",
                    display: "flex",
                    alignItems: "stretch",
                  }}
                >
                  {pages.map((node, i) => (
                    <Page key={i}>{node}</Page>
                  ))}
                </Box>
              </Box>

              {/* HUD fijo: numeración + botones */}
              <Box
                sx={{
                  position: "fixed",
                  inset: 0,
                  pointerEvents: "none",
                  zIndex: (t) => t.zIndex.modal + 300,
                }}
              >
                {/* Numeración */}
                <Box
                  sx={{
                    position: "absolute",
                    top: { xs: 8, md: 12 },
                    right: { xs: 10, md: 14 },
                    fontSize: { xs: 12, md: 14 },
                    letterSpacing: "0.08em",
                    opacity: 0.85,
                    userSelect: "none",
                    pointerEvents: "none",
                  }}
                >
                  {`${index + 1}/${pageCount}`}
                </Box>

                {/* Flechas (solo desktop) */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: { xs: 10, md: 14 },
                    right: { xs: 10, md: 14 },
                    display: { xs: "none", md: "flex" },
                    gap: 1,
                    pointerEvents: "auto",
                  }}
                >
                  <NavButton dir="prev" onClick={prev} />
                  <NavButton dir="next" onClick={next} />
                </Box>
              </Box>
            </>
          )}
        </ManifiestoGsapController>
      </ScopedCssBaseline>
    </ThemeProvider>
  );
}