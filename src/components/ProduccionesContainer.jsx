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
  // CONSTANTES
  // -----------------------------
  const CARD_W = 500;
  const OVERLAP = 0.8;

  // -----------------------------
  // ESTADOS
  // -----------------------------
  const scrollerRef = React.useRef(null);
  const [hovered, setHovered] = React.useState(null);

  // -----------------------------
  // STACK / MOTION
  // -----------------------------
  const { shift, getZIndex, getTransform } = useStackedCardsMotion({
    length: filteredItems.length,
    hovered,
    cardWidth: CARD_W,
    overlap: OVERLAP,
  });

  // Reset hover + scroll
  React.useEffect(() => {
    setHovered(null);
    scrollerRef.current?.scrollTo({ left: 0 });
  }, [activeFilter]);

  // -----------------------------
  // SCROLL INERCIAL
  // -----------------------------
  React.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let raf = 0;
    let lastT = 0;
    let vel = 0;
    let targetVel = 0;

    const MAX_SPEED = 1600;
    const EASE = 0.15;
    const DEAD = 0.08;

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const n = (e.clientX - rect.left) / rect.width;
      let d = (n - 0.5) * 2;
      if (Math.abs(d) < DEAD) d = 0;
      targetVel = Math.sign(d) * Math.pow(Math.abs(d), 1.2) * MAX_SPEED;
      if (!raf) {
        lastT = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onLeave = () => (targetVel = 0);

    function tick(t) {
      const dt = (t - lastT) / 1000 || 0;
      lastT = t;
      vel += (targetVel - vel) * EASE;
      if (Math.abs(vel) < 1 && targetVel === 0) {
        raf = 0;
        return;
      }
      const maxScroll = el.scrollWidth - el.clientWidth;
      el.scrollLeft = clamp(el.scrollLeft + vel * dt, 0, maxScroll);
      raf = requestAnimationFrame(tick);
    }

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    el.style.cursor = "ew-resize";

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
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
        overflow: "hidden",
      }}
    >
      {/* FILTROS */}
      <Box
        sx={{
          flexShrink: 0,
          display: "flex",
          justifyContent: "center",
          gap: 2,
          px: 2,
          py: 2,
        }}
      >
        {filters.map((f) => {
          const active =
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
                fontWeight: active ? 700 : 400,
                color: "#1c1b1b",
                "&:hover": {
                  color: "#9fe897",
                  fontWeight: 700,
                  backgroundColor: "transparent", 
                },
              }}
            >
              {active ? `(${f.label})` : f.label}
            </Button>
          );
        })}
      </Box>

      {/* =============================
          ÁREA DE CARDS (CENTRADA)
         ============================= */}
      <Box
        sx={{
          flex: "1 1 auto",
          display: "flex",
          alignItems: "center",     // ✅ vertical
          justifyContent: "center", // ✅ horizontal
          overflow: "visible",      // 🔑 no ocultar
        }}
      >
        {/* SCROLLER */}
        <Box
          component="ul"
          ref={scrollerRef}
          onMouseLeave={() => setHovered(null)}
          sx={{
            listStyle: "none",
            m: 0,
            p: 0,

            display: "flex",
            flexDirection: "row",
            alignItems: "center",

            overflowX: "auto",
            overflowY: "visible",

            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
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
                width: CARD_W,

                marginLeft: idx === 0 ? 0 : `-${shift}px`,
                zIndex: getZIndex(idx),
              }}
            >
              <Box
                sx={{
                  willChange: "transform",
                  transition:
                    "transform 320ms cubic-bezier(.2,.9,.15,1)",
                  transform: getTransform(idx),
                }}
              >
                <CardBase {...p} />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
