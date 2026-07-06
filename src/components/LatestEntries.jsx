import { Box, Typography, IconButton } from "@mui/material";
import editIcon from "../assets/edit_icon.svg";
import closeIcon from "../assets/close_icon.svg";

const mono = `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`;

// 🔧 MOCK
const entries = [];

const COLUMNS = [
  { key: "id", label: "id", width: "10%" },
  { key: "title", label: "Título", width: "30%" },
  { key: "category", label: "Categoría", width: "20%" },
  { key: "tags", label: "Tags", width: "20%" },
];

export default function LatestEntries() {
  const hasEntries = entries.length > 0;

  return (
    <Box sx={{ border: "1px solid #1c1b1b" }}>
      {/* HEADER */}
      <Box
        sx={{
          borderBottom: "1px solid #1c1b1b",
          py: 1.5,
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            fontFamily: mono,
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          (Últimas entradas)
        </Typography>
      </Box>

      {/* COLUMN HEADERS */}
      <Box sx={{ display: "flex", borderBottom: "1px solid #1c1b1b" }}>
        {COLUMNS.map((col) => (
          <Box
            key={col.key}
            sx={{
              flex: `0 0 ${col.width}`,
              minHeight: 48,
              borderRight: "1px solid #1c1b1b",

              display: "flex",
              alignItems: "center",
              justifyContent: "center",

              fontFamily: mono,
              fontSize: 14,
              textAlign: "center",
            }}
          >
            {col.label}
          </Box>
        ))}

        {/* ACCIONES */}
        <Box
          sx={{
            flex: "0 0 20%",
            minHeight: 48,
            borderLeft: "1px solid #1c1b1b",

            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            fontFamily: mono,
            fontSize: 14,
            textAlign: "center",
          }}
        >
          Editar / Eliminar
        </Box>
      </Box>

      {/* BODY */}
      {hasEntries ? (
        entries.map((entry) => (
          <Box
            key={entry.id}
            sx={{
              display: "flex",
              borderBottom: "1px solid #1c1b1b",
              fontFamily: mono,
              fontSize: 12,

              "&:hover": {
                backgroundColor: "rgba(0,0,0,0.03)",
              },
            }}
          >
            <Box sx={cellStyle("10%")}>{entry.id}</Box>
            <Box sx={cellStyle("30%")}>{entry.title}</Box>
            <Box sx={cellStyle("20%")}>{entry.category}</Box>
            <Box sx={cellStyle("20%")}>{entry.tags}</Box>

            {/* ACCIONES */}
            <Box
              sx={{
                flex: "0 0 20%",
                minHeight: 56,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
              }}
            >
              <IconButton size="small">
                <img src={editIcon} alt="Editar" width={14} />
              </IconButton>
              <IconButton size="small">
                <img src={closeIcon} alt="Eliminar" width={14} />
              </IconButton>
            </Box>
          </Box>
        ))
      ) : (
        // EMPTY STATE
        <Box sx={{ display: "flex", fontFamily: mono, fontSize: 12 }}>
          <Box sx={cellStyle("10%")}>—</Box>
          <Box sx={cellStyle("30%")}>—</Box>
          <Box sx={cellStyle("20%")}>—</Box>
          <Box sx={cellStyle("20%")}>—</Box>
          <Box sx={{ flex: "0 0 20%", minHeight: 56 }} />
        </Box>
      )}
    </Box>
  );
}

/* 🔧 helper reutilizable */
function cellStyle(width) {
  return {
    flex: `0 0 ${width}`,
    minHeight: 56,
    borderRight: "1px solid #1c1b1b",

    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };
}