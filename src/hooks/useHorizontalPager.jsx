import * as React from "react";

/** Easing cubic (easeOut) para el deslizamiento suave */
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * useHorizontalPager
 * - Convierte la rueda vertical en desplazamiento horizontal con inercia/easing.
 * - Expone el índice de “página” (0..N-1) y helpers next/prev.
 *
 * @param {React.RefObject<HTMLElement>} ref  contenedor scrolleable horizontal
 * @param {number} pageCount                  cantidad de páginas
 * @param {{dur?:number, factor?:number}} opts  dur(ms) y sensibilidad factor
 */
export function useHorizontalPager(ref, pageCount = 1, opts = {}) {
  const { dur = 380, factor = 1.15 } = opts;
  const [index, setIndex] = React.useState(0);

  // motor de inercia
  const state = React.useRef({
    anim: 0,
    startX: 0,
    targetX: 0,
    startTime: 0,
  });

  const step = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const s = state.current;

    const now = performance.now();
    const t = Math.min(1, (now - s.startTime) / dur);
    const k = easeOutCubic(t);
    el.scrollLeft = s.startX + (s.targetX - s.startX) * k;

    if (t < 1) s.anim = requestAnimationFrame(step);
    else s.anim = 0;
  }, [ref, dur]);

  // rueda vertical → horizontal con easing
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onWheel = (e) => {
      if (e.shiftKey) return; // accesibilidad
      const hasOverflow = el.scrollWidth > el.clientWidth;
      if (!hasOverflow) return;

      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        const s = state.current;
        const nextTarget = el.scrollLeft + e.deltaY * factor;

        if (s.anim) cancelAnimationFrame(s.anim);
        s.startX = el.scrollLeft;
        s.targetX = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, nextTarget));
        s.startTime = performance.now();
        s.anim = requestAnimationFrame(step);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      if (state.current.anim) cancelAnimationFrame(state.current.anim);
    };
  }, [ref, factor, step]);

  // índice actual (aprox. a la página más cercana)
  React.useEffect(() => {
    const el = ref.current;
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
    onScroll();
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rAF);
    };
  }, [ref, pageCount]);

  const goBy = React.useCallback(
    (delta) => {
      const el = ref.current;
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
    [ref, step]
  );

  return {
    index,
    next: () => goBy(+1),
    prev: () => goBy(-1),
  };
}