import * as React from "react";
import ManifiestoContainer from "../components/ManifiestoContainer";

export default function Manifiesto() {
  // Ajustes de inercia/snap (puedes afinar luego)
  const controller = {
    pageCount: 4,
    factor: 1.1,
    friction: 0.9,
    dur: 0.3,
    snap: true,
    snapThreshold: 0.5,
    wheelPaging: true,
    wheelCooldownMs: 320,
  };

  // Colores base de la vista
  const themeColors = { bg: "#F7F3E8", fg: "#1c1b1b" };

  return (
    <ManifiestoContainer
      controller={controller}
      themeColors={themeColors}
    />
  );
}