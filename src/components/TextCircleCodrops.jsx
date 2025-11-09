import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { MSDFTextGeometry, uniforms as msdfUniforms } from "three-msdf-text-utils";
import NormalizeWheel from "normalize-wheel";

export default function TextCircleCodrops({
  text = "MANIFIESTO • DISEÑO • LUZ • TERRITORIO •",
  radius = 1.35,
  scale = 0.009,
  gap = 0,
  scrollInfluence = 0.5,
  fontJsonUrl = "/fonts/CourierPrime-Regular.json",
  fontAtlasUrl = "/fonts/CourierPrime.png",
  className = "",
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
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
    scene.add(ring);

    const state = { speed: 0, targetSpeed: 0, time: 0 };

    const vertexShader = /* glsl */`
      attribute vec2 layoutUv;
      varying vec2 vUv;
      void main() {
        vUv = layoutUv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;
    const fragmentShader = /* glsl */`
      varying vec2 vUv;
      uniform float uOpacity, uThreshold, uAlphaTest;
      uniform vec3 uColor;
      uniform sampler2D uMap;
      float median(float r, float g, float b) { return max(min(r,g), min(max(r,g), b)); }
      void main() {
        vec3 s = texture2D(uMap, vUv).rgb;
        float sd = median(s.r, s.g, s.b) - (uThreshold);
        float a = clamp(sd / fwidth(sd) + 0.5, 0.0, 1.0) * uOpacity;
        if (a < uAlphaTest) discard;
        gl_FragColor = vec4(uColor, a);
      }
    `;

    let raf = 0;
    let cleanupMeshes = () => {};

    (async () => {
      const atlas = await new Promise((resolve) =>
        new THREE.TextureLoader().load(fontAtlasUrl, (tex) => {
          tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
          resolve(tex);
        })
      );
      const font = await (await fetch(fontJsonUrl)).json();

      const baseUniforms = {
        ...msdfUniforms.common,
        ...msdfUniforms.rendering,
        ...msdfUniforms.strokes,
      };
      baseUniforms.uColor.value = new THREE.Color(0x1c1b1b);
      baseUniforms.uOpacity.value = 1.0;
      baseUniforms.uMap.value = atlas;
      baseUniforms.uThreshold.value = 0.5;
      baseUniforms.uAlphaTest.value = 0.02;

      const chars = Array.from(text);
      const n = chars.length;
      const meshes = [];

      for (let i = 0; i < n; i++) {
        const ch = chars[i] === " " ? "\u00A0" : chars[i];
        const geom = new MSDFTextGeometry({ text: ch, font });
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

        const t = (i / n) + (gap * i / n);
        const angle = t * Math.PI * 2.0;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        m.position.set(x, y, 0);
        m.rotation.z = angle + Math.PI / 2;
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

      const clock = new THREE.Clock();

      function animate() {
        raf = requestAnimationFrame(animate);
        const dt = clock.getDelta();
        state.time += dt;
        state.speed += (state.targetSpeed - state.speed) * 0.08;

        const amp = Math.min(Math.abs(state.speed) * scrollInfluence, 0.75);
        const freq = 4.0;

        for (let i = 0; i < meshes.length; i++) {
          const m = meshes[i];
          const ang = (i / meshes.length) * Math.PI * 2.0;
          const extra = Math.sin(ang * freq + state.time * 1.2) * amp;
          const r = radius + extra;
          m.position.set(Math.cos(ang) * r, Math.sin(ang) * r, 0);
          m.rotation.z = ang + Math.PI / 2;
        }

        ring.rotation.z += state.speed * 0.0025;
        state.targetSpeed *= 0.96;
        renderer.render(scene, camera);
      }
      animate();

      const onWheel = (e) => {
        const w = NormalizeWheel(e);
        const delta = Math.abs(w.pixelX) > Math.abs(w.pixelY) ? w.pixelX : w.pixelY;
        state.targetSpeed += delta * 0.0025;
      };
      const onResize = () => {
        const w = mount.clientWidth, h = mount.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("resize", onResize);

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("resize", onResize);
      };
    })();

    return () => {
      cleanupMeshes();
      renderer.dispose();
      if (renderer.domElement?.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [text, radius, scale, gap, scrollInfluence, fontJsonUrl, fontAtlasUrl]);

  return (
    <div
      ref={mountRef}
      className={className}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}