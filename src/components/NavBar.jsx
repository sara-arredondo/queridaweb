import React from "react";
import { Box } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import ToggleMenuButton from "./ToggleMenuButton";

import logoBase from "../assets/logo_icon.svg";
import logoHover from "../assets/logo_hover.svg";

export const NAV_WIDTH = 72;

const BG = "#F7F3E8";
const INK = "#1c1b1b";
const ACCENT = "#9fe897";
const mono = `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`;

export default function NavBar({
  isOpen,
  isDesktop,
  currentLabel,
  pathname,
  onToggle,
  onClose,
  menuItems = [],
  logoPath = "/",
  logoAlt = "Logo",
}) {
  return (
    <>
      {/* ───── Rail ───── */}
      <Box
        sx={{
          position: "fixed",
          left: 0,
          top: 0,
          width: isDesktop ? NAV_WIDTH : "auto",
          height: "100dvh",
          bgcolor: isDesktop ? BG : "transparent",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          pt: 2,
          pl: 2,
          pb: 1.5,
          zIndex: (t) => t.zIndex.modal + 400,
        }}
      >
        {/* Toggle menu — SIEMPRE visible */}
        <ToggleMenuButton
          open={isOpen}
          onToggle={onToggle}
        />

        {/* Label desktop */}
        {isDesktop && (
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

        {/* Logo */}
        <Box
          component={RouterLink}
          to={logoPath}
          onClick={onClose}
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
            src={logoBase}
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
            src={logoHover}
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

      {/* ───── Overlay desktop ───── */}
      {isOpen && isDesktop && (
        <>
          <Box
            onClick={onClose}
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
                pathname === it.path ||
                pathname.startsWith(it.path + "/");

              return (
                <Box
                  key={it.label}
                  component={RouterLink}
                  to={it.path}
                  onClick={onClose}
                  sx={{
                    all: "unset",
                    cursor: "pointer",
                    fontFamily: mono,
                    fontSize: 28,
                    fontWeight: isActive ? 700 : 400,
                    color: INK,
                    "&:hover": {
                      color: ACCENT,
                      fontWeight: 700,
                    },
                  }}
                >
                  {isActive ? `(${it.label})` : it.label}
                </Box>
              );
            })}
          </Box>
        </>
      )}

      {/* ───── Mobile fullscreen ───── */}
      {isOpen && !isDesktop && (
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            zIndex: (t) => t.zIndex.modal + 2,
            bgcolor: BG,
            pl: `${NAV_WIDTH + 16}px`,
            pt: 2,
          }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
              alignItems: "flex-end",
              mr: 5,
            }}
          >
            {menuItems.map((it) => {
              const isActive =
                pathname === it.path ||
                pathname.startsWith(it.path + "/");

              return (
                <Box
                  key={it.label}
                  component={RouterLink}
                  to={it.path}
                  onClick={onClose}
                  sx={{
                    all: "unset",
                    cursor: "pointer",
                    fontFamily: mono,
                    fontSize: 28,
                    color: isActive ? ACCENT : INK,
                    fontWeight: isActive ? 700 : 400,
                  }}
                >
                  {isActive ? `(${it.label})` : it.label}
                </Box>
              );
            })}
          </Box>
        </Box>
      )}
    </>
  );
}