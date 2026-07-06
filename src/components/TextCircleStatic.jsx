// src/components/TextCircleStatic.jsx
import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { Text } from "troika-three-text";

/**
 * Frases discretas alrededor de un círculo, tangentes y (opcional) siempre legibles.
 */
export default function TextCircleStatic({
  text = "¡tan querida!",
  repeat = 16,             // cuántas frases alrededor
  radius = 1.55,           // radio del anillo (unidades mundo)
  size = 0.18,             // tamaño de cada frase
  clockwise = true,        // sentido del recorrido
  face = "outward",        // "outward" | "inward"
  letterSpacing = 0,       // espaciado dentro de la frase
  color = 0x1c1b1b,
  fontUrl = "/fonts/CourierPrime-Regular.ttf",
  rotateAll = 0,           // rotación global del anillo (radianes)
  keepUpright = true,      // ← que nunca queden invertidas en la mitad izquierda
  className = "",
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;

    // Renderer / Scene / Camera
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 3.5);

    const ring = new THREE.Group();
    ring.rotation.z = rotateAll;
    scene.add(ring);

    // Ítems (frases discretas)
    const items = Array.from({ length: Math.max(1, repeat) }, () => text);
    const count = items.length;

    const dir = clockwise ? -1 : 1;
    const baseRot = face === "outward" ? Math.PI / 2 : -Math.PI / 2;
    const step = (Math.PI * 2) / count;

    const nodes = [];
    for (let i = 0; i < count; i++) {
      const ang = dir * i * step;

      const t = new Text();
      t.text = items[i];
      t.font = fontUrl;
      t.fontSize = size;
      t.color = new THREE.Color(color);
      t.anchorX = "center";
      t.anchorY = "middle";
      t.letterSpacing = letterSpacing;

      t.position.set(Math.cos(ang) * radius, Math.sin(ang) * radius, 0);

      // Rotación tangencial
      let rot = ang + baseRot;

      // Mantener legible en la mitad izquierda
      if (keepUpright && Math.cos(ang) < 0) {
        rot += Math.PI;
      }
      t.rotation.z = rot;

      ring.add(t);
      nodes.push(t);
      t.sync();
    }

    renderer.render(scene, camera);

    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      nodes.forEach(n => ring.remove(n));
      renderer.dispose();
      if (renderer.domElement?.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [text, repeat, radius, size, clockwise, face, letterSpacing, color, fontUrl, rotateAll, keepUpright]);

  return (
    <div
      ref={mountRef}
      className={className}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}