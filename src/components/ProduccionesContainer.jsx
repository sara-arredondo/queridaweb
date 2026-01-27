import * as React from "react";

import { Box, Button, useTheme, useMediaQuery } from "@mui/material";
import { useProduccionesFilter } from "../hooks/useProduccionesFilter";
import { useStackedCardsMotion } from "../hooks/useStackedCardsMotion";
import { useOutletContext } from "react-router-dom";

import Filter from "../components/Filter";
import CardBase from "../components/CardBase";
import ToggleMenuButton from "../components/ToggleMenuButton";


export default function ProduccionesContainer({ items = [] }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // 🔑 Estado del menú general (viene del Layout)
  const { isMenuOpen } = useOutletContext() ?? {};

  const isStacked = !isMobile;

  // -----------------------------
  // FILTROS (estado mobile)
  // -----------------------------
  const [openFilters, setOpenFilters] = React.useState(false);

  // Si cambia a desktop, cerramos filtros mobile
  React.useEffect(() => {
    if (!isMobile) setOpenFilters(false);
  }, [isMobile]);

  // Si se abre el menú general, cerramos filtros
  React.useEffect(() => {
    if (isMenuOpen) setOpenFilters(false);
  }, [isMenuOpen]);

  // -----------------------------
  // LÓGICA DE FILTROS
  // -----------------------------
  const {
    filters,
    activeFilter,
    setActiveFilter,
    filteredItems,
  } = useProduccionesFilter(items);

  // -----------------------------
  // CONSTANTES CARDS
  // -----------------------------
  const CARD_W = 500;
  const OVERLAP = 0.8;

  // -----------------------------
  // ESTADOS UI
  // -----------------------------
  const scrollerRef = React.useRef(null);
  const [hovered, setHovered] = React.useState(null);

  // -----------------------------
  // STACK / MOTION
  // -----------------------------
  const { shift, getZIndex, getTransform } =
    useStackedCardsMotion({
      length: filteredItems.length,
      hovered,
      cardWidth: CARD_W,
      overlap: OVERLAP,
    });

  // Reset hover + scroll + cerrar filtros al cambiar filtro
  React.useEffect(() => {
    setHovered(null);
    scrollerRef.current?.scrollTo({ left: 0 });
    setOpenFilters(false);
  }, [activeFilter]);

  // -----------------------------
  // SCROLL INERCIAL
  // -----------------------------
  React.useEffect(() => {

    if (isMobile) return; 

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

    const onLeave = () => (targetVel = 0);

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
  }, [isMobile]);

  // -----------------------------
  // RENDER
  // -----------------------------
  return (
    <Box
      component="section"
      sx={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#F7F3E8",
        overflow: isMobile ? "visible" : "hidden",
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      {/* FILTROS */}
      {isMobile ? (
        <>
          {/* Toggle de filtros — SOLO si el menú general está cerrado */}
          {!isMenuOpen && (
            <Box
              sx={{
                position: "fixed",
                top: 16,
                right: 16,
                zIndex: (t) => t.zIndex.modal + 300,
              }}
            >
              <ToggleMenuButton
                open={openFilters}
                onToggle={() =>
                  setOpenFilters((v) => !v)
                }
                variant="filter"
              />
            </Box>
          )}

          {/* Overlay filtros mobile */}
          {openFilters && !isMenuOpen && (
            <Box
              sx={{
                position: "fixed",
                inset: 0,
                zIndex: (t) => t.zIndex.modal + 200,
                bgcolor: "#F7F3E8",
                pt: 10,
                pr: 4,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                gap: 3,
              }}
              onClick={(e) =>
                e.target === e.currentTarget &&
                setOpenFilters(false)
              }
            >
              {filters.map((f) => {
                const active =
                  f.value === activeFilter ||
                  (activeFilter === "ALL" &&
                    f.value === "ALL");

                return (
                  <Box
                    key={f.value}
                    onClick={() =>
                      setActiveFilter(f.value)
                    }
                    sx={{
                      cursor: "pointer",
                      fontFamily:
                        '"Courier Prime", monospace',
                      fontSize: 28,
                      fontWeight: active ? 700 : 400,
                      color: active
                        ? "#9fe897"
                        : "#1c1b1b",
                    }}
                  >
                    {active
                      ? `(${f.label})`
                      : f.label}
                  </Box>
                );
              })}
            </Box>
          )}
        </>
      ) : (
        /* Desktop: filtros visibles */
        <Filter
          filters={filters}
          activeFilter={activeFilter}
          onChange={setActiveFilter}
        />
      )}

      {/* =============================
          ÁREA DE CARDS
         ============================= */}
      <Box
        sx={{
          flex: "1 1 auto",
          display: "flex",
          alignItems: isMobile ? "stretch" : "center",
          justifyContent: isMobile ? "flex-start" : "center",
          overflow: "visible",
        }}
      >
        {/* SCROLLER */}
        <Box
          component="ul"
          ref={isStacked ? scrollerRef : null}
          onMouseLeave={() => setHovered(null)}
          sx={{
            listStyle: "none",
            m: 0,
            paddingTop: isMobile ? 10 : 0,
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "stretch" : "center",
            overflow: isMobile ? "visible" : "auto",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": {
              display: "none",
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

                flex: isMobile ? "1 1 auto" : `0 0 ${CARD_W}px`,
                width: isMobile ? "100%" : CARD_W,

                maxWidth: isMobile ? 420 : "none",
                marginInline: isMobile ? "auto" : 0,

                marginLeft: isMobile
                  ? 0
                  : idx === 0
                  ? 0
                  : `-${shift}px`,

                marginBottom: isMobile ? 4 : 0,

                zIndex: isMobile ? "auto" : getZIndex(idx),
              }}
            >
              <Box
                sx={{
                  willChange: isMobile ? "auto" : "transform",
                  transition:
                    "transform 320ms cubic-bezier(.2,.9,.15,1)",
                  transform: isMobile ? "none" : getTransform(idx),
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
