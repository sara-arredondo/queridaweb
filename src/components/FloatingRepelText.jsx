import React, { useEffect, useMemo, useRef } from "react";

/**
 * Frase centrada con letras flotando.
 * - Caos: repulsión muy fuerte cuando el puntero se mueve (desordena todo).
 * - Auto-orden: si no hay movimiento por settleDelay, las letras vuelven solas.
 * - Animación con dt, límites de aceleración/velocidad para suavidad.
 */
export default function FloatingRepelText({
  text = "¡tan querida!",
  fontSize = "clamp(32px, 7vw, 84px)",
  weight = 400,
  letterGap = 10,
  // Multiplicador de alto de línea cuando `text` trae saltos de línea ("\n")
  lineHeightFactor = 1.15,

  // Dinámica base
  spring = 22,
  damping = 7.5,
  floatAmp = 14,
  floatSpeed = 0.6,

  // Repulsión base
  radius = 260,
  strength = 28000,

  // Límites
  maxAccel = 14000,
  maxVel = 1100,

  // Auto-orden tras inactividad
  settleDelay = 1.0,
  settleBoost = 2.2,
  settleDampBoost = 1.7,
  activityFade = 4.0,

  // --- Parámetros de MODO CAOS ---
  // velocidad del puntero (px/s) a partir de la cual se considera "caos = 1"
  chaosSpeed = 900,
  // multiplicadores cuando hay caos (se interpolan 0..1 según velocidad)
  chaosStrengthBoost = 2.2, // repulsión ×(1 + chaos*boost)
  chaosAccelBoost = 2.0,    // maxAccel ×(1 + chaos*boost)
  chaosVelBoost = 2.0,      // maxVel ×(1 + chaos*boost)
  chaosSpringScale = 0.6,   // spring × escala (menor para que no se reorganice mientras te mueves)
  chaosDampingDrop = 2.0,   // reduce damping en caos: effDamp = damping - chaos*drop

  className = "",
}) {
  const containerRef = useRef(null);
  // `text` puede traer "\n" para partir la frase en varias líneas (p.ej. mobile)
  const lines = useMemo(() => text.split("\n"), [text]);
  const letters = useMemo(
    () =>
      lines.flatMap((line) =>
        line.split("").map((ch) => ({ ch, ref: React.createRef() }))
      ),
    [lines]
  );

  // Estados físicos
  const anchorsRef = useRef([]);
  const posRef = useRef([]);
  const velRef = useRef([]);

  // Mouse/tiempo
  const mouseRef = useRef({ x: 0, y: 0, inside: false });
  const lastMoveRef = useRef(performance.now() / 1000);
  const pointerSpeedRef = useRef(0); // px/s suavizado
  const timeRef = useRef(performance.now() / 1000);
  const activityRef = useRef(0);
  const rafRef = useRef(0);
  const roRef = useRef(null);

  // ruido suave
  const hash = (x) => {
    const s = Math.sin(x * 127.1) * 43758.5453;
    return s - Math.floor(s);
  };
  const smoothNoise = (seed) => (t) => {
    const i = Math.floor(t + seed);
    const f = t + seed - i;
    const a = (Math.sin((i * 12.9898 + 78.233) * 43758.5453) % 1 + 1) % 1;
    const b = (Math.sin(((i + 1) * 12.9898 + 78.233) * 43758.5453) % 1 + 1) % 1;
    const s = f * f * (3 - 2 * f);
    return a * (1 - s) + b * s;
  };
  const n1 = useMemo(() => letters.map((_, i) => smoothNoise(13.37 * (i + 1))), [letters]);
  const n2 = useMemo(() => letters.map((_, i) => smoothNoise(41.71 * (i + 3))), [letters]);

  // layout
  const layout = () => {
    const el = containerRef.current;
    if (!el) return;

    const apply = () => {
      const W = el.clientWidth, H = el.clientHeight;
      const widths = letters.map((l) => l.ref.current?.offsetWidth || 0);
      const heights = letters.map((l) => l.ref.current?.offsetHeight || 0);
      const lineH = Math.max(1, ...heights, 0) * lineHeightFactor;

      const lineCount = lines.length;
      const blockH = lineH * (lineCount - 1);
      const firstY = H / 2 - blockH / 2;

      anchorsRef.current = [];
      posRef.current = [];
      velRef.current = [];

      let cursor = 0;
      lines.forEach((line, li) => {
        const len = line.length;
        const lineWidths = widths.slice(cursor, cursor + len);
        const total =
          lineWidths.reduce((a, b) => a + b, 0) +
          letterGap * Math.max(0, lineWidths.length - 1);
        const ay = firstY + li * lineH;
        let x = (W - total) / 2;

        for (let k = 0; k < len; k++) {
          const i = cursor + k;
          const w = widths[i] || 0;
          const ax = x + w / 2;
          anchorsRef.current.push({ x: ax, y: ay });
          posRef.current.push({ x: ax + (hash(i) - 0.5) * 10, y: ay + (hash(i + 7) - 0.5) * 10 });
          velRef.current.push({ x: 0, y: 0 });
          x += w + letterGap;
        }
        cursor += len;
      });

      letters.forEach((l, i) => {
        const p = posRef.current[i];
        const node = l.ref.current;
        if (node) node.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      });
    };

    if (document.fonts?.ready) document.fonts.ready.then(apply);
    else setTimeout(apply, 0);
  };

  useEffect(() => {
    layout();
    const el = containerRef.current;

    // resize
    roRef.current = new ResizeObserver(layout);
    roRef.current.observe(el);

    // eventos pointer (calculamos velocidad)
    let prev = { x: 0, y: 0, t: performance.now() / 1000, has: false };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const t = performance.now() / 1000;

      mouseRef.current.x = x;
      mouseRef.current.y = y;
      lastMoveRef.current = t;
      activityRef.current = 1;

      if (prev.has) {
        const dt = Math.max(0.001, t - prev.t);
        const speed = Math.hypot(x - prev.x, y - prev.y) / dt; // px/s
        // suavizado exponencial
        pointerSpeedRef.current = pointerSpeedRef.current * 0.75 + speed * 0.25;
      } else {
        pointerSpeedRef.current = 0;
      }
      prev = { x, y, t, has: true };
    };
    const onEnter = () => {
      mouseRef.current.inside = true;
      lastMoveRef.current = performance.now() / 1000;
      activityRef.current = 1;
    };
    const onLeave = () => {
      mouseRef.current.inside = false;
      activityRef.current = 0;
      pointerSpeedRef.current = 0;
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);

    const tick = () => {
      const now = performance.now() / 1000;
      let dt = now - timeRef.current;
      timeRef.current = now;
      dt = Math.min(Math.max(dt, 0.001), 0.033);

      const anchors = anchorsRef.current;
      const pos = posRef.current;
      const vel = velRef.current;

      // actividad/idle
      const idle = now - lastMoveRef.current > settleDelay;
      if (idle) {
        activityRef.current = Math.max(0, activityRef.current - activityFade * dt);
        pointerSpeedRef.current = 0;
      }
      const pointerSpeed = pointerSpeedRef.current;
      // 0..1 según velocidad
      const chaos = mouseRef.current.inside ? Math.min(1, pointerSpeed / chaosSpeed) : 0;
      const act = mouseRef.current.inside ? Math.max(activityRef.current, chaos) : 0;

      if (anchors.length) {
        for (let i = 0; i < anchors.length; i++) {
          const a = anchors[i];
          const p = pos[i];
          const v = vel[i];

          // spring/damping efectivos
          const effSpring = idle
            ? spring * settleBoost
            : spring * (chaos > 0 ? chaosSpringScale : 1);

          const effDampBase = damping + (idle ? settleDampBoost : 0);
          const effDamp = Math.max(1, effDampBase - chaos * chaosDampingDrop);

          // fuerzas: resorte + flotación
          let fx = (a.x - p.x) * effSpring;
          let fy = (a.y - p.y) * effSpring;

          const t = now * floatSpeed;
          const floatScale = idle ? 0.25 : 1;
          fx += (n1[i](t) - 0.5) * 2 * floatAmp * floatScale;
          fy += (n2[i](t) - 0.5) * 2 * floatAmp * floatScale;

          // repulsión (escalada por "act" y "chaos")
          if (act > 0 && mouseRef.current.inside) {
            const dx = p.x - mouseRef.current.x;
            const dy = p.y - mouseRef.current.y;
            const d = Math.hypot(dx, dy);
            if (d > 0 && d < radius) {
              const power = 1 - d / radius;
              const k =
                (strength * (1 + chaos * chaosStrengthBoost)) * (power * power);
              fx += (dx / d) * k;
              fy += (dy / d) * k;
            }
          }

          // límites dependientes de caos
          const effMaxAccel = maxAccel * (1 + chaos * chaosAccelBoost);
          const effMaxVel = maxVel * (1 + chaos * chaosVelBoost);

          const aMag = Math.hypot(fx, fy);
          if (aMag > effMaxAccel) {
            const s = effMaxAccel / aMag;
            fx *= s;
            fy *= s;
          }

          // integrar
          v.x += fx * dt;
          v.y += fy * dt;

          const damp = Math.exp(-effDamp * dt);
          v.x *= damp;
          v.y *= damp;

          const sp = Math.hypot(v.x, v.y);
          if (sp > effMaxVel) {
            const s = effMaxVel / sp;
            v.x *= s;
            v.y *= s;
          }

          p.x += v.x * dt;
          p.y += v.y * dt;

          const node = letters[i].ref.current;
          if (node) node.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      roRef.current?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    text,
    fontSize,
    weight,
    letterGap,
    lineHeightFactor,
    spring,
    damping,
    floatAmp,
    floatSpeed,
    radius,
    strength,
    maxAccel,
    maxVel,
    settleDelay,
    settleBoost,
    settleDampBoost,
    activityFade,
    chaosSpeed,
    chaosStrengthBoost,
    chaosAccelBoost,
    chaosVelBoost,
    chaosSpringScale,
    chaosDampingDrop,
  ]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: "absolute", inset: 0, pointerEvents: "auto", overflow: "hidden" }}
    >
      {letters.map(({ ch, ref }, i) => (
        <span
          key={i}
          ref={ref}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            translate: "-50% -50%",
            fontFamily:
              '"Courier Prime", ui-monospace, Menlo, Consolas, monospace',
            fontWeight: weight,
            fontSize,
            lineHeight: 1,
            whiteSpace: "pre",
            userSelect: "none",
            pointerEvents: "none",
            willChange: "transform",
          }}
        >
          {ch}
        </span>
      ))}
    </div>
  );
}