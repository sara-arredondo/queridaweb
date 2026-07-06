import React from "react";
import { Box } from "@mui/material";

import menuIcon from "../assets/menu_icon.svg";
import filterIcon from "../assets/filter_icon.svg";
import closeIcon from "../assets/close_icon.svg";

const INK = "#1c1b1b";

/**
 * ToggleMenuButton
 *
 * Props:
 * - open: boolean
 * - onToggle: () => void
 * - size?: number (default 28)
 * - sx?: object
 * - variant?: "menu" | "filter"
 * - renderIcon?: () => ReactNode
 *
 * NOTA:
 * - No decide mobile / desktop
 * - Usa SOLO iconos locales (assets)
 */
export default function ToggleMenuButton({
  open,
  onToggle,
  size = 28,
  sx,
  variant = "menu",
  renderIcon,
}) {
  /* ───────── Selector de icono ───────── */

  const baseIcon =
    variant === "filter"
      ? filterIcon
      : menuIcon;

  const iconSrc = open ? closeIcon : baseIcon;

  const Icon = renderIcon ? (
    renderIcon({ open, size })
  ) : (
    <Box
      component="img"
      src={iconSrc}
      alt=""
      sx={{
        width: size,
        height: size,
        pointerEvents: "none",
        opacity: 1,
        transform: open ? "scale(0.95)" : "scale(1)",
        transition: "transform 260ms cubic-bezier(.2,.8,.2,1)",
      }}
    />
  );

  return (
    <Box
      role="button"
      aria-label={open ? "cerrar" : "abrir"}
      tabIndex={0}
      onClick={onToggle}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && onToggle?.()
      }
      sx={{
        width: size + 12,
        height: size + 12,
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        borderRadius: "999px",
        position: "relative",
        "&:hover": {
          filter: "brightness(0.9)",
        },
        ...sx,
      }}
    >
      {Icon}
    </Box>
  );
}