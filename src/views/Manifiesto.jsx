import * as React from "react";
import { Box, Typography, ThemeProvider, ScopedCssBaseline } from "@mui/material";
import { NAV_WIDTH } from "../components/NavBar";
import ManifiestoContainer from "../components/ManifiestoContainer.jsx";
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
        flex: "0 0 100%",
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
  // PÁGINA 1 — corazón + poema completo (primer bloque) + rayón saliendo a la derecha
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
      <Box sx={{ maxWidth: 780, textAlign: "left", lineHeight: 1.5 }}>
        <Typography component="pre" sx={{ m: 0, fontSize: { xs: 14, md: 18 }, whiteSpace: "pre-wrap" }}>
          {`                  Querer es un verbo con dobleces.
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

      {/* Rayón que cruza hacia la página 2 */}
    </Box>
  );

  // PÁGINA 2 — continuación + ojo entrando por la izquierda + (opcional) rayón saliendo a la derecha
  const page2 = (
    <Box
      key="p2"
      sx={{ position: "relative", width: "100%", height: "100%", display: "grid", placeItems: "center" }}
    >
      <Box sx={{ maxWidth: 780, textAlign: "left", lineHeight: 1.5 }}>
        <Typography component="pre" sx={{ m: 0, fontSize: { xs: 14, md: 18 }, whiteSpace: "pre-wrap" }}>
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
      <SplitImageHalf src={Ojo} alt="Ojo (entra por la izquierda)" side="left" width={650} />
      {/* Si quieres que el rayón siga hacia la 3, deja esta línea; si no, quítala */}
      <SplitImageHalf src={Rayon} alt="Rayón (sale a la derecha)" side="right" width={500} />
    </Box>
  );

  // PÁGINA 3 — placeholder Three.js + rayón entrando por la izquierda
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
      placeItems: "center", // centro exacto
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
      <Typography
        component="pre"
        sx={{ m: 0, fontSize: { xs: 14, md: 18 }, whiteSpace: "pre-wrap" }}
      >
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
  const totalPages = pages.length;

  // La vista monta el Container (lógica) vía render-prop
  return (
    <ThemeProvider theme={theme}>
      <ScopedCssBaseline enableColorScheme>
        <ManifiestoContainer pageCount={totalPages} options={{ dur: 380, factor: 1.15 }}>
          {({ scrollerRef, index, next, prev, pageCount }) => (
            <Box
              sx={{
                position: "relative",
                ml: `${NAV_WIDTH}px`,
                width: `calc(100vw - ${NAV_WIDTH}px)`,
                height: "100dvh",
                overflow: "hidden",
                bgcolor: "#F7F3E8",
                color: "#1c1b1b",
                fontFamily: MONO,
              }}
            >
              {/* Numeración */}
              <Box
                sx={{
                  position: "absolute",
                  top: 10,
                  right: 14,
                  fontSize: { xs: 12, md: 14 },
                  letterSpacing: "0.08em",
                  opacity: 0.85,
                  zIndex: 2,
                  userSelect: "none",
                }}
              >
                {`${index + 1}/${pageCount}`}
              </Box>

              {/* Scroller horizontal con snap */}
              <Box
                ref={scrollerRef}
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "row",

                  /* Clave para el hook */
                  overflowX: "auto",
                  overflowY: "hidden",
                  overscrollBehaviorX: "contain",   // evita que el scroll se “escape” al body

                  /* UX de arrastre/snap */
                  scrollSnapType: "x mandatory",
                  scrollBehavior: "smooth",
                  WebkitOverflowScrolling: "touch",

                  "&::-webkit-scrollbar": { height: 8 },
                  "&::-webkit-scrollbar-thumb": {
                    background: "rgba(0,0,0,.2)",
                    borderRadius: 8,
                  },
                }}
              >
                {pages.map((node, i) => (
                  <Page key={i}>{node}</Page>
                ))}
              </Box>

              {/* Flechas desktop (opcional) */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 12,
                  right: 12,
                  display: { xs: "none", md: "flex" },
                  gap: 1,
                  zIndex: 2,
                }}
              >
                <NavButton dir="prev" onClick={prev} />
                <NavButton dir="next" onClick={next} />
              </Box>
            </Box>
          )}
        </ManifiestoContainer>
      </ScopedCssBaseline>
    </ThemeProvider>
  );
}