import * as React from "react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";

gsap.registerPlugin(Observer);

/**
 * Inercia horizontal con física simple (velocidad + fricción) y snap a página.
 */
export default function ManifiestoGsapController({
  pageCount = 1,
  factor = 1.25,     // ganancia de entrada (rueda/drag)
  dur = 0.42,        // duración del snap por teclas/flechas
  friction = 0.92,   // 0.86–0.97 (↑ = más inercia)
  snap = true,       // encender/apagar snap automático al soltar
  snapThreshold = 0.35, // umbral de |vel| para activar snap
  edgeDamp = 0.35,   // amortigua la velocidad al tocar bordes
  children,
}) {
  const scrollerRef = React.useRef(null);
  const [index, setIndex] = React.useState(0);

  const velRef = React.useRef(0);
  const tickingRef = React.useRef(false);
  const rafRef = React.useRef(0);

  const stopTick = React.useCallback(() => {
    tickingRef.current = false;
    cancelAnimationFrame(rafRef.current);
  }, []);

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  const tick = React.useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) { stopTick(); return; }

    // integrar velocidad con fricción
    let v = velRef.current * friction;

    // ¿paramos e “imantamos” a la página?
    if (Math.abs(v) < snapThreshold) {
      velRef.current = 0;
      if (snap) {
        const w = scroller.clientWidth || 1;
        const targetIndex = Math.round(scroller.scrollLeft / w);
        const target = clamp(targetIndex * w, 0, scroller.scrollWidth - w);
        if (Math.abs(scroller.scrollLeft - target) > 1) {
          gsap.to(scroller, {
            scrollLeft: target,
            duration: 0.45,
            ease: "power2.out",
            onUpdate: () => {
              const i = Math.round(scroller.scrollLeft / w);
              setIndex(clamp(i, 0, pageCount - 1));
            },
            onComplete: () => {
              const i = Math.round(scroller.scrollLeft / w);
              setIndex(clamp(i, 0, pageCount - 1));
            },
          });
        }
      }
      stopTick();
      return;
    }

    velRef.current = v;

    const maxX = scroller.scrollWidth - scroller.clientWidth;
    const next = clamp(scroller.scrollLeft + v, 0, maxX);

    if (next === 0 || next === maxX) {
      velRef.current *= edgeDamp; // amortiguador en bordes
    }

    scroller.scrollLeft = next;

    // actualizar índice “barato”
    const w = scroller.clientWidth || 1;
    const i = Math.round(scroller.scrollLeft / w);
    setIndex(clamp(i, 0, pageCount - 1));

    rafRef.current = requestAnimationFrame(tick);
  }, [friction, snap, snapThreshold, pageCount, stopTick]);

  // Observer: rueda/touch/drag -> sumar velocidad e iniciar loop
  React.useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const kick = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const obs = Observer.create({
      target: scroller,
      type: "wheel,touch,pointer",
      preventDefault: true,     // capturamos el gesto
      onChange: (self) => {
        const dominant =
          Math.abs(self.deltaY) >= Math.abs(self.deltaX) ? self.deltaY : self.deltaX;
        if (!dominant) return;
        velRef.current += dominant * factor;
        kick();
      },
    });

    return () => {
      obs.kill();
      stopTick();
    };
  }, [factor, tick, stopTick]);

  // Mantener índice sincronizado en scroll/tweens
  React.useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    let rAF = 0;

    const onScroll = () => {
      cancelAnimationFrame(rAF);
      rAF = requestAnimationFrame(() => {
        const w = scroller.clientWidth || 1;
        const i = Math.round(scroller.scrollLeft / w);
        setIndex(Math.max(0, Math.min(pageCount - 1, i)));
      });
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // init

    return () => {
      scroller.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rAF);
    };
  }, [pageCount]);

  const goToIndex = React.useCallback((nextIndex) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    stopTick();
    velRef.current = 0;
    const w = scroller.clientWidth || 1;
    const clamped = clamp(nextIndex, 0, pageCount - 1);
    const target = clamped * w;
    gsap.to(scroller, {
      scrollLeft: target,       // sin ScrollToPlugin
      duration: dur,
      ease: "power2.out",
      onUpdate: () => {
        const i = Math.round(scroller.scrollLeft / w);
        setIndex(Math.max(0, Math.min(pageCount - 1, i)));
      },
      onComplete: () => setIndex(clamped),
    });
  }, [dur, pageCount, stopTick]);

  // Teclado ← →
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") goToIndex(index + 1);
      if (e.key === "ArrowLeft") goToIndex(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, goToIndex]);

  return children({
    scrollerRef,
    index,
    next: () => goToIndex(index + 1),
    prev: () => goToIndex(index - 1),
    pageCount,
  });
}