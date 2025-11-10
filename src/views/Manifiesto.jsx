import * as React from "react";
import ManifiestoContainer from "../components/ManifiestoContainer";

import Ojo from "../assets/ojo.svg";
import Corazon from "../assets/corazon.svg";

import FloatingRepelText from "../components/FloatingRepelText";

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

  const POEM_P1 = `
    Querer es un verbo con dobleces. 
    No tan liso, 
    no tan plano
    como suena. 
    Cuando el cielo está nublado 
    hay quien dice:
    «Quiere llover», 
    aunque no tenga el menor sentido,
    porque solo las locas
    quieren correr bajo la lluvia. 
    Quiere la que desea,
    la que tiene la voluntad de lograr algo
    y la que quiere pasivamente desde lejos. 
    La que pretende: 
    quiere. 
    La que procura: 
    quiere. 
    La que oculta: 
    quiere. 
  `;

  const POEM_P2 = `
                      La que provoca quiere un golpe ajeno. 
                      La que pasa por una pena de amor quiere llorar,
                      pero no quiere eso, por supuesto.
                      Nada es querido por la austera. 
                      Todo, por la ambiciosa.
                      La mujer amable: 
                      ¡tan querida!  
                      Pero también 
                      la del comentario mal intencionado: 
                      ¡tan querida! 
  `;

  const TEXT_P3 = "tan querida!";

  const POEM_P4 = `
    Es querida la puta 
    y la novia 
    y la esposa 
    y la monja 
    y la madre 
    y la hija.  
    Y la tristeza 
    y la alegría
    y la gata vieja de la casa.
    Es querida la casi amada 
    y la que es amada intensamente. 
    Querida: somos. 
    Pero nos reconocemos encartadas en esa posición.
    Queremos, mejor.
    Queremos mucho. 
    Son queridas, por nosotras, las películas. 
    Queridas las series. 
    Queridas las historias.
    `;

  const ASSETS = {
    ojo: Ojo,
    corazon: Corazon,
  };

  

  return (
    <ManifiestoContainer
      controller={controller}
      themeColors={themeColors}
      poems={{ p1: POEM_P1, p2: POEM_P2, p4: POEM_P4 }}
      assets={ASSETS}
      sizes={{ splitWidth: 600, gutterX: { xs: 2, md: 6 } }}
      page3Node={
        <FloatingRepelText
          text="¡tan querida!"
          fontSize="clamp(28px,6vw,72px)"
          letterGap={6}
          spring={0.08}
          damping={0.86}
          float={0.35}
          radius={140}
          strength={1800}
        />
      }
    />
  )
}