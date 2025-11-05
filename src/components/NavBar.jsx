import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";

import logoIcon from "../assets/logo_icon.svg";
import logoHoverIcon from "../assets/logo_hover.svg";

export const NAV_WIDTH = 72;
const BG = "#F7F3E8";
const INK = "#1c1b1b";
const ACCENT = "#E53935";
const mono = `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`;

/** Botón con 3 puntos → X (morph con CSS) */
function ToggleMenuButton({ open, onClick, size = 28, color = INK, sx }) {
  const dot = Math.max(3, Math.round(size * 0.18));
  const gap = Math.round(size * 0.18);
  const lineW = Math.round(size * 0.78);
  const lineH = Math.max(2, Math.round(size * 0.12));

  return (
    <Box
      role="button"
      aria-label={open ? "cerrar menú" : "abrir menú"}
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick?.()}
      sx={{
        width: size + 8,
        height: size + 8,
        p: 0,
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        borderRadius: "999px",
        outline: "none",
        "&:hover": { filter: "brightness(0.9)" },
        position: "relative",
        ...sx,
      }}
    >
      {/* 3 puntos */}
      <Box
        sx={{
          position: "relative",
          width: size,
          height: size / 2.2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: `${gap}px`,
          transition: "opacity 220ms ease, transform 260ms cubic-bezier(.2,.8,.2,1)",
          opacity: open ? 0 : 1,
          transform: open ? "scale(.75)" : "scale(1)",
        }}
      >
        {Array.from({ length: 3 }).map((_, i) => (
          <Box
            key={i}
            sx={{
              width: dot,
              height: dot,
              borderRadius: "999px",
              backgroundColor: color,
              transition: "transform 260ms cubic-bezier(.2,.8,.2,1)",
            }}
          />
        ))}
      </Box>

      {/* X */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "grid",
          placeItems: "center",
          "&::before, &::after": {
            content: '""',
            position: "absolute",
            width: `${lineW}px`,
            height: `${lineH}px`,
            backgroundColor: color,
            borderRadius: `${lineH}px`,
            left: "50%",
            top: "50%",
            transformOrigin: "center",
            transition:
              "opacity 200ms ease, transform 280ms cubic-bezier(.2,.8,.2,1)",
            opacity: open ? 1 : 0,
          },
          "&::before": {
            transform: open
              ? "translate(-50%, -50%) rotate(45deg) scaleX(1)"
              : "translate(-50%, -50%) rotate(0deg) scaleX(0)",
          },
          "&::after": {
            transform: open
              ? "translate(-50%, -50%) rotate(-45deg) scaleX(1)"
              : "translate(-50%, -50%) rotate(0deg) scaleX(0)",
          },
        }}
      />
    </Box>
  );
}

export default function NavbarVertical({
  menuItems = [
    { label: "Manifiesto", path: "/manifiesto" },
    { label: "Servicios", path: "/servicios" },
    { label: "Producciones", path: "/producciones" },
    { label: "Nosotros", path: "/nosotros" },
    { label: "Notes", path: "/notes" },
  ],
  logoPath = "/",
  logoSrc = logoIcon,
  logoAlt = "Logo",
}) {
  const theme = useTheme();
  const mdUp = useMediaQuery(theme.breakpoints.up("md"));
  const { pathname } = useLocation();
  const [open, setOpen] = React.useState(false);

  // Logo hover "linger" 100ms
  const [logoActive, setLogoActive] = React.useState(false);
  const logoTimeoutRef = React.useRef(null);
  const toggle = () => setOpen((v) => !v);
  const close = () => setOpen(false);
  const handleLogoMouseDown = () => {
    clearTimeout(logoTimeoutRef.current);
    setLogoActive(true);
    logoTimeoutRef.current = setTimeout(() => setLogoActive(false), 100);
  };
  React.useEffect(() => () => clearTimeout(logoTimeoutRef.current), []);

  // Etiqueta actual según ruta
  const currentLabel = React.useMemo(() => {
    const hit = menuItems.find(
      (mi) => pathname === mi.path || (mi.path !== "/" && pathname.startsWith(mi.path))
    );
    return hit?.label ?? "Home";
  }, [pathname, menuItems]);

  /** ==== RAIL FIJO ==== */
  const Rail = (
    <Box
      sx={{
        position: "fixed",
        left: 0,
        top: 0,
        width: NAV_WIDTH,
        height: "100dvh",
        bgcolor: BG,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "space-between",
        pt: 2,
        pl: 2,
        pb: 1.25,
        zIndex: (t) => t.zIndex.modal + 400,
      }}
    >
      {/* Fila superior: botón + etiqueta horizontal (solo mobile) */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, width: "100%" }}>
        <ToggleMenuButton open={open} onClick={toggle} size={28} color={INK} />

        <Box
          sx={{
            display: { xs: "block", md: "none" },
            fontFamily: mono,
            fontSize: 16,
            letterSpacing: "0.06em",
            color: INK,
            opacity: 0.95,
            whiteSpace: "nowrap",
            userSelect: "none",
          }}
        >
          {currentLabel}
        </Box>
      </Box>

      {/* Etiqueta vertical (solo desktop) */}
      <Box
        sx={{
          display: { xs: "none", md: "block" },
          mt: 2,
          ml: 1,
          writingMode: "vertical-rl",
          textOrientation: "mixed",
          transform: "rotate(180deg)",
          fontFamily: mono,
          fontSize: 14,
          letterSpacing: "0.06em",
          color: INK,
          opacity: 0.9,
          userSelect: "none",
        }}
      >
        {currentLabel}
      </Box>

      {/* Logo con hover/focus (solo desktop) + linger 100ms */}
      <Box
        component={RouterLink}
        to={logoPath}
        onClick={close}
        onMouseDown={handleLogoMouseDown}
        aria-label="Ir al inicio (logo)"
        sx={{
          position: "relative",
          display: "inline-block",
          width: { xs: 40, md: 50 },
          height: { xs: 40, md: 50 },
          pb: 0.5,
          [theme.breakpoints.up("md")]: {
            "&:hover .logo-base": { opacity: 0 },
            "&:hover .logo-hover": { opacity: 1 },
            "&:focus-visible .logo-base": { opacity: 0 },
            "&:focus-visible .logo-hover": { opacity: 1 },
          },
        }}
      >
        <Box
          component="img"
          src={logoSrc || logoIcon}
          alt={logoAlt}
          className="logo-base"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            transition: "opacity 160ms ease",
            opacity: logoActive ? 0 : 1,
            display: "block",
          }}
        />
        <Box
          component="img"
          src={logoHoverIcon}
          alt=""
          className="logo-hover"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            transition: "opacity 160ms ease",
            opacity: logoActive ? 1 : 0,
            display: "block",
          }}
        />
      </Box>
    </Box>
  );

  /** ==== OVERLAY ESCRITORIO ==== */
  const DesktopOverlay =
    open && mdUp && (
      <>
        <Box
          onClick={close}
          sx={{
            position: "fixed",
            inset: 0,
            zIndex: (t) => t.zIndex.modal + 1,
            backgroundColor: "transparent",
          }}
        />
        <Box
          sx={{
            position: "fixed",
            left: NAV_WIDTH + 16,
            top: 80,
            zIndex: (t) => t.zIndex.modal + 2,
            display: "flex",
            flexDirection: "column",
            gap: 2.5,
            pointerEvents: "auto",
          }}
        >
          {menuItems.map((it) => {
            const isActive =
              pathname === it.path || (it.path !== "/" && pathname.startsWith(it.path));
            return (
              <Box
                key={it.label}
                component={RouterLink}
                to={it.path}
                onClick={close}
                sx={{
                  position: "relative",
                  width: "fit-content",
                  textDecoration: "none",
                  color: isActive ? ACCENT : INK,
                  fontFamily: mono,
                  fontSize: 28,
                  letterSpacing: "0.04em",
                  px: 1,
                  fontWeight: isActive ? 700 : 400,
                  transition: "color .12s ease, font-weight .12s ease",
                  "&:hover": { color: ACCENT, fontWeight: 700 },
                  "&::before, &::after": {
                    content: '""',
                    opacity: isActive ? 1 : 0,
                    transition: "opacity 120ms ease",
                  },
                  "&::before": {
                    content: '"("',
                    position: "absolute",
                    left: -14,
                    top: 0,
                    color: ACCENT,
                    opacity: isActive ? 1 : 0,
                  },
                  "&::after": {
                    content: '")"',
                    position: "absolute",
                    right: -14,
                    top: 0,
                    color: ACCENT,
                    opacity: isActive ? 1 : 0,
                  },
                  "&:hover::before, &:hover::after": { opacity: 1 },
                }}
              >
                {it.label}
              </Box>
            );
          })}
        </Box>
      </>
    );

  /** ==== MOBILE FULL-SCREEN ==== */
  const MobileFullScreen =
    open && !mdUp && (
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          zIndex: (t) => t.zIndex.modal + 2,
          bgcolor: BG,
          display: "flex",
          flexDirection: "column",
          pl: `${NAV_WIDTH + 16}px`,
          pr: 3,
          pt: 2,
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {menuItems.map((it) => {
            const isActive =
              pathname === it.path || (it.path !== "/" && pathname.startsWith(it.path));
            return (
              <Box
                key={it.label}
                component={RouterLink}
                to={it.path}
                onClick={close}
                sx={{
                  textDecoration: "none",
                  color: isActive ? ACCENT : INK,
                  fontFamily: mono,
                  fontSize: 32,
                  letterSpacing: "0.04em",
                  fontWeight: isActive ? 700 : 400,
                  transition: "color .12s ease, font-weight .12s ease",
                  "&:hover": { fontWeight: 700 },
                }}
              >
                {isActive ? `(${it.label})` : it.label}
              </Box>
            );
          })}
        </Box>
      </Box>
    );

  return (
    <>
      {Rail}
      {DesktopOverlay}
      {MobileFullScreen}
    </>
  );
}




