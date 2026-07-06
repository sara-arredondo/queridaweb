import * as React from "react";
import { Box } from "@mui/material";

import { getProjectPoster } from "../services/imageServices";

/* ========= PATH del contenedor (card + pestaña) ========= */
const CARD_D =
  "M513.04,256.12V0H0v759.99c0,10.19,8.26,18.45,18.45,18.45h557.41c11.36,0,20.57-9.21,20.57-20.57v-430.38c0-11.24-5.73-21.71-15.2-27.77l-68.19-43.6Z";
/* ViewBox original del SVG */
const VB_W = 600;
const VB_H = 800;

/* === Centro de la pestaña === */
const TAB_TEXT_X = 545;
const TAB_TEXT_Y = 730;
const TAB_FS = 18;

/* ========= STYLES ========= */
const styles = {
  root: {
    width: "100%",
    aspectRatio: "3 / 4",      // 👈 AQUÍ se define el tamaño real
    display: "block",
  },

  svg: {
    width: "100%",
    height: "100%",
    display: "block",
  },

  foRoot: {
    position: "relative",
    width: "100%",
    height: "100%",
    color: "#1c1b1b",
    fontFamily:
      '"Courier Prime", ui-monospace, Menlo, Consolas, monospace',
    boxSizing: "border-box",
  },

  content: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    padding: "24px",
    paddingRight: "140px",
    gap: "16px",
  },

  imageWrapper: {
    borderRadius: "0px",
    outline: "1px solid rgba(0,0,0,.12)",
    background: "#F7F3E8",
    overflow: "hidden",
    aspectRatio: "3 / 4",
    flex: "0 0 auto",
  },

  imageFallback: {
    display: "grid",
    placeItems: "center",
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,.08)",
    color: "rgba(0,0,0,.55)",
    fontSize: 14,
  },

  metaRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 12,
    marginBottom: 8,
  },

  etiquetas: {
    fontSize: 14,
    color: "#1c1b1b",
    letterSpacing: "0.01em",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },

  year: {
    fontSize: 15,
  },

  separator: {
    fontWeight: 700,
    fontSize: 20,
    marginTop: 30,
  },

  title: {
    fontWeight: 700,
    fontSize: 20,
    marginBottom: 4,
  },

  category: {
    fontSize: 18,
  },

  tabText: {
    fontFamily:
      '"Courier Prime", ui-monospace, Menlo, Consolas, monospace',
    fontSize: TAB_FS,
    letterSpacing: ".06em",
    fill: "#1c1b1b",
  },
};

export default function CardBase({project, onClick}) {

  const {
    title,
    slug,
    releaseYear,
    duration,
    type,
    genre,
    country,
    status,
    id,
  } = project;

  console.log(project)

 const metadata = [
    type,
    genre,
    releaseYear,
  ]
    .filter(Boolean)
    .join(" / ");

  const poster = getProjectPoster(slug);

  const uid = React.useId();
  const [broken, setBroken] = React.useState(false);

  const projectNumber = String(id).padStart(2, "0");


  return (
    <Box 
    onClick={onClick}
     sx={{
    ...styles.root,
    cursor: "pointer",
    }}>
      <svg
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="xMidYMid meet"
        style={styles.svg}
      >
        <defs>
          <filter
            id={`${uid}-shadow`}
            filterUnits="userSpaceOnUse"
            x={-160}
            y={-120}
            width={VB_W + 320}
            height={VB_H + 240}
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur
              in="SourceAlpha"
              stdDeviation="8 4"
              result="blur"
            />
            <feOffset in="blur" dx="4" dy="2" result="offset" />
            <feComposite
              in="offset"
              in2="SourceAlpha"
              operator="out"
              result="outer"
            />
            <feColorMatrix
              in="outer"
              type="matrix"
              values="
                0 0 0 0 0
                0 0 0 0 0
                0 0 0 0 0
                0 0 0 0.12 0"
              result="shadow"
            />
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <clipPath id={`${uid}-clip`}>
            <path d={CARD_D} />
          </clipPath>
        </defs>

        {/* Fondo */}
        <g filter={`url(#${uid}-shadow)`}>
          <path d={CARD_D} fill="#F7F3E8" stroke="rgba(0,0,0,.06)" />
        </g>

        {/* Contenido HTML */}
        <foreignObject
          x="0"
          y="0"
          width={VB_W}
          height={VB_H}
          clipPath={`url(#${uid}-clip)`}
        >
          <div xmlns="http://www.w3.org/1999/xhtml" style={styles.foRoot}>
            <div style={styles.content}>
              {/* Imagen */}
              <div style={styles.imageWrapper}>
                {broken ? (
                  <div style={styles.imageFallback}>Sin imagen</div>
                ) : (
                  <img
                      src={poster}
                      alt={title}
                      onError={() => setBroken(true)}
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                  />
                )}
              </div>

              {/* Texto */}
              <div style={{ fontSize: 16, lineHeight: 1.42 }}>
                <div style={styles.metaRow}>
                  <div style={styles.etiquetas}>
                    {metadata}
                  </div>
                </div>

                <div style={styles.separator}>—</div>
                <div style={styles.title}>{title}</div>
              </div>
            </div>
          </div>
        </foreignObject>

        {/* Texto de pestaña */}
        <g clipPath={`url(#${uid}-clip)`}>
          <text
           x={TAB_TEXT_X}
            y={TAB_TEXT_Y}
            textAnchor="start"
            dominantBaseline="hanging"
            transform={`rotate(-90 ${TAB_TEXT_X} ${TAB_TEXT_Y})`}
            style={styles.tabText}
          >
            {`${projectNumber}  |  ${title}`}
          </text>
        </g>
      </svg>
    </Box>
  );
}
