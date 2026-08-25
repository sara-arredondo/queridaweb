import * as React from "react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
gsap.registerPlugin(Observer);

/**
 * Hook para scroll horizontal con:
 * - Inercia + snap (modo libre)
 * - Modo "paging" por rueda: cada gesto de rueda avanza/retrocede 1 página
 */
export function useManifiestoGsap({
  pageCount,
  factor = 1.30,        // ganancia del gesto en modo libre
  friction = 0.98,      // 0.86–0.92
  dur = 0.8,           // duración de tween por teclado / paging
  snap = true,         // snap al soltar (modo libre)
  snapThreshold = 0.5, // sensibilidad del snap (modo libre)

  // NUEVO: paging por rueda
  wheelPaging = true,      // si true: cada rueda = 1 página
  wheelCooldownMs = 320,   // evita múltiples saltos por un mismo gesto
  wheelMaxLockMs = 700,    // tope: el lock se suelta sí o sí después de esto,
                           // aunque la inercia del trackpad siga mandando eventos
} = {}) {
  const scrollerRef = React.useRef(null);
  const [index, setIndex] = React.useState(0);

  React.useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || !pageCount) return;

    let v = 0;          // velocidad px/frame (modo libre)
    let raf = 0;        // id de rAF
    let pagingLock = false;        // lock para no encadenar múltiples ruedas
    let pagingReleaseTimer = null; // timer que libera el lock cuando el gesto termina
    let pagingLockStartedAt = 0;   // marca de tiempo del disparo, para el tope máximo
    let tween;          // tween activo (gsap)

    const clampIndex = (i) => Math.max(0, Math.min(pageCount - 1, i));
    const pageW = () => scroller.clientWidth || 1;

    const killTween = () => {
      if (tween) {
        tween.kill();
        tween = null;
      }
    };

    const goToIndex = (target, ease = "power1.out") => {
      killTween();
      const w = pageW();
      tween = gsap.to(scroller, {
        scrollLeft: target * w,
        duration: dur,
        ease,
        overwrite: true,
        onUpdate: () => {
          const i = Math.round(scroller.scrollLeft / w);
          setIndex(clampIndex(i));
        },
        onComplete: () => {
          setIndex(target);
          tween = null;
        },
      });
    };

    // Animación por inercia (modo libre)
    const tick = () => {
      if (Math.abs(v) < 0.01) {
        v = 0;
        raf = 0;
        return;
      }
      scroller.scrollLeft += v;
      v *= friction;

      const i = Math.round(scroller.scrollLeft / pageW());
      setIndex(clampIndex(i));

      raf = requestAnimationFrame(tick);
    };

    const obs = Observer.create({
      target: scroller,
      type: "wheel,touch,pointer",
      preventDefault: true,

      onChange(self) {
        const ev = self.event;

        // --- MODO PAGING POR RUEDA ---
        if (wheelPaging && ev && ev.type === "wheel") {
          // Un gesto de trackpad dispara MUCHOS eventos "wheel" seguidos
          // (incluida la inercia al soltar los dedos), a diferencia de un
          // click discreto de rueda de mouse. Por eso el lock no se libera
          // con un timeout fijo desde el primer evento: cada evento de la
          // MISMA ráfaga reinicia el timer (debounce), y solo se libera
          // cuando el gesto realmente termina (silencio de wheelCooldownMs).
          //
          // Pero la inercia de un trackpad puede seguir mandando eventos
          // residuales por bastante rato, y eso mantenía el lock encendido
          // indefinidamente (se sentía "trabado"). Por eso hay además un
          // tope duro (wheelMaxLockMs): el lock se suelta sí o sí después
          // de ese tiempo desde el disparo, pase lo que pase con la rueda.
          if (!pagingLock) {
            pagingLock = true;
            pagingLockStartedAt = performance.now();

            // Dirección basada en el delta previsto
            const delta = (self.deltaX || self.deltaY) || 0;
            const dir = delta > 0 ? 1 : -1; // derecha = 1, izquierda = -1

            const w = pageW();
            const curr = Math.round(scroller.scrollLeft / w);
            const target = clampIndex(curr + dir);

            // cancelamos inercia libre si había
            v = 0;
            if (raf) { cancelAnimationFrame(raf); raf = 0; }
            killTween();

            goToIndex(target);
          }

          clearTimeout(pagingReleaseTimer);
          const elapsed = performance.now() - pagingLockStartedAt;
          const remaining = Math.max(0, wheelMaxLockMs - elapsed);
          const releaseIn = Math.min(wheelCooldownMs, remaining);
          pagingReleaseTimer = setTimeout(() => {
            pagingLock = false;
          }, releaseIn);
          return;
        }

        // --- MODO LIBRE (drag/trackpad o rueda si wheelPaging=false) ---
        const delta = (self.deltaX || self.deltaY) * factor;
        scroller.scrollLeft += delta;
        v = delta;
        if (!raf) raf = requestAnimationFrame(tick);
      },

      onDrag(self) {
        // Drag siempre en modo libre (fluido)
        scroller.scrollLeft -= self.deltaX;
        v = -self.deltaX;
        if (!raf) raf = requestAnimationFrame(tick);
      },
    });

    const snapNow = () => {
      // En paging por rueda ya caemos a página con goToIndex,
      // el snap libre solo aplica cuando wheelPaging=false o con drag.
      if (!snap || wheelPaging) return;

      const w = pageW();
      const prog = scroller.scrollLeft / w;
      const near = Math.round(prog);

      // Snap direccional con histéresis suave
      const dir = v > 0 ? 1 : v < 0 ? -1 : 0;
      const H = 0.08 + (1 - snapThreshold) * 0.1;
      let target = near;
      if (dir > 0 && prog < near + H) target = Math.ceil(prog);
      else if (dir < 0 && prog > near - H) target = Math.floor(prog);

      target = clampIndex(target);
      v = 0;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      goToIndex(target);
    };

    // Teclado: paginado por índice (coherente con wheelPaging)
    const onKey = (e) => {
      const w = pageW();
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        const t = clampIndex(Math.round(scroller.scrollLeft / w) + 1);
        goToIndex(t);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        const t = clampIndex(Math.round(scroller.scrollLeft / w) - 1);
        goToIndex(t);
      }
    };

    scroller.addEventListener("pointerup", snapNow);
    scroller.addEventListener("touchend", snapNow);
    window.addEventListener("keydown", onKey);

    return () => {
      obs.kill();
      scroller.removeEventListener("pointerup", snapNow);
      scroller.removeEventListener("touchend", snapNow);
      window.removeEventListener("keydown", onKey);
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(pagingReleaseTimer);
      killTween();
    };
  }, [pageCount, factor, friction, dur, snap, snapThreshold, wheelPaging, wheelCooldownMs, wheelMaxLockMs]);

  return { scrollerRef, index, setIndex };
}

// Wrapper opcional (compatibilidad si en algún lugar aún lo usas con children)
export default function ManifiestoGsapController(props) {
  const state = useManifiestoGsap(props);
  return typeof props.children === "function" ? props.children(state) : null;
}