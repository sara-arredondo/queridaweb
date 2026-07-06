import { createTheme } from "@mui/material/styles";

const PRIMARY =
  '"Courier Prime", ui-monospace, Menlo, Consolas, monospace';

const SECONDARY =
  '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';

export const theme = createTheme({
  typography: {
    fontFamily: PRIMARY,
    allVariants: {
      fontFamily: PRIMARY,
    },
    h1: {
      fontWeight: 700,
      lineHeight: 1.05,
    },
    h2: {
      fontWeight: 700,
    },
  },

  // Fuente secundaria accesible desde sx
  typographySecondary: SECONDARY,

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        /* === SELECCIÓN DE TEXTO === */
        '*::selection': {
          backgroundColor: '#1c1b1b',
          color: '#9fe897',
        },
        '*::-moz-selection': {
          backgroundColor: '#1c1b1b',
          color: '#9fe897',
        },

        /* Opcional: mejora estética editorial */
        'pre::selection, code::selection': {
          backgroundColor: '#1c1b1b',
          color: '#9fe897',
        },
      },
    },
  },
});