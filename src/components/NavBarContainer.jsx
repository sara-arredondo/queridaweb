import React from "react";
import { useTheme, useMediaQuery } from "@mui/material";
import { useLocation } from "react-router-dom";
import NavBar from "./NavBar";

export default function NavBarContainer({
  isOpen,
  onToggle,
  onClose,
  menuItems = [],
  logoPath,
  logoAlt,
}) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const { pathname } = useLocation();

  const currentLabel = React.useMemo(() => {
    const hit = menuItems.find(
      (mi) => pathname === mi.path || pathname.startsWith(mi.path + "/")
    );
    return hit?.label ?? "Home";
  }, [pathname, menuItems]);

  return (
    <NavBar
      isOpen={isOpen}
      isDesktop={isDesktop}
      currentLabel={currentLabel}
      pathname={pathname}
      onToggle={onToggle}
      onClose={onClose}
      menuItems={menuItems}
      logoPath={logoPath}
      logoAlt={logoAlt}
    />
  );
}