import * as React from "react";
import { Box } from "@mui/material";
import CardBase from "../components/CardBase";

export default function ProduccionesContainer({ items = [] }) {
  const total = items.length;

  // Tamaño base del CardBase
  const CARD_W = 600;
  const CARD_H = 800;
  const OVERLAP = 0.8;                         // 80% de solape fijo
  const SHIFT = Math.round(CARD_W * OVERLAP);  // px “metidos” de cada card

  const scrollerRef = React.useRef(null);
  const [hovered, setHovered] = React.useState(null); // índice de la card activa (hover) o null

  // Pan por cursor + drag. Arranca mostrando la 1ª completa.
  React.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    el.scrollLeft = 0; // primera card visible de entrada

    let raf = 0;
    let lastT = 0;
    let vel = 0;            // px/s
    let targetVel = 0;      // px/s
    const MAX_SPEED = 1800; // velocidad en los extremos
    const EASE = 0.15;      // suavizado
    const DEAD = 0.08;      // zona muerta (8%) alrededor del centro

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const n = x / rect.width;        // 0..1
      let d = (n - 0.5) * 2;           // -1..1 (centro=0)
      if (Math.abs(d) < DEAD) d = 0;   // zona muerta
      const s = Math.sign(d) * Math.pow(Math.abs(d), 1.2);
      targetVel = s * MAX_SPEED;
      start();
    };
    const onEnter = (e) => { onMove(e); start(); };
    const onLeave = () => { targetVel = 0; };

    function tick(t) {
      const dt = (t - lastT) / 1000 || 0;
      lastT = t;

      vel += (targetVel - vel) * EASE;

      if (Math.abs(vel) < 1 && targetVel === 0) {
        vel = 0; raf = 0; return;
      }

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 0 && vel !== 0) {
        el.scrollLeft = clamp(el.scrollLeft + vel * dt, 0, maxScroll);
      }
      raf = requestAnimationFrame(tick);
    }
    function start() {
      if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(tick); }
    }

    // Drag para quien intente arrastrar
    let dragging = false, startX = 0, startLeft = 0;
    const onDown = (e) => {
      dragging = true; startX = e.clientX; startLeft = el.scrollLeft;
      el.style.cursor = "grabbing"; e.preventDefault();
    };
    const onUp = () => { dragging = false; el.style.cursor = "ew-resize"; };
    const onDrag = (e) => {
      if (!dragging) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      el.scrollLeft = clamp(startLeft - (e.clientX - startX), 0, maxScroll);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("mousemove", onDrag);

    el.style.cursor = "ew-resize";

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mousemove", onDrag);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Box
      component="section"
      sx={{
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        bgcolor: "#F7F3E8",
        color: "#1c1b1b",
        userSelect: "none",
      }}
    >
      <Box
        component="ul"
        ref={scrollerRef}
        onMouseLeave={() => setHovered(null)} // al salir del carril, resetea
        sx={{
          listStyle: "none",
          m: 0,
          pt: { xs: 4, md: 6 },
          pb: { xs: 10, md: 12 },
          px: { xs: 2, md: 4 },
          width: "100%",
          display: "flex",
          alignItems: "center",
          overflowX: "auto",
          overflowY: "hidden",
          gap: 0,

          // Ocultar scrollbar (opcional)
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          "&::-webkit-scrollbar": { display: "none" },

          "@media (max-width: 900px)": {
            display: "grid",
            gridAutoFlow: "row",
            gridAutoRows: "auto",
            gridTemplateColumns: "1fr",
            overflowX: "hidden",
          },
        }}
      >
        {items.map((p, idx) => {
          const zTop = hovered === idx ? total + 100 : total - idx;

          // Lógica de movimiento:
          const transform =
            hovered == null
              ? "translate3d(0,0,0)"
              : idx < hovered
              ? `translate3d(-${SHIFT}px, 0, 0)`   // anteriores se mueven a la IZQ
              : idx === hovered
              ? "translate3d(0, 0, 0)"            // activa quieta
              : "translate3d(12px, 0, 0)";        // siguientes empuje leve

          return (
            <Box
              key={p.id ?? idx}
              component="li"
              onMouseEnter={() => setHovered(idx)}
              sx={{
                position: "relative",

                // 🔒 TAMAÑO FIJO: no se encoge ni crece
                flex: `0 0 ${CARD_W}px`,          // <- NO shrink, NO grow, base = ancho fijo
                width: `${CARD_W}px`,
                minWidth: `${CARD_W}px`,
                height: `${CARD_H}px`,

                // APILADO hacia la derecha con solape fijo
                marginLeft: idx === 0 ? 0 : `-${SHIFT}px`,

                zIndex: zTop,
                transform: "translateZ(0)",

                // En mobile (grid), no solapar
                "@media (max-width: 900px)": {
                  marginLeft: 0,
                  width: "100%",
                  minWidth: "auto",
                  height: "auto",
                },

                "& .cardVisual": {
                  position: "absolute",
                  inset: 0,
                  willChange: "transform",
                  transition: "transform 320ms cubic-bezier(.2,.9,.15,1)",
                  transform,
                },
              }}
            >
              {/* Hover pad: mantiene el hover estable durante el movimiento */}
              <Box
                className="hoverPad"
                sx={{
                  position: "absolute",
                  left: "-24px",
                  right: "-24px",
                  top: "-12px",
                  bottom: "-12px",
                  pointerEvents: "auto",
                }}
              />

              <Box className="cardVisual">
                <CardBase
                  name={p.name}
                  img_portada={p.img_portada}
                  year={p.year ?? p.anio}
                  tipo={p.tipo}
                  categoria={p.categoria}
                  director={p.director}
                  etiquetas={p.etiquetas ?? p.tags ?? []}
                  alt={p.alt}
                />
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}