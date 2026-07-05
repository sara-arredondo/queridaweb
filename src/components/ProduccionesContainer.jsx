import * as React from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import { useOutletContext } from "react-router-dom";

import { useProduccionesFilter } from "../hooks/useProduccionesFilter";
import { useProjects } from "../hooks/useProjects";

import ProduccionesFilters from "./ProduccionesFilters";
import ProduccionesMobileList from "./ProduccionesMobileList";
import ProduccionesDesktopList from "./ProduccionesDesktopList";

export default function ProduccionesContainer() {

  const {
    projects,
    loading,
    error,
  } = useProjects();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // estado del menú general (Layout)
  const { isMenuOpen } = useOutletContext() ?? {};

  // estado filtros mobile
  const [openFilters, setOpenFilters] = React.useState(false);

  // cerrar filtros cuando:
  // - pasamos a desktop
  // - se abre el menú general
  React.useEffect(() => {
    if (!isMobile || isMenuOpen) {
      setOpenFilters(false);
    }
  }, [isMobile, isMenuOpen]);

  // lógica de filtros (pura)
  const {
    filters,
    activeFilter,
    setActiveFilter,
    filteredItems,
  } = useProduccionesFilter(projects);

  console.log("Projects:", projects);
  console.log("Filtered:", filteredItems);
  console.log("Loading:", loading);
  console.log("Error:", error);

  return (
    <Box
      component="section"
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#F7F3E8",
      }}
    >
      {/* FILTROS */}
      <ProduccionesFilters
        isMobile={isMobile}
        isMenuOpen={isMenuOpen}
        open={openFilters}
        onToggle={() => setOpenFilters(v => !v)}
        onClose={() => setOpenFilters(false)}
        filters={filters}
        activeFilter={activeFilter}
        onChange={setActiveFilter}
      />

      {/* LISTA */}
      {isMobile ? (
        <ProduccionesMobileList items={filteredItems} />
      ) : (
        <ProduccionesDesktopList items={filteredItems} />
      )}
    </Box>
  );
}