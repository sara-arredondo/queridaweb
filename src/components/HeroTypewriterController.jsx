import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import Hero from "./Hero";
import { useTypewriter } from "../hooks/useTypewriter";

// ✅ Importa las rutas de los SVG como strings (NO ?react)
import manifiestoPath   from "../assets/manifiesto.svg";
import serviciosPath    from "../assets/servicios.svg";
import produccionesPath from "../assets/producciones.svg";
import notesPath        from "../assets/notes.svg";

export default function HeroTypewriterController() {
  const scene = "Int. Oficina – Día";
  const title = "Es querida";
  const lines = ["la casi amada", "y la que es amada", "intensamente"];

  const heroRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [scrollIntent, setScrollIntent] = useState(false);

  // Mantiene tu velocidad/pausas
  const { start, phase, activeLine, titleTyped, linesTyped } = useTypewriter({
    title,
    lines,
    speed: 35,
    startDelay: 300,
    between: 250,
  });

  // 1) Intención de scroll (no auto-arranca)
  useEffect(() => {
    const onIntent = () => setScrollIntent(true);

    // rueda, touch, teclas y scroll nativo
    window.addEventListener("wheel", onIntent, { passive: true });
    window.addEventListener("touchmove", onIntent, { passive: true });
    window.addEventListener("keydown", (e) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Space"].includes(e.code)) onIntent();
    });
    window.addEventListener("scroll", onIntent, { passive: true });

    return () => {
      window.removeEventListener("wheel", onIntent);
      window.removeEventListener("touchmove", onIntent);
      window.removeEventListener("scroll", onIntent);
      window.removeEventListener("keydown", onIntent);
    };
  }, []);

  // 2) Visibilidad real del <section> del hero
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 3) Arranca solo si hubo intención + está visible
  useEffect(() => {
    if (scrollIntent && visible) start();
  }, [scrollIntent, visible, start]);

  // Posición del cursor (título → líneas → termina)
  let cursorAt = "title";
  if (phase === "lines" && activeLine >= 0) cursorAt = `line${activeLine}`;
  if (phase === "done") cursorAt = null;

  // 👉 Targets interactivos (palabra → SVG + onClick SPA)
  const navigate = useNavigate();

  const titleTargets = [
    {
      key: "querida",
      src: manifiestoPath,          // usamos 'src' (no componente React)
      onClick: () => navigate("/manifiesto"),
    },
  ];

  const lineTargets = [
    [
      {
        key: "casi",
        src: serviciosPath,
        onClick: () => navigate("/servicios"),
      },
    ],
    [
      {
        key: "que es",
        src: produccionesPath,
        onClick: () => navigate("/producciones"),
      },
    ],
    [
      {
        key: "intensamente",
        src: notesPath,
        onClick: () => navigate("/notes"),
      },
    ],
  ];

  return (
    <Hero
      outerRef={heroRef}
      scene={scene}
      titleFull={title}
      titleTyped={titleTyped}
      linesTyped={linesTyped}
      cursorAt={cursorAt}
      indentPx={200}
      // pasa los objetivos para que wrapInteractive reemplace
      titleTargets={titleTargets}
      lineTargets={lineTargets}
    />
  );
}