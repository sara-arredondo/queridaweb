import { useMemo, useRef, useState } from "react";

/**
 * Bidireccional: step(+1) escribe, step(-1) borra.
 * Segmentos: 0 = title, 1 = line0, 2 = line1, 3 = line2
 */
export function useTypewriterBidirectional({
  title,
  lines, // [l0, l1, l2]
}) {
  const lengths = useMemo(
    () => [title.length, ...lines.map((l) => l.length)],
    [title, lines]
  );

  const [counts, setCounts] = useState([0, 0, 0, 0]); // chars tipeados por segmento
  const [activeSeg, setActiveSeg] = useState(0); // segmento “actual” (para el cursor)

  const atStart = counts.every((n) => n === 0);
  const atEnd = counts.every((n, i) => n === lengths[i]);

  const step = (dir = +1) => {
    setCounts((prev) => {
      const next = [...prev];

      const forward = dir > 0;

      // helper: primer segmento incompleto hacia adelante
      const firstIncomplete = next.findIndex((n, i) => n < lengths[i]);
      // helper: último segmento con algo escrito hacia atrás
      const lastWritten = (() => {
        for (let i = next.length - 1; i >= 0; i--) if (next[i] > 0) return i;
        return 0;
      })();

      if (forward) {
        if (firstIncomplete === -1) {
          // ya al final
          setActiveSeg(3);
          return next;
        }
        next[firstIncomplete] = Math.min(lengths[firstIncomplete], next[firstIncomplete] + 1);
        setActiveSeg(firstIncomplete);
      } else {
        // borrar hacia atrás
        if (atStart) {
          setActiveSeg(0);
          return next;
        }
        next[lastWritten] = Math.max(0, next[lastWritten] - 1);
        setActiveSeg(lastWritten);
      }

      return next;
    });
  };

  // strings resultantes
  const titleTyped = useMemo(() => title.slice(0, counts[0]), [title, counts]);
  const linesTyped = useMemo(
    () => [0, 1, 2].map((i) => lines[i]?.slice(0, counts[i + 0 + 1]) || ""),
    [lines, counts]
  );

  // cursor
  let cursorAt = "title";
  if (activeSeg === 1) cursorAt = "line0";
  if (activeSeg === 2) cursorAt = "line1";
  if (activeSeg === 3) cursorAt = "line2";
  if (atEnd) cursorAt = null;

  const resetToStart = () => {
    setCounts([0, 0, 0, 0]);
    setActiveSeg(0);
  };
  const resetToEnd = () => {
    setCounts(lengths);
    setActiveSeg(3);
  };

  return {
    titleTyped,
    linesTyped,
    cursorAt,
    step,            // step(+1) escribe, step(-1) borra
    atStart,
    atEnd,
    resetToStart,
    resetToEnd,
  };
}