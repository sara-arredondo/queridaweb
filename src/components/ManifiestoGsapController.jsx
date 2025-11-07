import * as React from "react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";

gsap.registerPlugin(Observer);

export default function ManifiestoGsapController({
  pageCount = 1,
  factor = 1.15,   // sensibilidad del wheel/drag
  dur = 0.38,      // easing del avance por tecla/flechas
  children,
}) {
  const scrollerRef = React.useRef(null);
  const [index, setIndex] = React.useState(0);

  // 1) Observer: convierte wheel/touch/drag en scrollLeft (sin pin, sin stacking raro)
  React.useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    // evita scroll del body (nosotros desplazamos el contenedor)
    const obs = Observer.create({
      target: scroller,
      type: "wheel,touch,pointer",
      preventDefault: true,
      onChange: (self) => {
        const dominant =
          Math.abs(self.deltaY) >= Math.abs(self.deltaX) ? self.deltaY : self.deltaX;
        if (!dominant) return;
        scroller.scrollLeft = clamp(
          scroller.scrollLeft + dominant * factor,
          0,
          scroller.scrollWidth - scroller.clientWidth
        );
      },
    });

    // cleanup
    return () => obs.kill();
  }, [factor]);

  // 2) Actualiza índice cuando el contenedor se desplaza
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

  // 3) Navegación por flechas ← →
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") goBy(+1);
      if (e.key === "ArrowLeft") goBy(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goBy = React.useCallback(
    (delta) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      const pageW = scroller.clientWidth;
      const target = clamp(
        scroller.scrollLeft + delta * pageW,
        0,
        scroller.scrollWidth - scroller.clientWidth
      );
      gsap.to(scroller, { // animación suave del “paginado”
        scrollTo: { x: target, autoKill: false },
        duration: dur,
        ease: "power2.out",
      });
    },
    [dur]
  );

  return children({
    scrollerRef,
    index,
    next: () => goBy(+1),
    prev: () => goBy(-1),
    pageCount,
  });
}

// helpers
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}