import * as React from "react";
import { Box, Button } from "@mui/material";
import CardBase from "../components/CardBase";
import { useProduccionesFilter } from "../hooks/useProduccionesFilter";
import { useStackedCardsMotion } from "../hooks/useStackedCardsMotion";

export default function ProduccionesContainer({ items = [] }) {
  // -----------------------------
  // FILTROS
  // -----------------------------
  const {
    filters,
    activeFilter,
    setActiveFilter,
    filteredItems,
  } = useProduccionesFilter(items);

  // -----------------------------
  // CONSTANTES DE LAYOUT
  // -----------------------------
  const CARD_W = 600;
  const CARD_H = 800;
  const OVERLAP = 0.8;

  // -----------------------------
  // ESTADOS DE INTERACCIÓN
  // -----------------------------
  const scrollerRef = React.useRef(null);
  const [hovered, setHovered] = React.useState(null);

  // -----------------------------
  // ANIMACIÓN / STACK
  // -----------------------------
  const { shift, getZIndex, getTransform } = useStackedCardsMotion({
    length: filteredItems.length,
    hovered,
    cardWidth: CARD_W,
    overlap: OVERLAP,
  });

  // Reset hover + scroll cuando cambia el filtro
  React.useEffect(() => {
    setHovered(null);
    if (scrollerRef.current) {
      scrollerRef.current.scrollLeft = 0;
    }
  }, [activeFilter]);

  // -----------------------------
  // SCROLL INERCIAL + DRAG
  // (se queda aquí porque depende del DOM)
  // -----------------------------
  React.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    el.scrollLeft = 0;

    let raf = 0,
      lastT = 0;
    let vel = 0,
      targetVel = 0;
    const MAX_SPEED = 1800,
      EASE = 0.15,
      DEAD = 0.08;

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const n = (e.clientX - rect.left) / rect.width;
      let d = (n - 0.5) * 2;
      if (Math.abs(d) < DEAD) d = 0;
      const s = Math.sign(d) * Math.pow(Math.abs(d), 1.2);
      targetVel = s * MAX_SPEED;
      if (!raf) {
        lastT = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onLeave = () => {
      targetVel = 0;
    };

    function tick(t) {
      const dt = (t - lastT) / 1000 || 0;
      lastT = t;
      vel += (targetVel - vel) * EASE;
      if (Math.abs(vel) < 1 && targetVel === 0) {
        vel = 0;
        raf = 0;
        return;
      }
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 0 && vel !== 0) {
        el.scrollLeft = clamp(el.scrollLeft + vel * dt, 0, maxScroll);
      }
      raf = requestAnimationFrame(tick);
    }

    // Drag manual
    let dragging = false,
      startX = 0,
      startLeft = 0;

    const onDown = (e) => {
      dragging = true;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.style.cursor = "grabbing";
      e.preventDefault();
    };

    const onUp = () => {
      dragging = false;
      el.style.cursor = "ew-resize";
    };

    const onDrag = (e) => {
      if (!dragging) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      el.scrollLeft = clamp(
        startLeft - (e.clientX - startX),
        0,
        maxScroll
      );
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("mousemove", onDrag);
    el.style.cursor = "ew-resize";

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mousemove", onDrag);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // -----------------------------
  // RENDER
  // -----------------------------
  return (
    <Box
      component="section"
      sx={{
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#F7F3E8",
        color: "#1c1b1b",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      {/* FILTROS */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
          px: { xs: 2, md: 4 },
          py: 2,
          flexShrink: 0,
        }}
      >
          {filters.map((f) => {
            const isActive =
              f.value === activeFilter ||
              (activeFilter === "ALL" && f.value === "ALL");

            return (
              <Button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                disableRipple
                sx={{
                  textTransform: "none",
                  fontFamily: "inherit",
                  fontWeight: isActive ? 700 : 400,
                  bgcolor: "transparent",
                  color: "#1c1b1b",
                  px: 0,
                  minWidth: "auto",

                  "&:hover": {
                    color: "#9fe897",
                    fontWeight: 700,
                  }
                }}
              >
                {isActive ? `(${f.label})` : f.label}
              </Button>
            );
          })}
      </Box>

      {/* CARDS */}
      <Box
        component="ul"
        ref={scrollerRef}
        onMouseLeave={() => setHovered(null)}
        sx={{
          listStyle: "none",
          m: 0,
          px: { xs: 2, md: 4 },
          width: "100%",
          flex: "1 1 auto",
          display: "flex",
          alignItems: "center",
          overflowX: "auto",
          overflowY: "hidden",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },

          "@media (max-width: 900px)": {
            display: "grid",
            gridTemplateColumns: "1fr",
            overflowX: "hidden",
          },
        }}
      >
        {filteredItems.map((p, idx) => (
          <Box
            key={p.id ?? idx}
            component="li"
            onMouseEnter={() => setHovered(idx)}
            sx={{
              position: "relative",
              flex: `0 0 ${CARD_W}px`,
              width: `${CARD_W}px`,
              minWidth: `${CARD_W}px`,
              height: `${CARD_H}px`,
              marginLeft: idx === 0 ? 0 : `-${shift}px`,
              zIndex: getZIndex(idx),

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
                transform: getTransform(idx),
              },
            }}
          >
            <Box className="cardVisual">
              <CardBase {...p} />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}