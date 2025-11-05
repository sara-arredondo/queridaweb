import { createTheme } from "@mui/material/styles";

const PRIMARY = '"Courier Prime", ui-monospace, Menlo, Consolas, monospace';
const SECONDARY = '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';

export const theme = createTheme({
  typography: {
    fontFamily: PRIMARY, // fuente por defecto (Hero/Manifiesto)
    allVariants: {
      fontFamily: PRIMARY,
    },
    h1: { fontWeight: 700, lineHeight: 1.05 },
    h2: { fontWeight: 700 },
  },
  // custom key para usar Inter desde sx
  typographySecondary: SECONDARY,
});