import { useMemo } from "react";

export function useStackedCardsMotion({
  length,
  hovered,
  cardWidth = 600,
  overlap = 0.8,
}) {
  const shift = useMemo(
    () => Math.round(cardWidth * overlap),
    [cardWidth, overlap]
  );

  const getZIndex = (index) => {
    if (hovered === index) return length + 100;
    return length - index;
  };

  const getTransform = (index) => {
    if (hovered == null) return "translate3d(0,0,0)";
    if (index < hovered) return `translate3d(-${shift}px, 0, 0)`;
    if (index === hovered) return "translate3d(0, 0, 0)";
    return "translate3d(12px, 0, 0)";
  };

  return {
    shift,
    getZIndex,
    getTransform,
  };
}