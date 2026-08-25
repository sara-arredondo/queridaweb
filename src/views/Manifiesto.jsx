import * as React from "react";
import ManifiestoContainer from "../components/ManifiestoContainer";

import Ojo from "../assets/ojo.svg";
import Corazon from "../assets/corazon.svg";

import FloatingRepelText from "../components/FloatingRepelText";

export default function Manifiesto() {
  
  // Ajustes de inercia/snap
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
                      
  `;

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

  const texto_manifiesto_mobile = `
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

  
  // Props compartidos de la animación flotante (desktop y mobile)
  const repelProps = {
    letterGap: 0,

    // Más smooth
    spring: 18,         // ↓ un poco el resorte
    damping: 9.5,       // ↑ amortiguación = movimiento sedoso
    floatAmp: 10,       // ↓ flotación base
    floatSpeed: 0.45,   // ↓ velocidad de flotación

    // Repulsión más controlada
    radius: 240,
    strength: 22000,    // ↓ menos “patada”
    maxAccel: 9000,      // ↓ acel. máxima
    maxVel: 800,        // ↓ velocidad máxima

    // Auto-orden
    settleDelay: 1.0,
    settleBoost: 2.3,
    settleDampBoost: 2.1,
    activityFade: 4.0,

    // Modo caos (cuando mueves rápido): menos velocidad y menos “explosión”
    chaosSpeed: 900,
    chaosStrengthBoost: 1.4,
    chaosAccelBoost: 2,
    chaosVelBoost: 0.6,
    chaosSpringScale: 0.65,
    chaosDampingDrop: 1.6,
  };

  return (
    <ManifiestoContainer
      controller={controller}
      themeColors={themeColors}
      poems={{
        p1: POEM_P1,
        p2: POEM_P2,
        p4: POEM_P4,
        // Mobile: sin sangría (se quita la indentación de cada línea para
        // evitar que el wrap automático rompa la alineación en pantallas chicas)
        p5: texto_manifiesto_mobile.replace(/^[ \t]+/gm, ""),
      }}
      assets={ASSETS}
      sizes={{ splitWidth: 600, gutterX: { xs: 2, md: 6 } }}
      page3Node={<FloatingRepelText text="Queridas las historias" {...repelProps} />}
      page3NodeMobile={
        <FloatingRepelText text={"Queridas\nlas historias"} {...repelProps} />
      }
    />
  )
}