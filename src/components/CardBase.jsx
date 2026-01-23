import * as React from "react";
import { Box } from "@mui/material";

/* ========= PATH del contenedor (card + pestaña) ========= */
const CARD_D =
  "M581.73,472.62l-68.19-43.61V.5H.5v759.99c0,10.19,8.26,18.45,18.45,18.45h557.41c11.36,0,20.57-9.21,20.57-20.57v-257.99c0-11.24-5.73-21.71-15.2-27.77h0Z";

/* ViewBox */
const VB_W = 600;
const VB_H = 800;

/* === Centro de la pestaña === */
const TAB_SEAM_X = 513.54;
const TAB_RIGHT_INNER = VB_W - 22;
const TAB_CX = (TAB_SEAM_X + TAB_RIGHT_INNER) / 2;
const TAB_CY = 620;
const TAB_FS = 24;

/* Debug */
const SHOW_GUIDES = false;

/* ========= STYLES ========= */
const styles = {
  root: {
    width: "100%",
    aspectRatio: `${VB_W} / ${VB_H}`,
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
    borderRadius: "18px",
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
    fill: "#",
  },
};

export default function CardBase({
  name,
  img_portada,
  year,
  tipo,
  categoria: categoriaProp,
  director,
  etiquetas = [],
  alt = "",
}) {
  const uid = React.useId();
  const [broken, setBroken] = React.useState(false);

  const categoria = categoriaProp ?? tipo ?? "";
  const dirText =
    director && String(director).trim() ? director : "—";

  return (
    <Box sx={styles.root}>
      <svg
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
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

        {/* Contenido */}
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
                    src={img_portada}
                    alt={alt || `${tipo ?? "Producción"} ${year ?? ""}`}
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
                    {etiquetas.length
                      ? etiquetas
                          .map((t) => `(${String(t).toLowerCase()})`)
                          .join(" ")
                      : "\u00A0"}
                  </div>
                  <div style={styles.year}>{year}</div>
                </div>

                <div style={styles.separator}>—</div>
                <div style={styles.title}>{name}</div>
                <div style={styles.category}>{categoria}</div>
              </div>
            </div>
          </div>
        </foreignObject>

        {/* Texto de pestaña */}
        <g clipPath={`url(#${uid}-clip)`}>
          {SHOW_GUIDES && (
            <>
              <line
                x1={TAB_SEAM_X}
                y1="0"
                x2={TAB_SEAM_X}
                y2={VB_H}
                stroke="rgba(255,0,0,.35)"
              />
              <circle
                cx={TAB_CX}
                cy={TAB_CY}
                r="6"
                fill="red"
                opacity=".6"
              />
            </>
          )}
          <text
            x={TAB_CX}
            y={TAB_CY}
            textAnchor="middle"
            dominantBaseline="middle"
            transform={`rotate(90 ${TAB_CX} ${TAB_CY})`}
            style={styles.tabText}
          >
            {name}
          </text>
        </g>
      </svg>
    </Box>
  );
}