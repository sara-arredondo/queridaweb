import React from "react";
import ProduccionesContainer from "../components/ProduccionesContainer";

import { db } from "../lib/firebase";

console.log("DB:", db);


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
    img_portada: "https://i.pinimg.com/736x/86/e7/de/86e7de08473c9dd59b1a55efccaebf00.jpg",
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
    img_portada: "https://i.pinimg.com/1200x/41/0a/d1/410ad1d15c20bd53d42b733452380228.jpg",
    year: 2021,
    tipo: "Serie Ficción",
    etiquetas: ["Guion", "Edición"],
  },
  {
    id: "prd-006",
    name: "Brujas",
    img_portada: "https://i.pinimg.com/1200x/2d/f3/af/2df3af363af6afbbb21f4d8787b7cfa8.jpg",
    year: 2021,
    tipo: "Serie Ficción",
    etiquetas: ["Guion", "Edición"],
  },
  {
    id: "prd-007",
    name: "Brujas",
    img_portada: "https://i.pinimg.com/1200x/29/f3/21/29f3211b5b5a3de92aeb89d74e589bd8.jpg",
    year: 2021,
    tipo: "Serie Ficción",
    etiquetas: ["Guion", "Edición"],
  },
  {
    id: "prd-008",
    name: "Brujas",
    img_portada: "https://i.pinimg.com/1200x/29/f3/21/29f3211b5b5a3de92aeb89d74e589bd8.jpg",
    year: 2021,
    tipo: "Serie Ficción",
    etiquetas: ["Guion", "Edición"],
  },
  {
    id: "prd-009",
    name: "Brujas",
    img_portada: "https://i.pinimg.com/1200x/29/f3/21/29f3211b5b5a3de92aeb89d74e589bd8.jpg",
    year: 2021,
    tipo: "Serie Ficción",
    etiquetas: ["Guion", "Edición"],
  },
  {
    id: "prd-010",
    name: "Brujas",
    img_portada: "https://i.pinimg.com/1200x/29/f3/21/29f3211b5b5a3de92aeb89d74e589bd8.jpg",
    year: 2021,
    tipo: "Serie Ficción",
    etiquetas: ["Guion", "Edición"],
  },
  {
    id: "prd-009",
    name: "Brujas",
    img_portada: "https://i.pinimg.com/1200x/29/f3/21/29f3211b5b5a3de92aeb89d74e589bd8.jpg",
    year: 2021,
    tipo: "Serie Ficción",
    etiquetas: ["Guion", "Edición"],
  },
  {
    id: "prd-010",
    name: "Brujas",
    img_portada: "https://i.pinimg.com/1200x/29/f3/21/29f3211b5b5a3de92aeb89d74e589bd8.jpg",
    year: 2021,
    tipo: "Serie Ficción",
    etiquetas: ["Guion", "Edición"],
  },
    {
    id: "prd-009",
    name: "Brujas",
    img_portada: "https://i.pinimg.com/1200x/29/f3/21/29f3211b5b5a3de92aeb89d74e589bd8.jpg",
    year: 2021,
    tipo: "Serie Ficción",
    etiquetas: ["Guion", "Edición"],
  },
  {
    id: "prd-010",
    name: "Brujas",
    img_portada: "https://i.pinimg.com/1200x/29/f3/21/29f3211b5b5a3de92aeb89d74e589bd8.jpg",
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