import { useEffect } from "react";

import Hero from "./Hero";
import { useTypewriter } from "../hooks/useTypewriter";

const TITLE = "Es querida";

const LINES = [
  "la casi amada",
  "y la que es amada",
  "intensamente",
];

export default function HeroTypewriterControllerMobile() {
  const {
    start,
    titleTyped,
    linesTyped,
    activeLine,
    phase,
  } = useTypewriter({
    title: TITLE,
    lines: LINES,
  });

  useEffect(() => {
    const timer = setTimeout(start, 300);

    return () => clearTimeout(timer);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    
  const cursorAt =
    phase === "title"
      ? "title"
      : phase === "lines"
      ? `line${activeLine}`
      : null;

  return (
    <Hero
      scene="Int. Oficina – Día"
      titleFull={TITLE}
      titleTyped={titleTyped}
      linesTyped={linesTyped}
      cursorAt={cursorAt}
      indentPx={0}
    />
  );
}