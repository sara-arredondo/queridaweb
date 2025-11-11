import React from "react";
import ProduccionesContainer from "../components/ProduccionesContainer";



// Data falsa de ejemplo (ajusta las rutas de imagen según tu proyecto)
const PRODUCCIONES = [
  {
    id: "prd-001",
    name: "La Herencia",
    img_portada: "https://i.pinimg.com/1200x/d6/93/3f/d6933f0a4bf135d3a95602f3b0da8738.jpg",
    year: 2022,
    tipo: "Cortometraje",
    etiquetas: ["Animación", "2D", "Festival"],
    alt: "Ilustración de una chica sentada en el césped",
  },
  {
    id: "prd-002",
    name: "Lluvia",
    img_portada: "https://i.pinimg.com/736x/17/3d/d0/173dd00a6fb9496bf80b71959d61f69e.jpg",
    year: 2023,
    tipo: "Largometraje",
    etiquetas: ["Dirección de arte", "Color"],
  },
  {
    id: "prd-003",
    name: "Escenarios",
    img_portada: "https://i.pinimg.com/1200x/d6/93/3f/d6933f0a4bf135d3a95602f3b0da8738.jpg",
    year: 2024,
    tipo: "Libro",
    etiquetas: ["Branding", "Motion"],
  },
  {
    id: "prd-004",
    name: "Brujas",
    img_portada: "https://i.pinimg.com/736x/ce/e6/23/cee62385a9f7bba064a4fbcb39289062.jpg",
    year: 2021,
    tipo: "Serie Ficción",
    etiquetas: ["Guion", "Edición"],
  },
  {
    id: "prd-005",
    name: "Brujas",
    img_portada: "https://i.pinimg.com/736x/ce/e6/23/cee62385a9f7bba064a4fbcb39289062.jpg",
    year: 2021,
    tipo: "Serie Ficción",
    etiquetas: ["Guion", "Edición"],
  },
   {
    id: "prd-006",
    name: "Brujas",
    img_portada: "https://i.pinimg.com/736x/ce/e6/23/cee62385a9f7bba064a4fbcb39289062.jpg",
    year: 2021,
    tipo: "Serie Ficción",
    etiquetas: ["Guion", "Edición"],
  },
  {
    id: "prd-007",
    name: "Brujas",
    img_portada: "https://i.pinimg.com/736x/ce/e6/23/cee62385a9f7bba064a4fbcb39289062.jpg",
    year: 2021,
    tipo: "Serie Ficción",
    etiquetas: ["Guion", "Edición"],
  },
];

export default function Producciones() {
  return (
    <ProduccionesContainer
  
      items={PRODUCCIONES}
    />
  );
}