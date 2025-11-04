import React, { useEffect, useRef, useState } from "react";
import Hero from "./Hero";
import { useTypewriterBidirectional } from "../hooks/useTypewriterBidirectional";

export default function HeroTypewriterController() {
  const scene = "Ext. Oficina – Día";
  const title = "Es querida";
  const lines = ["la casi amada", "y la que es amada", "intensamente"];

  const sectionRef = useRef(null);

  // hook reversible (step(+1) escribe, step(-1) borra)
  const { titleTyped, linesTyped, cursorAt, step, atStart, atEnd } =
    useTypewriterBidirectional({ title, lines });

  // dirección actual del “motor”: +1 = adelante, -1 = atrás
  const [dir, setDir] = useState(+1);
  const engineRef = useRef(null);
  const lastGestureRef = useRef(0);

  // util: ¿el section está en el viewport?
  const isSectionVisible = () => {
    const el = sectionRef.current;
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  };

  useEffect(() => {
    const TICK_MS = 25;       // velocidad por carácter
    const INERTIA_MS = 1200;  // cuánta “nafta” dura tras el gesto

    const tick = () => {
      // corta si no hay “nafta” o si no está visible
      if (Date.now() - lastGestureRef.current > INERTIA_MS) return;
      if (!isSectionVisible()) return;

      // frena en extremos
      if ((dir > 0 && atEnd) || (dir < 0 && atStart)) return;

      step(dir);
    };

    // inicia/renueva loop
    const ensureEngine = () => {
      if (engineRef.current) return;
      engineRef.current = setInterval(() => {
        tick();
        // apaga solo cuando se acaba la inercia
        if (Date.now() - lastGestureRef.current > INERTIA_MS) {
          clearInterval(engineRef.current);
          engineRef.current = null;
        }
      }, TICK_MS);
    };

    // gestos de usuario (funcionan aunque no haya scroll real)
    const onWheel = (e) => {
      setDir(e.deltaY > 0 ? +1 : -1);
      lastGestureRef.current = Date.now();
      ensureEngine();
    };

    let lastY = null;
    const onTouchMove = (e) => {
      const y = e.touches[0].clientY;
      if (lastY != null) {
        const dy = lastY - y; // positivo = “bajar”
        setDir(dy > 0 ? +1 : -1);
        lastGestureRef.current = Date.now();
        ensureEngine();
      }
      lastY = y;
    };
    const onTouchEnd = () => (lastY = null);

    const onKeyDown = (e) => {
      const down = ["ArrowDown", "PageDown", "Space"];
      const up = ["ArrowUp", "PageUp"];
      if (down.includes(e.code)) setDir(+1);
      if (up.includes(e.code)) setDir(-1);
      if (down.includes(e.code) || up.includes(e.code)) {
        lastGestureRef.current = Date.now();
        ensureEngine();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearInterval(engineRef.current);
      engineRef.current = null;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dir, step, atStart, atEnd]);

  return (
    <Hero
      outerRef={sectionRef}
      scene={scene}
      titleFull={title}
      titleTyped={titleTyped}
      linesTyped={linesTyped}
      cursorAt={cursorAt}
      indentPx={200}
    />
  );
}