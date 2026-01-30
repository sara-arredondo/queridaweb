import * as React from "react";
import { Box } from "@mui/material";
import CardBase from "./CardBase";
import { useStackedCardsMotion } from "../hooks/useStackedCardsMotion";

const CARD_W = 500;
const OVERLAP = 0.8;

export default function ProduccionesDesktopList({ items }) {
  const scrollerRef = React.useRef(null);
  const [hovered, setHovered] = React.useState(null);

  const { shift, getZIndex, getTransform } =
    useStackedCardsMotion({
      length: items.length,
      hovered,
      cardWidth: CARD_W,
      overlap: OVERLAP,
    });

  // reset scroll + hover cuando cambian los items
  React.useEffect(() => {
    setHovered(null);
    scrollerRef.current?.scrollTo({ left: 0 });
  }, [items]);

  // -----------------------------
  // SCROLL INERCIAL (solo desktop)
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

      targetVel =
        Math.sign(d) *
        Math.pow(Math.abs(d), 1.2) *
        MAX_SPEED;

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
        raf = 0;
        return;
      }

      const maxScroll =
        el.scrollWidth - el.clientWidth;

      el.scrollLeft = clamp(
        el.scrollLeft + vel * dt,
        0,
        maxScroll
      );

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
      sx={{
        flex: "1 1 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "visible",
        minHeight: "100%", 
      }}
    >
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
          justifyContent: "center",
          overflowX: "auto",
          overflowY: "visible",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": {
            display: "none",
          },
        }}
      >
        {items.map((p, idx) => (
          <Box
            key={p.id ?? idx}
            component="li"
            onMouseEnter={() => setHovered(idx)}
            sx={{
              position: "relative",
              flex: `0 0 ${CARD_W}px`,
              width: CARD_W,
              marginLeft:
                idx === 0
                  ? 0
                  : `-${shift}px`,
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
  );
}