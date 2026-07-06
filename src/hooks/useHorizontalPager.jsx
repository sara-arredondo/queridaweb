// src/hooks/useHorizontalPager.jsx
import * as React from "react";

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export function useHorizontalPager(ref, pageCount = 1, opts = {}) {
  const { dur = 380, factor = 1.15 } = opts;
  const [index, setIndex] = React.useState(0);
  const [el, setEl] = React.useState(null);

  // 1) Captura el elemento real justo después del montaje
  React.useEffect(() => {
    setEl(ref.current || null);
  }, []); // <- sin ref.current en deps (no es reactivo)

  // Animador
  const state = React.useRef({
    anim: 0,
    startX: 0,
    targetX: 0,
    startTime: 0,
  });

  const step = React.useCallback(() => {
    if (!el) return;
    const s = state.current;
    const now = performance.now();
    const t = Math.min(1, (now - s.startTime) / dur);
    const k = easeOutCubic(t);
    el.scrollLeft = s.startX + (s.targetX - s.startX) * k;
    if (t < 1) s.anim = requestAnimationFrame(step);
    else s.anim = 0;
  }, [el, dur]);

  // 2) Rueda vertical/horizontal -> desplazar X con easing
  React.useEffect(() => {
    if (!el) return;

    const onWheel = (e) => {
      const hasOverflow = el.scrollWidth > el.clientWidth;
      if (!hasOverflow) return;

      // elegimos el desplazamiento dominante
      const dominant = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (dominant === 0) return;

      e.preventDefault(); // bloquea scroll del body
      const s = state.current;
      const nextTarget = el.scrollLeft + dominant * factor;

      if (s.anim) cancelAnimationFrame(s.anim);
      s.startX = el.scrollLeft;
      s.targetX = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, nextTarget));
      s.startTime = performance.now();
      s.anim = requestAnimationFrame(step);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      if (state.current.anim) cancelAnimationFrame(state.current.anim);
    };
  }, [el, factor, step]);

  // 3) Actualiza índice según scroll
  React.useEffect(() => {
    if (!el) return;

    let rAF = 0;
    const onScroll = () => {
      cancelAnimationFrame(rAF);
      rAF = requestAnimationFrame(() => {
        const w = el.clientWidth || 1;
        const i = Math.round(el.scrollLeft / w);
        setIndex(Math.max(0, Math.min(pageCount - 1, i)));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // init

    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rAF);
    };
  }, [el, pageCount]);

  // 4) Teclas ← →
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") goBy(+1);
      if (e.key === "ArrowLeft") goBy(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []); // eslint-disable-line

  const goBy = React.useCallback(
    (delta) => {
      if (!el) return;
      const s = state.current;
      const pageW = el.clientWidth;

      if (s.anim) cancelAnimationFrame(s.anim);
      s.startX = el.scrollLeft;
      s.targetX = Math.max(
        0,
        Math.min(el.scrollWidth - el.clientWidth, el.scrollLeft + delta * pageW)
      );
      s.startTime = performance.now();
      s.anim = requestAnimationFrame(step);
    },
    [el, step]
  );

  return {
    index,
    next: () => goBy(+1),
    prev: () => goBy(-1),
  };
}