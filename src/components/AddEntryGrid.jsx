import { Box, Typography } from "@mui/material";

const mono = `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`;

const ENTRY_TYPES = [
  { id: "film", label: "Película" },
  { id: "external", label: "Producción externa" },
  { id: "book", label: "Libro" },
  { id: "note", label: "Nota" },
];

export default function AddEntryGrid() {
  return (
    <Box
      sx={{
        border: "1px solid #1c1b1b",
      }}
    >
      {/* HEADER (fila de título) */}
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
          (Agregar entradas)
        </Typography>
      </Box>

      {/* CUERPO (botones) */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
        }}
      >
        {ENTRY_TYPES.map((item, index) => (
          <Box
            key={item.id}
            component="button"
            type="button"
            onClick={() => {
              console.log("Add:", item.id);
            }}
            sx={{
              flex: "1 1 200px",
              minHeight: 100,
              background: "transparent",
              border: "none",
              borderRight:
                index !== ENTRY_TYPES.length - 1
                  ? "1px solid #1c1b1b"
                  : "none",
              fontFamily: mono,
              fontSize: 16,
              cursor: "pointer",

              "&:hover": {
                backgroundColor: "#9fe897",
                fontWeight: "700",
              },

              "&:focus-visible": {
                outline: "2px solid #1c1b1b",
                outlineOffset: "-2px",
              },
            }}
          >
            {item.label}
          </Box>
        ))}
      </Box>
    </Box>
  );
}