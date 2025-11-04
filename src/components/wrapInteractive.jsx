import * as React from "react";
import InlineInteractiveSvg from "./InLineInteractiveSvg"; // ojo al case del archivo

/**
 * text: string visible (ya tipeado)
 * targets: [{ key: "querida", Svg: ComponenteSvg | undefined, src: string | undefined, onClick: fn }, ...]
 */
export function wrapInteractive(text, targets = [], shared = {}) {
  if (!text) return text;

  // filtra targets válidos (con key)
  const validTargets = (targets || []).filter(t => t && typeof t.key === "string" && t.key.length);
  if (!validTargets.length) return text;

  // regex OR seguro con las keys (pueden incluir espacios)
  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(${validTargets.map(t => escape(t.key)).join("|")})`, "g");

  const out = [];
  let last = 0;
  let m;
  let k = 0;

  while ((m = re.exec(text)) !== null) {
    const start = m.index;
    const end = re.lastIndex;

    const before = text.slice(last, start);
    if (before) out.push(before);

    const hit = m[0];
    const t = validTargets.find(tt => tt.key === hit);

    if (t) {
      out.push(
        <InlineInteractiveSvg
          key={`iix-${k++}-${hit}-${start}`}
          word={hit}
          // admite ambas formas: componente Svg o ruta src
          Svg={t.Svg}
          src={t.src}
          onClick={t.onClick}
          {...shared}
        />
      );
    } else {
      out.push(hit);
    }

    last = end;
  }

  const rest = text.slice(last);
  if (rest) out.push(rest);

  return out;
}