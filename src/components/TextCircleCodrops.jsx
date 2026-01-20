import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import NormalizeWheel from "normalize-wheel";
import {
  MSDFTextGeometry,
  uniforms as msdfUniforms,
} from "three-msdf-text-utils";

/**
 * Componente inspirado en la estructura del demo de Codrops/Three:
 * - Cada "item" es una PALABRA (no una letra) renderizada con MSDF
 * - Distribuimos N items alrededor del círculo (repeat) y animamos un spin
 * - Shaders MSDF con UV correcto (vUv = uv)
 */
export default function TextCircleCodrops({
  text = "Queridas las historias",        // usa "¡tan querida!" si tu atlas trae el glifo
  repeat = 14,                  // cuántas veces repetir el set de palabras
  radius = 1.6,                 // radio base del anillo
  scale = 0.012,                // tamaño de las palabras (escala)
  clockwise = true,             // dirección del avance
  face = "outward",             // "outward" | "inward"
  wordGap = 0,                  // gap extra → 0..1 (pequeño ajuste angular)
  spinByScroll = 0.0025,        // cuánto gira el anillo con el scroll
  breatheInfluence = 0.5,       // “respirar” el radio con el scroll
  color = 0x1c1b1b,             // color del texto
  fontJsonUrl = "/fonts/CourierPrime-Regular.json",
  fontAtlasUrl = "/fonts/CourierPrime.png",
  className = "",
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;

    // --- renderer / scene / camera ---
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
    camera.position.set(0, 0, 3.6);

    const ring = new THREE.Group();
    scene.add(ring);

    // --- shaders MSDF (UV correcto!) ---
    const vertexShader = /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv; // <- clave para NO ver el atlas estampado
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;
    const fragmentShader = /* glsl */ `
      varying vec2 vUv;
      uniform float uOpacity, uThreshold, uAlphaTest;
      uniform vec3 uColor;
      uniform sampler2D uMap;

      float median(float r, float g, float b) {
        return max(min(r,g), min(max(r,g), b));
      }

      void main() {
        vec3 s = texture2D(uMap, vUv).rgb;
        float sd = median(s.r, s.g, s.b) - uThreshold;
        float a = clamp(sd / fwidth(sd) + 0.5, 0.0, 1.0) * uOpacity;
        if (a < uAlphaTest) discard;
        gl_FragColor = vec4(uColor, a);
      }
    `;

    // --- estado de animación ---
    const state = { targetSpin: 0, spin: 0, t: 0 };
    const clock = new THREE.Clock();

    let raf = 0;
    let cleanupMeshes = () => {};

    (async () => {
      // cargar fuente/atlas
      const atlas = await new Promise((resolve) =>
        new THREE.TextureLoader().load(fontAtlasUrl, (tex) => {
          tex.flipY = false;
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
          resolve(tex);
        })
      );
      const font = await (await fetch(fontJsonUrl)).json();

      // uniforms base MSDF (como en el demo)
      const baseUniforms = {
        ...msdfUniforms.common,
        ...msdfUniforms.rendering,
        ...msdfUniforms.strokes,
      };
      baseUniforms.uMap.value = atlas;
      baseUniforms.uColor.value = new THREE.Color(color);
      baseUniforms.uOpacity.value = 1.0;
      baseUniforms.uThreshold.value = 0.5;
      baseUniforms.uAlphaTest.value = 0.02;

      // --- construir lista de items (PALABRAS) y repetirlas ---
      const words = text.split(/\s+/).filter(Boolean);
      const items = Array.from({ length: repeat }, () => words).flat();
      const N = items.length;

      // --- helper: centra el pivote de cada mesh horizontalmente ---
      const centerGeometryX = (geom) => {
        geom.computeBoundingBox();
        const bb = geom.boundingBox;
        const cx = (bb.max.x + bb.min.x) / 2;
        geom.translate(-cx, 0, 0);
      };

      // --- crear meshes y distribuir en el círculo ---
      const meshes = [];
      const step = (Math.PI * 2) / N;

      for (let i = 0; i < N; i++) {
        const str = items[i];
        const geom = new MSDFTextGeometry({ text: str, font });
        centerGeometryX(geom);

        const mat = new THREE.ShaderMaterial({
          side: THREE.DoubleSide,
          transparent: true,
          depthWrite: false,
          extensions: { derivatives: true },
          uniforms: THREE.UniformsUtils.clone(baseUniforms),
          vertexShader,
          fragmentShader,
        });

        const m = new THREE.Mesh(geom, mat);
        m.scale.setScalar(scale);

        // ángulo + dirección
        const a = (clockwise ? -1 : 1) * (i * step + (wordGap * i / N) * Math.PI * 2);
        const x = Math.cos(a) * radius;
        const y = Math.sin(a) * radius;
        m.position.set(x, y, 0);

        // orientación tangencial (hacia afuera/ adentro)
        const baseRot = face === "outward" ?  Math.PI / 2 : -Math.PI / 2;
        m.rotation.z = a + baseRot;

        ring.add(m);
        meshes.push(m);
      }

      cleanupMeshes = () => {
        meshes.forEach((m) => {
          m.geometry?.dispose?.();
          m.material?.dispose?.();
          ring.remove(m);
        });
      };

      // --- animación ---
      function animate() {
        raf = requestAnimationFrame(animate);
        const dt = clock.getDelta();
        state.t += dt;

        // amortiguar giro (spin)
        state.spin += (state.targetSpin - state.spin) * 0.08;
        ring.rotation.z += state.spin;
        state.targetSpin *= 0.96;

        // “respirar” radio con el scroll (suave)
        const step = (Math.PI * 2) / meshes.length;
        for (let i = 0; i < meshes.length; i++) {
          const ang = (clockwise ? -1 : 1) * i * step;
        // si aún quieres una respiración muy leve, descomenta las 2 líneas siguientes:
        // const amp = Math.min(Math.abs(state.spin) * breatheInfluence, 0.08);
        // const ang2 = ang + state.t * 0.0, r = radius + Math.sin(i * 4.0 + state.t * 1.2) * amp;

        const r = radius; // fijo (sin respiración)
        meshes[i].position.set(Math.cos(ang) * r, Math.sin(ang) * r, 0);

        const base = (face === "outward" ? -Math.PI / 2 : Math.PI / 2);
        meshes[i].rotation.z = ang + base; // texto tangente y del lado correcto
      }

        renderer.render(scene, camera);
      }
      animate();

      // --- eventos ---
      const onWheel = (e) => {
        const w = NormalizeWheel(e);
        const delta = Math.abs(w.pixelX) > Math.abs(w.pixelY) ? w.pixelX : w.pixelY;
        state.targetSpin += delta * spinByScroll;
      };
      const onResize = () => {
        const w = mount.clientWidth, h = mount.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("resize", onResize);

      // cleanup listeners (de la IIFE)
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("resize", onResize);
      };
    })();

    // cleanup del efecto useEffect
    return () => {
      cleanupMeshes();
      renderer.dispose();
      if (renderer.domElement?.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [
    text,
    repeat,
    radius,
    scale,
    clockwise,
    face,
    wordGap,
    spinByScroll,
    breatheInfluence,
    color,
    fontJsonUrl,
    fontAtlasUrl,
  ]);

  return (
    <div
      ref={mountRef}
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none", // que no interfiera con el scroll de la página
      }}
    />
  );
}