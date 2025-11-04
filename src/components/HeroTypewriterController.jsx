import React, { useEffect, useRef, useState } from "react";
import Hero from "./Hero";
import { useTypewriter } from "../hooks/useTypewriter";

export default function HeroTypewriterController() {
  const scene = "Ext. Oficina – Día";
  const title = "Es querida";
  const lines = ["la casi amada", "y la que es amada", "intensamente"];

  const heroRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [scrollIntent, setScrollIntent] = useState(false);

  const { start, phase, activeLine, titleTyped, linesTyped } = useTypewriter({
    title, lines, speed: 35, startDelay: 300, between: 250,
  });

  // 1) Detectar intención de scroll aunque no se mueva la página
  useEffect(() => {
    const onIntent = () => setScrollIntent(true);
    // rueda, touch y teclas típicas de scroll
    window.addEventListener("wheel", onIntent, { passive: true });
    window.addEventListener("touchmove", onIntent, { passive: true });
    window.addEventListener("keydown", (e) => {
      if (["ArrowDown","ArrowUp","PageDown","PageUp","Space"].includes(e.code)) onIntent();
    });
    // scroll normal por si existe
    window.addEventListener("scroll", onIntent, { passive: true });
    return () => {
      window.removeEventListener("wheel", onIntent);
      window.removeEventListener("touchmove", onIntent);
      window.removeEventListener("scroll", onIntent);
      window.removeEventListener("keydown", onIntent);
    };
  }, []);

  // 2) Observar visibilidad del section real
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.1 } // disparar fácil
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 3) Iniciar solo cuando HAY intención de scroll + el hero es visible
  useEffect(() => {
    if (scrollIntent && visible) start();
  }, [scrollIntent, visible, start]);

  // cursor: en título → luego líneas
  let cursorAt = "title";
  if (phase === "lines" && activeLine >= 0) cursorAt = `line${activeLine}`;
  if (phase === "done") cursorAt = null;

  return (
    <Hero
      outerRef={heroRef}          // <<— ref se ancla al section
      scene={scene}
      titleFull={title}
      titleTyped={titleTyped}
      linesTyped={linesTyped}
      cursorAt={cursorAt}
      indentPx={200}
    />
  );
}