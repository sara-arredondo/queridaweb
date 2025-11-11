import * as React from "react";
import { Box } from "@mui/material";

/* ========= PATH del contenedor (card + pestaña) ========= */
const CARD_D =
  "M581.73,472.62l-68.19-43.61V.5H.5v759.99c0,10.19,8.26,18.45,18.45,18.45h557.41c11.36,0,20.57-9.21,20.57-20.57v-257.99c0-11.24-5.73-21.71-15.2-27.77h0Z";

/* ViewBox del path (ajusta si cambia tu `d`) */
const VB_W = 600;
const VB_H = 800;

/* === Centro de la pestaña derivado del path ===
   - La “costura” card/pestaña es el X de la orden V del path ≈ 513.54
   - El borde derecho útil lo fijamos un poco antes del 600 para no pegarlo al borde.
*/
const TAB_SEAM_X = 513.54;          // x donde comienza la pestaña (desde el path)
const TAB_RIGHT_INNER = VB_W - 22;  // “borde interior” de la pestaña (margen de seguridad)
const TAB_CX = (TAB_SEAM_X + TAB_RIGHT_INNER) / 2; // centro X real de la pestaña
const TAB_CY = 620;              // y del primer punto del path (es la mitad vertical de la pestaña)
const TAB_FS = 24;                  // tamaño del nombre

/* Activa esto en true para ver guías de depuración */
const SHOW_GUIDES = false;

export default function CardBase({
  name,
  img_portada,
  year,
  tipo,
  etiquetas = [],
  alt = "",
}) {
  const uid = React.useId();
  const [broken, setBroken] = React.useState(false);

  return (
    <Box sx={{ width: "100%", aspectRatio: `${VB_W} / ${VB_H}`, display: "block" }}>
      <svg
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
      >
      <defs>
            {/* Filtro amplio y en coordenadas absolutas para que no se recorte */}
            <filter
              id={`${uid}-shadow`}
              filterUnits="userSpaceOnUse"
              x={-160}
              y={-120}
              width={VB_W + 320}
              height={VB_H + 240}
              colorInterpolationFilters="sRGB"
            >
              {/* --- Sombra "tallada" para seguir la curva del path --- */}
              {/* Blur elíptico del alfa de la figura */}
              <feGaussianBlur in="SourceAlpha" stdDeviation="8 4" result="blur" />
              {/* Desplazamiento MUY pequeño (poca cola hacia derecha/abajo) */}
              <feOffset in="blur" dx="4" dy="2" result="offset" />
              {/* Restar la figura: queda solo el halo EXTERIOR (sigue la curva) */}
              <feComposite in="offset" in2="SourceAlpha" operator="out" result="outer" />
              {/* Opacidad baja = sombra sutil */}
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
              {/* Mezcla final con el gráfico */}
              <feMerge>
                <feMergeNode in="shadow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <clipPath id={`${uid}-clip`}>
              <path d={CARD_D} />
            </clipPath>
          </defs>


        {/* Fondo (única forma visible) */}
        <g filter={`url(#${uid}-shadow)`}>
          <path d={CARD_D} fill="#F7F3E8" stroke="rgba(0,0,0,.06)" />
        </g>

        {/* Contenido recortado por la forma */}
        <foreignObject x="0" y="0" width={VB_W} height={VB_H} clipPath={`url(#${uid}-clip)`}>
          <div
            xmlns="http://www.w3.org/1999/xhtml"
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              color: "#1c1b1b",
              fontFamily: '"Courier Prime", ui-monospace, Menlo, Consolas, monospace',
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                padding: "24px",
                paddingRight: "140px", // reserva para no chocar con la pestaña
                gap: "16px",
              }}
            >
              <div
                style={{
                  borderRadius: "18px",
                  outline: "1px solid rgba(0,0,0,.12)",
                  background: "#F7F3E8",
                  overflow: "hidden",
                  aspectRatio: "3 / 4",
                  flex: "0 0 auto",
                }}
              >
                {broken ? (
                  <div
                    style={{
                      display: "grid",
                      placeItems: "center",
                      width: "100%",
                      height: "100%",
                      background: "rgba(0,0,0,.08)",
                      color: "rgba(0,0,0,.55)",
                      fontSize: 14,
                    }}
                  >
                    Sin imagen
                  </div>
                ) : (
                  <img
                    src={img_portada}
                    alt={alt || `${tipo ?? "Producción"} ${year ?? ""}`}
                    onError={() => setBroken(true)}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                )}
              </div>

              <div>
                <div style={{ fontSize: 15, lineHeight: 1, marginBottom: 8 }}>{year}</div>
                <div style={{ fontSize: 18, lineHeight: 1.15, fontWeight: 700, marginBottom: 10 }}>
                  {tipo}
                </div>
                {!!etiquetas.length && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {etiquetas.map((t) => (
                      <span
                        key={t}
                        style={{
                          padding: "2px 8px",
                          borderRadius: 999,
                          background: "rgba(0,0,0,.06)",
                          fontSize: 11,
                          color: "rgba(0,0,0,.85)",
                          fontWeight: 500,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </foreignObject>

        {/* Nombre centrado en la pestaña (mismo SVG) */}
        <g clipPath={`url(#${uid}-clip)`}>
          {/* Guías opcionales para ajustar fino */}
          {SHOW_GUIDES && (
            <>
              <line
                x1={TAB_SEAM_X}
                y1="0"
                x2={TAB_SEAM_X}
                y2={VB_H}
                stroke="rgba(255,0,0,.35)"
                strokeWidth="1"
              />
              <circle cx={TAB_CX} cy={TAB_CY} r="6" fill="red" opacity=".6" />
            </>
          )}

          <text
            x={TAB_CX}
            y={TAB_CY}
            textAnchor="middle"
            dominantBaseline="middle"
            transform={`rotate(90 ${TAB_CX} ${TAB_CY})`}
            style={{
              fontFamily: '"Courier Prime", ui-monospace, Menlo, Consolas, monospace',
              fontSize: TAB_FS,
              letterSpacing: ".06em",
              fill: "rgba(0,0,0,.92)",
            }}
          >
            {name}
          </text>
        </g>
      </svg>
    </Box>
  );
}