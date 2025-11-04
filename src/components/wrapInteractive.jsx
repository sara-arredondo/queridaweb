import * as React from "react";
import InlineInteractiveSvg from "./InLineInteractiveSvg";

export function wrapInteractive(text, targets = [], shared = {}) {
  if (!text) return text;
  const valid = (targets || []).filter(t => t && typeof t.key === "string" && t.key.length);
  if (!valid.length) return text;

  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(${valid.map(t => esc(t.key)).join("|")})`, "g");

  const out = [];
  let last = 0, m, k = 0;

  while ((m = re.exec(text)) !== null) {
    const start = m.index, end = re.lastIndex;
    const before = text.slice(last, start);
    if (before) out.push(before);

    const hit = m[0];
    const t = valid.find(tt => tt.key === hit);

    out.push(
      t ? (
        <InlineInteractiveSvg
          key={`iix-${k++}-${hit}-${start}`}
          word={hit}
          Svg={t.Svg}
          src={t.src}
          onClick={t.onClick}
          lockHeight={t.lockHeight ?? shared.lockHeight}  // ← NUEVO
          onMeasure={t.onMeasure ?? shared.onMeasure}     // ← NUEVO
          sxWord={shared.sxWord}
          sxWrapper={shared.sxWrapper}
          svgProps={shared.svgProps}
        />
      ) : (
        hit
      )
    );
    last = end;
  }

  const rest = text.slice(last);
  if (rest) out.push(rest);
  return out;
}