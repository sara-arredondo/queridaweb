import * as React from "react";
import { Box } from "@mui/material";
import CardBase from "../components/CardBase";

export default function ProduccionesContainer({ items = [] }) {
  const total = items.length;

  // Tamaño fijo de cada card (coincide con el SVG de CardBase)
  const CARD_W = 600;
  const CARD_H = 800;

  // Porcentaje de solape fijo (0.8 = 80% “metida”)
  const OVERLAP = 0.8;
  const SHIFT = Math.round(CARD_W * OVERLAP);

  const scrollerRef = React.useRef(null);
  const [hovered, setHovered] = React.useState(null);

  // Paneo por cursor + drag (inercial)
  React.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    el.scrollLeft = 0;

    let raf = 0, lastT = 0;
    let vel = 0, targetVel = 0;
    const MAX_SPEED = 1800, EASE = 0.15, DEAD = 0.08;

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const n = (e.clientX - rect.left) / rect.width; // 0..1
      let d = (n - 0.5) * 2; // -1..1
      if (Math.abs(d) < DEAD) d = 0;
      const s = Math.sign(d) * Math.pow(Math.abs(d), 1.2);
      targetVel = s * MAX_SPEED;
      if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(tick); }
    };
    const onEnter = (e) => onMove(e);
    const onLeave = () => { targetVel = 0; };

    function tick(t) {
      const dt = (t - lastT) / 1000 || 0;
      lastT = t;
      vel += (targetVel - vel) * EASE;
      if (Math.abs(vel) < 1 && targetVel === 0) { vel = 0; raf = 0; return; }
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 0 && vel !== 0) el.scrollLeft = clamp(el.scrollLeft + vel * dt, 0, maxScroll);
      raf = requestAnimationFrame(tick);
    }

    // Drag manual
    let dragging = false, startX = 0, startLeft = 0;
    const onDown = (e) => { dragging = true; startX = e.clientX; startLeft = el.scrollLeft; el.style.cursor = "grabbing"; e.preventDefault(); };
    const onUp = () => { dragging = false; el.style.cursor = "ew-resize"; };
    const onDrag = (e) => { if (!dragging) return; const maxScroll = el.scrollWidth - el.clientWidth; el.scrollLeft = clamp(startLeft - (e.clientX - startX), 0, maxScroll); };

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
        height: "100dvh",            // bloquea que crezca en vertical
        display: "flex",
        alignItems: "center",
        overflow: "hidden",          // sin scroll vertical
        bgcolor: "#F7F3E8",
        color: "#1c1b1b",
        userSelect: "none",
      }}
    >
      <Box
        component="ul"
        ref={scrollerRef}
        onMouseLeave={() => setHovered(null)}
        sx={{
          listStyle: "none",
          m: 0,
          py: 0,                      // sin padding vertical
          px: { xs: 2, md: 4 },
          width: "100%",
          height: "100%",             // ocupa todo el alto del section
          display: "flex",
          alignItems: "center",
          overflowX: "auto",
          overflowY: "hidden",
          gap: 0,

          // ocultar scrollbar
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

          const transform =
            hovered == null
              ? "translate3d(0,0,0)"
              : idx < hovered
              ? `translate3d(-${SHIFT}px, 0, 0)`     // las anteriores se van a la izquierda
              : idx === hovered
              ? "translate3d(0, 0, 0)"              // la activa quieta
              : "translate3d(12px, 0, 0)";          // empuje suave a las siguientes

          return (
            <Box
              key={p.id ?? idx}
              component="li"
              onMouseEnter={() => setHovered(idx)}
              sx={{
                position: "relative",

                // tamaño fijo: no grow, no shrink
                flex: `0 0 ${CARD_W}px`,
                width: `${CARD_W}px`,
                minWidth: `${CARD_W}px`,
                height: `${CARD_H}px`,

                // apilado con solape constante
                marginLeft: idx === 0 ? 0 : `-${SHIFT}px`,

                zIndex: zTop,
                transform: "translateZ(0)",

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
              {/* Hover pad para sostener el hover mientras se mueven */}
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