import { Box } from "@mui/material";
import CardBase from "./CardBase";

import { useNavigate } from "react-router-dom";

export default function ProduccionesMobileList({
  items = [],
  filters = [],
  activeFilter,
  onChangeFilter,
}) {

  const navigate = useNavigate();


  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        p: 2,
      }}
    >
      {/* =====================
          FILTROS MOBILE
         ===================== */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          overflowX: "auto",
          pb: 1,
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {filters.map((f) => {
          const active =
            f.value === activeFilter ||
            (activeFilter === "ALL" && f.value === "ALL");

          return (
            <Box
              key={f.value}
              onClick={() => onChangeFilter(f.value)}
              sx={{
                flexShrink: 0,
                cursor: "pointer",
                px: 2,
                py: 1,
                borderRadius: 999,
                fontFamily: '"Courier Prime", monospace',
                fontSize: 14,
                whiteSpace: "nowrap",
                border: "1px solid",
                borderColor: active ? "#9fe897" : "#1c1b1b",
                color: active ? "#9fe897" : "#1c1b1b",
              }}
            >
              {f.label}
            </Box>
          );
        })}
      </Box>

      {/* =====================
          LISTA DE CARDS
         ===================== */}
      <Box
        component="ul"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        {items.map((item) => (
          <Box
            key={item.id}
            component="li"
            sx={{
              width: "100%",
              maxWidth: 420,
              marginInline: "auto",
            }}
          >
            <CardBase
              project={item}
              onClick={() => navigate(`/proyectos/${item.slug}`)}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
}