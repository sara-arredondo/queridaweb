import React, { useEffect, useMemo, useRef } from "react";

/**
 * Frase centrada con letras flotando suavemente y repulsión fuerte al mouse.
 * - Integración con dt (estable a distintos FPS)
 * - Ruido 1D suavizado (smoothstep) para flotación
 * - Repulsión con caída cuadrática y límites de aceleración/velocidad
 */
export default function FloatingRepelText({
  text = "¡tan querida!",
  fontSize = "clamp(28px, 6vw, 72px)",
  weight = 400,
  letterGap = 8,

  // Dinámica (en unidades px, por segundo)
  spring = 22,           // fuerza de retorno al ancla (↑ más elástico)
  damping = 7.5,         // amortiguación (↑ más suave)
  floatAmp = 14,         // amplitud de flotación base
  floatSpeed = 0.6,      // velocidad de flotación

  // Repulsión
  radius = 220,          // radio de influencia
  strength = 22000,      // fuerza máxima (↑ mucho para desorden total)

  // Límites para suavizar
  maxAccel = 12000,      // tapa de aceleración (px/s^2)
  maxVel = 900,          // tapa de velocidad (px/s)

  className = "",
}) {
  const containerRef = useRef(null);
  const letters = useMemo(
    () => text.split("").map((ch) => ({ ch, ref: React.createRef() })),
    [text]
  );

  // Estados físicos
  const anchorsRef = useRef([]);
  const posRef = useRef([]);
  const velRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0, inside: false });
  const rafRef = useRef(0);
  const roRef = useRef(null);
  const timeRef = useRef(performance.now() / 1000);

  // Ruido 1D "value noise" suavizado (determinista por semilla)
  const hash = (x) => {
    const s = Math.sin(x * 127.1) * 43758.5453;
    return s - Math.floor(s);
  };
  const smoothNoise = (seed) => (t) => {
    const i = Math.floor(t + seed);
    const f = t + seed - i;               // frac
    const a = hash(i);
    const b = hash(i + 1.0);
    const s = f * f * (3 - 2 * f);        // smoothstep
    return a * (1 - s) + b * s;           // 0..1
  };
  const n1 = useMemo(() => letters.map((_, i) => smoothNoise(13.37 * (i + 1))), [letters]);
  const n2 = useMemo(() => letters.map((_, i) => smoothNoise(41.71 * (i + 3))), [letters]);

  // Layout inicial y en resize
  const layout = () => {
    const el = containerRef.current;
    if (!el) return;

    const applyLayout = () => {
      const W = el.clientWidth;
      const H = el.clientHeight;

      // medir letras
      const widths = letters.map((l) => l.ref.current?.offsetWidth || 0);
      const total = widths.reduce((a, b) => a + b, 0) + letterGap * (widths.length - 1);
      const startX = (W - total) / 2;
      const Y = H / 2;

      anchorsRef.current = [];
      posRef.current = [];
      velRef.current = [];

      let x = startX;
      letters.forEach((l, i) => {
        const w = widths[i] || 0;
        const ax = x + w / 2;
        const ay = Y;
        anchorsRef.current.push({ x: ax, y: ay });
        // arranque con pequeño desorden
        posRef.current.push({ x: ax + (hash(i) - 0.5) * 10, y: ay + (hash(i + 7) - 0.5) * 10 });
        velRef.current.push({ x: 0, y: 0 });
        x += w + letterGap;
      });

      // posicionar instantáneo
      letters.forEach((l, i) => {
        const p = posRef.current[i];
        const node = l.ref.current;
        if (node) node.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      });
    };

    if (document.fonts?.ready) document.fonts.ready.then(applyLayout);
    else setTimeout(applyLayout, 0);
  };

  useEffect(() => {
    layout();
    const el = containerRef.current;

    // Observa cambios de tamaño
    roRef.current = new ResizeObserver(layout);
    roRef.current.observe(el);

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      mouseRef.current.x = e.clientX - r.left;
      mouseRef.current.y = e.clientY - r.top;
    };
    const onEnter = () => (mouseRef.current.inside = true);
    const onLeave = () => (mouseRef.current.inside = false);

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);

    // Bucle
    const tick = () => {
      const now = performance.now() / 1000;
      let dt = now - timeRef.current;
      timeRef.current = now;

      // evita saltos raros
      dt = Math.min(Math.max(dt, 0.001), 0.033); // [1ms..33ms]

      const anchors = anchorsRef.current;
      const pos = posRef.current;
      const vel = velRef.current;
      const mouse = mouseRef.current;

      if (anchors.length) {
        for (let i = 0; i < anchors.length; i++) {
          const a = anchors[i];
          const p = pos[i];
          const v = vel[i];

          // ----- fuerzas -----
          // resorte hacia el ancla (px/s^2)
          let fx = (a.x - p.x) * spring;
          let fy = (a.y - p.y) * spring;

          // flotación suave (ruido) — centrado en 0
          const t = now * floatSpeed;
          fx += (n1[i](t) - 0.5) * 2 * floatAmp;
          fy += (n2[i](t) - 0.5) * 2 * floatAmp;

          // repulsión por mouse (caída cuadrática)
          if (mouse.inside) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d > 0 && d < radius) {
              const power = 1 - d / radius;         // 0..1
              const k = strength * power * power;   // cuadrática (suave en el borde)
              fx += (dx / d) * k;
              fy += (dy / d) * k;
            }
          }

          // clamp de aceleración para suavidad
          const accMag = Math.hypot(fx, fy);
          if (accMag > maxAccel) {
            const s = maxAccel / accMag;
            fx *= s; fy *= s;
          }

          // ----- integración con dt -----
          v.x += fx * dt;
          v.y += fy * dt;

          // amortiguación exponencial (suave, independiente del FPS)
          const damp = Math.exp(-damping * dt);
          v.x *= damp; v.y *= damp;

          // límite de velocidad para evitar jitter
          const sp = Math.hypot(v.x, v.y);
          if (sp > maxVel) {
            const s = maxVel / sp;
            v.x *= s; v.y *= s;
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
    spring,
    damping,
    floatAmp,
    floatSpeed,
    radius,
    strength,
    maxAccel,
    maxVel,
  ]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "auto",
        overflow: "hidden",
      }}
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