import { Box } from "@mui/material";
import Filter from "./Filter";
import ToggleMenuButton from "./ToggleMenuButton";

export default function ProduccionesFilters({
  isMobile,
  isMenuOpen,
  open,
  onToggle,
  onClose,
  filters,
  activeFilter,
  onChange,
}) {
  // -----------------------------
  // DESKTOP
  // -----------------------------
  if (!isMobile) {
    return (
      <Filter
        filters={filters}
        activeFilter={activeFilter}
        onChange={onChange}
      />
    );
  }

  // -----------------------------
  // MOBILE
  // -----------------------------
  return (
    <>
      {/* Toggle */}
      {!isMenuOpen && (
        <Box
          sx={{
            position: "fixed",
            top: 16,
            right: 16,
            zIndex: (t) => t.zIndex.modal + 300,
          }}
        >
          <ToggleMenuButton
            open={open}
            onToggle={onToggle}
            variant="filter"
          />
        </Box>
      )}

      {/* Overlay */}
      {open && !isMenuOpen && (
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            zIndex: (t) => t.zIndex.modal + 200,
            bgcolor: "#F7F3E8",
            pt: 10,
            pr: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 3,
          }}
          onClick={(e) =>
            e.target === e.currentTarget && onClose()
          }
        >
          {filters.map((f) => {
            const active =
              f.value === activeFilter ||
              (activeFilter === "ALL" && f.value === "ALL");

            return (
              <Box
                key={f.value}
                onClick={() => {
                  onChange(f.value);
                  onClose();
                }}
                sx={{
                  cursor: "pointer",
                  fontFamily: '"Courier Prime", monospace',
                  fontSize: 28,
                  fontWeight: active ? 700 : 400,
                  color: active ? "#9fe897" : "#1c1b1b",
                }}
              >
                {active ? `(${f.label})` : f.label}
              </Box>
            );
          })}
        </Box>
      )}
    </>
  );
}