import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * ManifiestoGsapController
 * - Convierte el scroll vertical en desplazamiento horizontal (translateX del track)
 * - Pin del viewport, scrub suave y snap por página
 * - Render-prop: entrega refs y el índice actual
 */
export default function ManifiestoGsapController({
  pageCount = 1,
  snap = true,   // true = snap por página
  scrub = 1,     // 1 = fricción/velocidad "media" (0.6–1.4 recomendado)
  children,
}) {
  const viewportRef = React.useRef(null); // contenedor alto=100vh que se "pinnea"
  const trackRef = React.useRef(null);    // fila flex con las páginas (slides)
  const [index, setIndex] = React.useState(0);

  React.useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const ctx = gsap.context(() => {
      // Asegura layout horizontal (por si estilo externo cambia)
      gsap.set(track, { display: "flex", height: "100%" });
      gsap.set(track.children, { flex: "0 0 100%", height: "100%" });

      // Distancia horizontal total a desplazar
      const getMaxX = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

      // Animación: x 0 → -getMaxX()
      const tween = gsap.to(track, {
        x: () => -getMaxX(),
        ease: "none",
        scrollTrigger: {
          trigger: viewport,
          start: "top top",
          end: () => "+=" + getMaxX(),     // largo del scroll vertical
          scrub,                           // suavidad de seguimiento
          pin: true,                       // fija el viewport
          anticipatePin: 1,
          invalidateOnRefresh: true,       // recalcula en resize
          snap: snap && pageCount > 1 ? 1 / (pageCount - 1) : false,
          onUpdate: (self) => {
            const i = Math.round(self.progress * (pageCount - 1));
            setIndex(i);
          },
        },
      });

      return () => {
        tween?.scrollTrigger?.kill();
        tween?.kill();
        ScrollTrigger.refresh();
      };
    }, viewport);

    // Recalcular cuando cambian tamaños (responsive / imágenes)
    const ro = new ResizeObserver(() => ScrollTrigger.refresh());
    ro.observe(viewport);
    ro.observe(track);

    return () => {
      ro.disconnect();
      ctx.revert();
    };
  }, [pageCount, scrub, snap]);

  return children({
    viewportRef,
    trackRef,
    index,
  });
}
