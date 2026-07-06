import { Box, Typography } from "@mui/material";

export default function UnderConstruction() {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 3,
      }}
    >
      <Box
        sx={{
          textAlign: "center",
          maxWidth: 500,
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontSize: {
              xs: 28,
              md: 42,
            },
            fontWeight: 700,
            mb: 2,
          }}
        >
          Página en construcción
        </Typography>

        <Typography
          sx={{
            fontFamily: '"Courier Prime", monospace',
            fontSize: 16,
            lineHeight: 1.8,
          }}
        >
          Lo sentimos.
          <br />
          Estamos trabajando en esta sección y muy pronto estará disponible.
        </Typography>
      </Box>
    </Box>
  );
}