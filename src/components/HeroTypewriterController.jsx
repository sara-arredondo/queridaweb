import React, { useEffect, useRef, useState } from "react";
import Hero from "./Hero";
import { useTypewriter } from "../hooks/useTypewriter";

export default function HeroTypewriterController() {
  const scene = "Ext. Oficina – Día";
  const title = "Es querida";
  const lines = ["la casi amada", "y la que es amada", "intensamente"];

  const rootRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const { start, phase, activeLine, titleTyped, linesTyped } = useTypewriter({
    title,
    lines,
    speed: 35,
    startDelay: 300,
    between: 250,
  });

  // IntersectionObserver: decide cuándo empezar
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (visible) start();
  }, [visible, start]);

  // dónde mostrar el cursor
  let showCursorAt = "titleStart";
  if (phase === "title") showCursorAt = "titleEnd";
  else if (phase === "lines" && activeLine >= 0) showCursorAt = `line${activeLine}`;
  else if (phase === "done") showCursorAt = null;

  return (
    <div ref={rootRef}>
      <Hero
        scene={scene}
        titleTyped={titleTyped}
        linesTyped={linesTyped}
        showCursorAt={showCursorAt}
        indentPx={200}
      />
    </div>
  );
}