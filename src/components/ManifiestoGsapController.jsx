import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ManifiestoGsapController({
  pageCount = 1,
  dur = 0.38,
  children,
}) {
  const scrollerRef = React.useRef(null);
  const [index, setIndex] = React.useState(0);

  // Pin + mapea el progreso vertical a scrollLeft
  React.useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const getMax = () => Math.max(0, scroller.scrollWidth - scroller.clientWidth);

    const st = ScrollTrigger.create({
      trigger: scroller,
      start: "top top",
      end: () => "+=" + getMax(),     // distancia vertical = overflow horizontal
      scrub: 1,                       // suaviza con el scroll
      pin: true,                      // deja fija la sección
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        scroller.scrollLeft = self.progress * getMax();
      },
    });

    // refresca al cambiar tamaños
    const ro = new ResizeObserver(() => ScrollTrigger.refresh());
    ro.observe(scroller);

    return () => {
      st.kill();
      ro.disconnect();
    };
  }, []);

  // Calcula el índice actual al desplazarse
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
    onScroll();
    return () => {
      scroller.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rAF);
    };
  }, [pageCount]);

  // Navegación por flechas (paginado suave)
  const goBy = React.useCallback((delta) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const pageW = scroller.clientWidth;
    const target = Math.max(
      0,
      Math.min(scroller.scrollWidth - scroller.clientWidth, scroller.scrollLeft + delta * pageW)
    );
    gsap.to(scroller, { scrollLeft: target, duration: dur, ease: "power2.out" });
  }, [dur]);

  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") goBy(+1);
      if (e.key === "ArrowLeft") goBy(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goBy]);

  return children({
    scrollerRef,
    index,
    next: () => goBy(+1),
    prev: () => goBy(-1),
    pageCount,
  });
}