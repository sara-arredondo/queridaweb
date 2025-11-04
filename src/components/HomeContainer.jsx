import React from "react";
import Hero from "./Hero";

// Texto base (el de la primera imagen)
const LINES_BASE = [
  "Es querida",
  "la casi amada",
  "y la que es amada",
  "intensamente",
];

// Etiqueta de escena (arriba del bloque)
const SCENE_LABEL = "Ext. Oficina – Día";

export default function HomeContainer() {
  // Aquí más adelante añadimos: scroll-reveal y hover-swap.
  // Por ahora solo pasamos los datos para que Hero los renderice.
  return (
    <Hero
      sceneLabel={SCENE_LABEL}
      lines={LINES_BASE}
    />
  );
}