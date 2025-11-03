import React from "react";
import {
  Drawer,
  Box,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import { Link as RouterLink, useLocation } from "react-router-dom";


import logoIcon from "../assets/logo_icon.svg";  
import menuIcon from "../assets/menu_icon.svg";
import closeIcon from "../assets/close_icon.svg";

export const NAV_WIDTH = 72;
const BG = "#F7F3E8";

// Botón genérico para íconos SVG importados
function IconImgButton({ src, alt, onClick, size = 28, ariaLabel }) {
  return (
    <IconButton aria-label={ariaLabel ?? alt} onClick={onClick} sx={{ p: 0.75 }}>
      <Box component="img" src={src} alt={alt} sx={{ width: size, height: size, display: "block" }} />
    </IconButton>
  );
}

export default function NavbarVertical({
  menuItems = [
    { label: "Home", path: "/" },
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

  const MenuList = (
    <List sx={{ py: 1 }}>
      {menuItems.map((it) => {
        const isActive =
          pathname === it.path || (it.path !== "/" && pathname.startsWith(it.path));
        return (
          <ListItemButton
            key={it.label}
            component={RouterLink}
            to={it.path}
            onClick={() => setOpen(false)}
            selected={isActive}
            sx={{
              justifyContent: "center",
              py: 2.2,
              "& .MuiListItemText-primary": {
                fontSize: 18,
                letterSpacing: "0.04em",
                textAlign: "center",
              },
            }}
          >
            <ListItemText primary={it.label} />
          </ListItemButton>
        );
      })}
    </List>
  );

  const FullscreenMenu = (
    <Box sx={{ height: "100dvh", display: "flex", flexDirection: "column", bgcolor: BG }}>
      {/* Top: botón cerrar con tu SVG */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", px: 1, py: 1 }}>
        <IconImgButton
          src={closeIcon}
          alt="cerrar"
          ariaLabel="cerrar menú"
          onClick={() => setOpen(false)}
          size={28}
        />
      </Box>

      {/* Middle */}
      <Box sx={{ flex: 1, display: "grid", placeItems: "center", px: 2, overflowY: "auto" }}>
        <Box sx={{ width: "100%", maxWidth: 420 }}>{MenuList}</Box>
      </Box>

      {/* Bottom: logo fijo abajo */}
      <Box
        component={RouterLink}
        to={logoPath}
        onClick={() => setOpen(false)}
        aria-label="Ir al inicio (logo)"
        sx={{ display: "grid", placeItems: "center", py: 2 }}
      >
        <Box component="img" src={logoSrc} alt={logoAlt} sx={{ width: 36, height: 36 }} />
      </Box>
    </Box>
  );

  return (
    <>
      {/* Barra vertical */}
      {mdUp ? (
        <Drawer
          variant="permanent"
          PaperProps={{
            sx: {
              width: NAV_WIDTH,
              boxSizing: "border-box",
              borderRight: "1px solid rgba(0,0,0,0.1)",
              bgcolor: BG,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              py: 1.25,
            },
          }}
          sx={{
            width: NAV_WIDTH,
            flexShrink: 0,
            "& .MuiDrawer-paper": { width: NAV_WIDTH },
          }}
        >
          {/* Arriba: botón abrir con tu SVG */}
          <IconImgButton
            src={menuIcon}
            alt="menú"
            ariaLabel="abrir menú"
            onClick={() => setOpen(true)}
            size={28}
          />
          <Box sx={{ flex: 1 }} />
          {/* Abajo: logo */}
          <Box component={RouterLink} to={logoPath} aria-label="Ir al inicio (logo)" sx={{ pb: 0.5 }}>
            <Box component="img" src={logoSrc} alt={logoAlt} sx={{ width: 28, height: 28 }} />
          </Box>
        </Drawer>
      ) : (
        // Mobile: riel
        <Box
          sx={{
            position: "fixed",
            left: 0,
            top: 0,
            width: NAV_WIDTH,
            height: "100dvh",
            borderRight: "1px solid rgba(0,0,0,0.1)",
            bgcolor: BG,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            py: 1.25,
            zIndex: (t) => t.zIndex.appBar + 1,
          }}
        >
          <IconImgButton
            src={menuIcon}
            alt="menú"
            ariaLabel="abrir menú"
            onClick={() => setOpen(true)}
            size={28}
          />
          <Box sx={{ flex: 1 }} />
          <Box component={RouterLink} to={logoPath} aria-label="Ir al inicio (logo)" sx={{ pb: 0.5 }}>
            <Box component="img" src={logoSrc} alt={logoAlt} sx={{ width: 28, height: 28 }} />
          </Box>
        </Box>
      )}

      {/* Drawer fullscreen */}
      <Drawer
        anchor="left"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { width: "100%", maxWidth: "100vw", height: "100dvh", bgcolor: BG } }}
        ModalProps={{ keepMounted: true }}
      >
        {FullscreenMenu}
      </Drawer>
    </>
  );
}