import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";

import logoIcon from "../assets/logo_icon.svg";
import logoHoverIcon from "../assets/logo_hover.svg";

/* ───────────────────────────────────────────── */
/* CONFIG */
/* ───────────────────────────────────────────── */

export const NAV_WIDTH = 72;

const BG = "#F7F3E8";
const INK = "#1c1b1b";
const ACCENT = "#9fe897";
const mono = `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`;

const DEFAULT_MENU = [
  { label: "Manifiesto", path: "/manifiesto" },
  { label: "Producciones", path: "/producciones" },
  { label: "Servicios", path: "/servicios" },
  { label: "Nosotros", path: "/nosotros" },
  { label: "Notas", path: "/notes" },
];

/* ───────────────────────────────────────────── */
/* TOGGLE BUTTON */
/* ───────────────────────────────────────────── */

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
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        borderRadius: "999px",
        outline: "none",
        position: "relative",
        "&:hover": { filter: "brightness(0.9)" },
        ...sx,
      }}
    >
      {/* dots */}
      <Box
        sx={{
          position: "relative",
          width: size,
          height: size / 2.2,
          display: "flex",
          gap: `${gap}px`,
          opacity: open ? 0 : 1,
          transform: open ? "scale(.75)" : "scale(1)",
          transition: "opacity 220ms ease, transform 260ms cubic-bezier(.2,.8,.2,1)",
        }}
      >
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            sx={{
              width: dot,
              height: dot,
              borderRadius: "999px",
              backgroundColor: color,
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
            opacity: open ? 1 : 0,
            transition:
              "opacity 200ms ease, transform 280ms cubic-bezier(.2,.8,.2,1)",
          },
          "&::before": {
            transform: open
              ? "translate(-50%, -50%) rotate(45deg)"
              : "translate(-50%, -50%) rotate(0deg) scaleX(0)",
          },
          "&::after": {
            transform: open
              ? "translate(-50%, -50%) rotate(-45deg)"
              : "translate(-50%, -50%) rotate(0deg) scaleX(0)",
          },
        }}
      />
    </Box>
  );
}

/* ───────────────────────────────────────────── */
/* NAVBAR */
/* ───────────────────────────────────────────── */

export default function NavbarVertical({
  menuItems = DEFAULT_MENU,
  logoPath = "/",
  logoSrc = logoIcon,
  logoAlt = "Logo",
}) {
  const theme = useTheme();
  const mdUp = useMediaQuery(theme.breakpoints.up("md"));
  const { pathname } = useLocation();
  const [open, setOpen] = React.useState(false);

  const toggle = () => setOpen((v) => !v);
  const close = () => setOpen(false);

  const currentLabel = React.useMemo(() => {
    const hit = menuItems.find(
      (mi) => pathname === mi.path || pathname.startsWith(mi.path + "/")
    );
    return hit?.label ?? "Home";
  }, [pathname, menuItems]);

  /* ───── Rail fijo ───── */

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
        justifyContent: "space-between",
        pt: 2,
        pl: 2,
        pb: 1.5,
        zIndex: (t) => t.zIndex.modal + 400,
      }}
    >
      {/* top */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <ToggleMenuButton open={open} onClick={toggle} />

        {!mdUp && (
          <Box
            sx={{
              fontFamily: mono,
              fontSize: 16,
              letterSpacing: "0.06em",
              color: INK,
              userSelect: "none",
            }}
          >
            {currentLabel}
          </Box>
        )}
      </Box>

      {/* label desktop */}
      {mdUp && (
        <Box
          sx={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            fontFamily: mono,
            fontSize: 14,
            letterSpacing: "0.06em",
            color: INK,
            opacity: 0.9,
            ml: 1,
          }}
        >
          {currentLabel}
        </Box>
      )}

      {/* logo */}
      <Box
        component={RouterLink}
        to={logoPath}
        onClick={close}
        sx={{
          position: "relative",
          width: 50,
          height: 50,
          "&:hover .logo-base": { opacity: 0 },
          "&:hover .logo-hover": { opacity: 1 },
        }}
      >
        <Box
          component="img"
          src={logoSrc}
          alt={logoAlt}
          className="logo-base"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            transition: "opacity 160ms ease",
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
            opacity: 0,
            transition: "opacity 160ms ease",
          }}
        />
      </Box>
    </Box>
  );

  /* ───── Overlay desktop ───── */

  const DesktopOverlay =
    open && mdUp && (
      <>
        <Box
          onClick={close}
          sx={{
            position: "fixed",
            inset: 0,
            zIndex: (t) => t.zIndex.modal + 1,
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
          }}
        >
         {menuItems.map((it) => {
          const isActive =
            it.path &&
            (pathname === it.path || pathname.startsWith(it.path + "/"));

          const label = isActive ? `(${it.label})` : it.label;

          const isAction = typeof it.action === "function";

          return (
            <Box
              key={it.label}
              component={isAction ? "button" : RouterLink}
              type={isAction ? "button" : undefined}
              to={!isAction ? it.path : undefined}
              onClick={() => {
                if (isAction) it.action();
                close();
              }}
              sx={{
                all: "unset",
                cursor: "pointer",
                fontFamily: mono,
                fontSize: 28,
                color: INK,
                fontWeight: isActive ? 700 : 400,
                "&:hover": {
                  color: ACCENT,
                  fontWeight: 700,
                },
              }}
            >
                {label}
              </Box>
            );
})}
        </Box>
      </>
    );

  /* ───── Mobile full screen ───── */

  const MobileFullScreen =
    open && !mdUp && (
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          zIndex: (t) => t.zIndex.modal + 2,
          bgcolor: BG,
          pl: `${NAV_WIDTH + 16}px`,
          pt: 2,
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {menuItems.map((it) => {
                const isActive =
                  it.path &&
                  (pathname === it.path || pathname.startsWith(it.path + "/"));

                const label = isActive ? `(${it.label})` : it.label;

                const isAction = typeof it.action === "function";

                return (
                  <Box
                    key={it.label}
                    component={isAction ? "button" : RouterLink}
                    type={isAction ? "button" : undefined}
                    to={!isAction ? it.path : undefined}
                    onClick={() => {
                      if (isAction) it.action();
                      close();
                    }}
                    sx={{
                      all: "unset",
                      cursor: "pointer",
                      fontFamily: mono,
                      fontSize: 28,
                      color: INK,
                      fontWeight: isActive ? 700 : 400,
                      "&:hover": {
                        color: ACCENT,
                        fontWeight: 700,
                      },
                    }}
                  >
                    {label}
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