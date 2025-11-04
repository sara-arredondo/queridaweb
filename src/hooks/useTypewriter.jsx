import { useEffect, useRef, useState } from "react";

/**
 * Secuencia: titulo → lineas[0] → lineas[1] → lineas[2]
 * start(): comienza la animación (tú decides cuándo llamarlo)
 */
export function useTypewriter({ title, lines, speed = 35, startDelay = 300, between = 250 }) {
  const [titleTyped, setTitleTyped] = useState("");
  const [linesTyped, setLinesTyped] = useState(["", "", ""]);
  const [phase, setPhase] = useState("idle"); // idle | title | lines | done
  const [activeLine, setActiveLine] = useState(-1);

  const startedRef = useRef(false);
  const timer = useRef(null);
  const kickoff = useRef(null);

  const clearAll = () => {
    clearInterval(timer.current);
    clearTimeout(kickoff.current);
  };

  const typeText = (full, onProgress, onDone) => {
    let i = 0;
    timer.current = setInterval(() => {
      i++;
      onProgress(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(timer.current);
        onDone?.();
      }
    }, speed);
  };

  const start = () => {
    if (startedRef.current) return;
    startedRef.current = true;

    setPhase("title");
    kickoff.current = setTimeout(() => {
      typeText(title, setTitleTyped, () => {
        setTimeout(() => {
          setPhase("lines");
          const run = (idx) => {
            setActiveLine(idx);
            typeText(
              lines[idx],
              (val) => setLinesTyped((prev) => (prev.map((v, i) => (i === idx ? val : v)))),
              () => (idx < lines.length - 1 ? setTimeout(() => run(idx + 1), between) : (setActiveLine(-1), setPhase("done")))
            );
          };
          run(0);
        }, between);
      });
    }, startDelay);
  };

  useEffect(() => clearAll, []);

  return {
    start,
    phase,
    activeLine,
    titleTyped,
    linesTyped,
  };
}