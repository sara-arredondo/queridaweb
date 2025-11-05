import * as React from "react";
import { useHorizontalPager } from "../hooks/useHorizontalPager.jsx";

/**
 * ManifiestoContainer
 * - Encapsula la lógica (hook) y expone scrollerRef, index, next, prev
 * - No pinta UI: usa render-prop `children`
 */
export default function ManifiestoContainer({
  pageCount = 1,
  options = { dur: 380, factor: 1.15 },
  children,
}) {
  const scrollerRef = React.useRef(null);
  const { index, next, prev } = useHorizontalPager(scrollerRef, pageCount, options);

  // Render-prop: la vista recibe los datos y pinta
  return children({
    scrollerRef,
    index,
    next,
    prev,
    pageCount,
  });
}